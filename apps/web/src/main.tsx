import { StrictMode, useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Link, Navigate, Route, Routes, useNavigate, useParams } from 'react-router-dom';
import { ArrowRight, Building2, LayoutDashboard, LogOut, Plus, Workflow } from 'lucide-react';
import { createClient, type Session } from '@supabase/supabase-js';
import './style.css';
import { Landing } from './Landing';

const { VITE_SUPABASE_URL, VITE_SUPABASE_PUBLISHABLE_KEY, VITE_API_URL } = import.meta.env;
const auth = VITE_SUPABASE_URL && VITE_SUPABASE_PUBLISHABLE_KEY
  ? createClient(VITE_SUPABASE_URL, VITE_SUPABASE_PUBLISHABLE_KEY)
  : null;
const apiUrl = (VITE_API_URL || 'http://localhost:4000').replace(/\/$/, '');

type Workspace = { id: string; name: string; role: 'OWNER' | 'MEMBER'; createdAt: string };
type Load<T> = { data?: T; error?: string };

async function api<T>(session: Session, path = '', options?: RequestInit): Promise<T> {
  const headers = new Headers(options?.headers);
  headers.set('Authorization', `Bearer ${session.access_token}`);
  if (options?.body) headers.set('Content-Type', 'application/json');
  const response = await fetch(`${apiUrl}/api/workspaces${path}`, { ...options, headers });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(typeof body.error === 'string' ? body.error : 'Could not reach the workspace service.');
  }
  return response.json();
}

function errorMessage(error: unknown) {
  if (error instanceof TypeError) return 'Could not connect. Check your connection and try again.';
  return error instanceof Error ? error.message : 'Something went wrong. Try again.';
}

function Brand() {
  return <Link className="brand" to="/" aria-label="Brand2Flow home"><Workflow size={22} aria-hidden="true" />brand<span>2</span>flow</Link>;
}

function AuthPage({ signup }: { signup: boolean }) {
  const navigate = useNavigate();
  const [feedback, setFeedback] = useState<{ message: string; error: boolean }>();
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!auth || busy) return;
    setBusy(true);
    setFeedback(undefined);
    const form = new FormData(event.currentTarget);
    const credentials = { email: String(form.get('email')).trim(), password: String(form.get('password')) };
    try {
      const result = signup
        ? await auth.auth.signUp({ ...credentials, options: { emailRedirectTo: `${location.origin}/workspaces` } })
        : await auth.auth.signInWithPassword(credentials);
      if (result.error) throw result.error;
      if (result.data.session) navigate('/workspaces', { replace: true });
      else setFeedback({ message: 'Check your email for a confirmation link, then come back to sign in.', error: false });
    } catch (error) {
      setFeedback({ message: errorMessage(error), error: true });
    } finally {
      setBusy(false);
    }
  }

  return <div className="form-page">
    <header className="site-header"><Brand /></header>
    <main className="form-card">
      <h1>{signup ? 'Create your account' : 'Welcome back'}</h1>
      {!auth && <p role="alert" className="error">Account setup is unavailable until Supabase is configured.</p>}
      <form onSubmit={submit}>
        <label htmlFor="email">Email address</label>
        <input id="email" name="email" type="email" autoComplete="email" required />
        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" autoComplete={signup ? 'new-password' : 'current-password'} required minLength={signup ? 8 : undefined} />
        {signup && <small>Use at least 8 characters.</small>}
        {feedback && <p role={feedback.error ? 'alert' : 'status'} className={feedback.error ? 'error' : 'notice'}>{feedback.message}</p>}
        <button className="button" disabled={!auth || busy}>{busy ? 'Please wait…' : signup ? 'Create account' : 'Sign in'} <ArrowRight size={17} /></button>
      </form>
      <p>{signup ? 'Already have an account?' : 'New to Brand2Flow?'} <Link to={signup ? '/sign-in' : '/sign-up'}>{signup ? 'Sign in' : 'Create an account'}</Link></p>
    </main>
  </div>;
}

function RequireSession({ session, children }: { session: Session | null | undefined; children: (session: Session) => ReactNode }) {
  if (session === undefined) return <main className="loading" role="status">Checking your session…</main>;
  return session ? children(session) : <Navigate to="/sign-in" replace />;
}

function AppShell({ session, children }: { session: Session; children: ReactNode }) {
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function signOut() {
    setBusy(true);
    setError('');
    try {
      const result = await auth?.auth.signOut({ scope: 'local' });
      if (result?.error) throw result.error;
      navigate('/');
    } catch (failure) {
      setError(errorMessage(failure));
    } finally {
      setBusy(false);
    }
  }

  return <div className="app-shell">
    <aside className="sidebar">
      <Brand />
      <nav aria-label="Dashboard"><Link to="/workspaces"><LayoutDashboard size={18} />Workspaces</Link></nav>
      <button className="sign-out" onClick={signOut} disabled={busy}><LogOut size={17} /> Sign out</button>
      {error && <p className="error" role="alert">{error}</p>}
    </aside>
    <div className="app-body">
      <header className="app-header"><span title={session.user.email}>{session.user.email}</span></header>
      <main className="dashboard">{children}</main>
    </div>
  </div>;
}

function useWorkspaceData<T>(session: Session, path: string) {
  const [result, setResult] = useState<Load<T>>({});
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    api<T>(session, path, { signal: controller.signal })
      .then(data => { if (!controller.signal.aborted) setResult({ data }); })
      .catch(error => { if (!controller.signal.aborted) setResult({ error: errorMessage(error) }); });
    return () => controller.abort();
  }, [session, path, attempt]);
  function retry() {
    setResult({});
    setAttempt(value => value + 1);
  }
  return { ...result, retry };
}

function FetchStatus({ status, retry }: { status?: string; retry: () => void }) {
  return status ? <div className="panel"><p role="alert" className="error">{status}</p><button type="button" className="button secondary" onClick={retry}>Try again</button></div> : <p role="status">Loading workspace data…</p>;
}

function Workspaces({ session }: { session: Session }) {
  const navigate = useNavigate();
  const { data, error, retry } = useWorkspaceData<Workspace[]>(session, '');
  const [open, setOpen] = useState(false);
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState('');

  async function create(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (creating) return;
    const name = String(new FormData(event.currentTarget).get('name')).trim();
    setCreating(true);
    setCreateError('');
    try {
      const workspace = await api<Workspace>(session, '', { method: 'POST', body: JSON.stringify({ name }) });
      navigate(`/workspaces/${workspace.id}`);
    } catch (failure) {
      setCreateError(errorMessage(failure));
      setCreating(false);
    }
  }

  return <AppShell session={session}>
    <div className="page-title"><h1>Workspaces</h1>{data && data.length > 0 && !open && <button className="button small" onClick={() => setOpen(true)}><Plus size={17} /> New workspace</button>}</div>
    {data ? <>
      {(data.length === 0 || open) && <section className="panel">
        <h2>{data.length ? 'Create a workspace' : 'Create your first workspace'}</h2>
        <p>Choose a name for your brand or team.</p>
        <form onSubmit={create}>
          <label htmlFor="workspace-name">Workspace name</label>
          <input id="workspace-name" name="name" required minLength={2} maxLength={80} />
          {createError && <p className="error" role="alert">{createError}</p>}
          <div className="form-actions">
            <button className="button small" disabled={creating}>{creating ? 'Creating…' : 'Create workspace'} <ArrowRight size={16} /></button>
            {open && <button className="button secondary small" type="button" disabled={creating} onClick={() => { setOpen(false); setCreateError(''); }}>Cancel</button>}
          </div>
        </form>
      </section>}
      {data.length > 0 && <ul className="workspace-list">{data.map(workspace =>
        <li key={workspace.id}><Link to={`/workspaces/${workspace.id}`}><Building2 size={21} /><span><strong>{workspace.name}</strong><small>{workspace.role === 'OWNER' ? 'Owner' : 'Member'}</small></span><ArrowRight size={18} /></Link></li>,
      )}</ul>}
    </> : <FetchStatus status={error} retry={retry} />}
  </AppShell>;
}

function Workspace({ session, id }: { session: Session; id: string }) {
  const { data, error, retry } = useWorkspaceData<Workspace>(session, `/${encodeURIComponent(id)}`);
  return <AppShell session={session}>
    <Link className="back-link" to="/workspaces">← All workspaces</Link>
    {data ? <>
      <h1>{data.name}</h1>
      <section className="panel">
        <h2>Workspace overview</h2>
        <dl>
          <div><dt>Your role</dt><dd>{data.role === 'OWNER' ? 'Owner' : 'Member'}</dd></div>
          <div><dt>Created</dt><dd>{new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(new Date(data.createdAt))}</dd></div>
        </dl>
      </section>
    </> : <FetchStatus status={error} retry={retry} />}
  </AppShell>;
}

function WorkspaceRoute({ session }: { session: Session }) {
  const { id = '' } = useParams();
  return <Workspace key={id} session={session} id={id} />;
}

function App() {
  const [session, setSession] = useState<Session | null | undefined>(auth ? undefined : null);

  useEffect(() => {
    if (!auth) return;
    const { data: { subscription } } = auth.auth.onAuthStateChange((_event, current) => setSession(current));
    return () => subscription.unsubscribe();
  }, []);

  return <Routes>
    <Route path="/" element={<Landing signedIn={Boolean(session)} brand={<Brand />} />} />
    <Route path="/sign-in" element={session ? <Navigate to="/workspaces" replace /> : <AuthPage key="sign-in" signup={false} />} />
    <Route path="/sign-up" element={session ? <Navigate to="/workspaces" replace /> : <AuthPage key="sign-up" signup />} />
    <Route path="/workspaces" element={<RequireSession session={session}>{current => <Workspaces key={current.user.id} session={current} />}</RequireSession>} />
    <Route path="/workspaces/:id" element={<RequireSession session={session}>{current => <WorkspaceRoute key={current.user.id} session={current} />}</RequireSession>} />
    <Route path="*" element={<main className="loading"><h1>Page not found</h1><Link to="/">Back to Brand2Flow</Link></main>} />
  </Routes>;
}

createRoot(document.getElementById('root')!).render(<StrictMode><BrowserRouter><App /></BrowserRouter></StrictMode>);
