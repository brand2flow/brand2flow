import { test } from "node:test";
import assert from "node:assert/strict";
import { PrismaClient } from "@brand2flow/database";
import { POST } from "../app/api/waitlist/route.ts";

const db = new PrismaClient();

function send(email, { origin = "http://localhost:4001", ip = "203.0.113.10" } = {}) {
  return POST(
    new globalThis.Request("http://localhost:4001/api/waitlist", {
      method: "POST",
      headers: { origin, "x-forwarded-for": ip },
      body: JSON.stringify({ email }),
    }),
  );
}

test("waitlist validates consent origin and email, and records repeat submissions once", async () => {
  const email = `waitlist-test-${Date.now()}@example.test`;
  try {
    assert.equal((await send("invalid")).status, 400);
    assert.equal((await send(email, { origin: "https://other.example" })).status, 403);
    for (const candidate of [email.toUpperCase(), email]) {
      assert.equal((await send(candidate)).status, 200);
    }
    const stored = await db.waitlistSignup.findUnique({ where: { email } });
    assert.ok(stored, "the email should be recorded exactly once");
  } finally {
    await db.waitlistSignup.deleteMany({ where: { email } });
  }
});

test("waitlist rate-limits repeated requests from the same address", async () => {
  const ip = `203.0.113.${50 + Math.floor(Math.random() * 100)}`;
  const emails = Array.from({ length: 6 }, (_, i) => `rate-${Date.now()}-${i}@example.test`);
  try {
    const statuses = [];
    for (const email of emails) statuses.push((await send(email, { ip })).status);
    assert.deepEqual(statuses.slice(0, 5), [200, 200, 200, 200, 200]);
    assert.equal(statuses[5], 429);
  } finally {
    await db.waitlistSignup.deleteMany({ where: { email: { in: emails } } });
    await db.$disconnect();
  }
});
