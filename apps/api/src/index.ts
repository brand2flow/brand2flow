import 'dotenv/config';
import cors from 'cors';
import express, { type ErrorRequestHandler } from 'express';
import { createClient } from '@supabase/supabase-js';
import { PrismaClient } from '@brand2flow/database';
import { z } from 'zod';

const env = z.object({
  PORT: z.coerce.number().int().positive().default(4000),
  WEB_ORIGIN: z.url().default('http://localhost:5173'),
  SUPABASE_URL: z.url(),
  SUPABASE_PUBLISHABLE_KEY: z.string().min(1),
  DATABASE_URL: z.string().min(1),
}).parse(process.env);

const auth = createClient(env.SUPABASE_URL, env.SUPABASE_PUBLISHABLE_KEY, {
  auth: { autoRefreshToken: false, persistSession: false },
});
const db = new PrismaClient({ datasourceUrl: env.DATABASE_URL });
const app = express();
app.disable('x-powered-by');
app.use(cors({ origin: env.WEB_ORIGIN }));
app.use(express.json({ limit: '16kb' }));
app.get('/health', (_request, response) => response.json({ status: 'ok' }));

const workspaces = express.Router();
const workspaceFields = { id: true, name: true, createdAt: true } as const;
const workspaceInput = z.object({ name: z.string().trim().min(2).max(80) }).strict();

workspaces.use(async (request, response, next) => {
  const token = /^Bearer (\S+)$/i.exec(request.get('authorization') ?? '')?.[1];
  if (!token) {
    response.status(401).json({ error: 'Sign in to continue.' });
    return;
  }
  const { data, error } = await auth.auth.getUser(token);
  if (error && (!error.status || error.status >= 500)) {
    response.status(503).json({ error: 'Authentication is temporarily unavailable.' });
    return;
  }
  if (error || !data.user) {
    response.status(401).json({ error: 'Your session has expired. Sign in again.' });
    return;
  }
  response.locals.userId = data.user.id;
  response.set('Cache-Control', 'private, no-store');
  next();
});

workspaces.get('/', async (_request, response) => {
  const userId: string = response.locals.userId;
  const memberships = await db.workspaceMember.findMany({
    where: { userId },
    select: { role: true, workspace: { select: workspaceFields } },
    orderBy: { workspace: { createdAt: 'asc' } },
  });
  response.json(memberships.map(({ workspace, role }) => ({ ...workspace, role })));
});

workspaces.post('/', async (request, response) => {
  const input = workspaceInput.safeParse(request.body);
  if (!input.success) {
    response.status(400).json({ error: 'Enter a workspace name between 2 and 80 characters.' });
    return;
  }
  const userId: string = response.locals.userId;
  const workspace = await db.workspace.create({
    data: { name: input.data.name, members: { create: { userId, role: 'OWNER' } } },
    select: workspaceFields,
  });
  response.status(201).json({ ...workspace, role: 'OWNER' });
});

workspaces.get('/:id', async (request, response) => {
  const id = z.uuid().safeParse(request.params.id);
  const userId: string = response.locals.userId;
  const membership = id.success ? await db.workspaceMember.findUnique({
    where: { workspaceId_userId: { workspaceId: id.data, userId } },
    select: { role: true, workspace: { select: workspaceFields } },
  }) : null;
  if (!membership) {
    response.status(404).json({ error: 'Workspace not found.' });
    return;
  }
  response.json({ ...membership.workspace, role: membership.role });
});

app.use('/api/workspaces', workspaces);
app.use((_request, response) => response.status(404).json({ error: 'Route not found.' }));

const handleError: ErrorRequestHandler = (error, _request, response, next) => {
  if (response.headersSent) {
    next(error);
    return;
  }

  if (error.type === 'entity.parse.failed') {
    response.status(400).json({ error: 'The request body must contain valid JSON.' });
    return;
  }
  if (error.type === 'entity.too.large') {
    response.status(413).json({ error: 'The request body is too large.' });
    return;
  }
  console.error('Request failed', { name: error.name, code: error.code });
  response.status(500).json({ error: 'Something went wrong. Try again.' });
};
app.use(handleError);

const server = app.listen(env.PORT, () => console.log(`Brand2Flow API listening on port ${env.PORT}`));
for (const signal of ['SIGTERM', 'SIGINT'] as const) {
  process.once(signal, () => server.close(async () => { await db.$disconnect(); }));
}
