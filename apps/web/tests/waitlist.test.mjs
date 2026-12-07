import process from "node:process";
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { POST } from "../app/api/waitlist/route.ts";

test("waitlist validates consent origin and email, and records repeat submissions once", async () => {
  const directory = mkdtempSync(join(tmpdir(), "brand2flow-test-"));
  const previous = process.env.WAITLIST_DB;
  process.env.WAITLIST_DB = join(directory, "test.sqlite");
  function send(email, origin = "http://localhost:4001") {
    return POST(
      new globalThis.Request("http://localhost:4001/api/waitlist", {
        method: "POST",
        headers: { origin },
        body: JSON.stringify({ email }),
      }),
    );
  }
  try {
    assert.equal((await send("invalid")).status, 400);
    assert.equal(
      (await send("hello@example.test", "https://other.example")).status,
      403,
    );
    for (const email of ["HELLO@example.test", "hello@example.test"]) {
      assert.equal((await send(email)).status, 200);
    }
    const db = new DatabaseSync(process.env.WAITLIST_DB);
    try {
      assert.deepEqual(
        db
          .prepare("SELECT email FROM waitlist")
          .all()
          .map((row) => row.email),
        ["hello@example.test"],
      );
    } finally {
      db.close();
    }
  } finally {
    if (previous === undefined) delete process.env.WAITLIST_DB;
    else process.env.WAITLIST_DB = previous;
    rmSync(directory, { recursive: true, force: true });
  }
});
