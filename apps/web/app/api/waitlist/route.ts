import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin)
    return new Response(null, { status: 403 });
  const input = await request.json().catch(() => null);
  const email =
    typeof input?.email === "string" ? input.email.trim().toLowerCase() : "";
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return Response.json(
      { error: "Enter a valid email address." },
      { status: 400 },
    );
  try {
    const file = resolve(
      /* turbopackIgnore: true */ process.env.WAITLIST_DB ||
        ".data/waitlist.sqlite",
    );
    mkdirSync(dirname(file), { recursive: true });
    const db = new DatabaseSync(file);
    try {
      db.exec(
        "CREATE TABLE IF NOT EXISTS waitlist (email TEXT PRIMARY KEY, joined_at TEXT DEFAULT CURRENT_TIMESTAMP)",
      );
      db.prepare(
        "INSERT INTO waitlist(email) VALUES (?) ON CONFLICT(email) DO NOTHING",
      ).run(email);
    } finally {
      db.close();
    }
    return Response.json({ ok: true });
  } catch {
    return Response.json(
      { error: "We could not save your request. Please try again." },
      { status: 503 },
    );
  }
}
