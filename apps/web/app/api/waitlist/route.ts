import { PrismaClient } from "@brand2flow/database";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_PER_IP = 5;

const globalForPrisma = globalThis as unknown as { brand2flowDb?: PrismaClient };
const db = globalForPrisma.brand2flowDb ?? new PrismaClient();
if (process.env.NODE_ENV !== "production") globalForPrisma.brand2flowDb = db;

function clientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim().slice(0, 64);
  return request.headers.get("x-real-ip")?.slice(0, 64) || "unknown";
}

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

  const ip = clientIp(request);
  try {
    const recentFromIp = await db.waitlistSignup.count({
      where: { ip, createdAt: { gt: new Date(Date.now() - RATE_LIMIT_WINDOW_MS) } },
    });
    if (recentFromIp >= RATE_LIMIT_MAX_PER_IP)
      return Response.json(
        { error: "Too many requests. Please try again in a few minutes." },
        { status: 429 },
      );

    await db.waitlistSignup.create({ data: { email, ip } });
    return Response.json({ ok: true });
  } catch (error) {
    const code =
      typeof error === "object" && error !== null && "code" in error
        ? (error as { code?: unknown }).code
        : undefined;
    if (code === "P2002") return Response.json({ ok: true });
    return Response.json(
      { error: "We could not save your request. Please try again." },
      { status: 503 },
    );
  }
}
