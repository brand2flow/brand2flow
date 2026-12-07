CREATE TABLE "WaitlistSignup" (
    "id" UUID NOT NULL,
    "email" VARCHAR(254) NOT NULL,
    "ip" VARCHAR(64),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "WaitlistSignup_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "WaitlistSignup_email_key" ON "WaitlistSignup"("email");

CREATE INDEX "WaitlistSignup_ip_createdAt_idx" ON "WaitlistSignup"("ip", "createdAt");

-- Prisma uses the server database role. Keep this table inaccessible to Supabase browser roles.
ALTER TABLE "WaitlistSignup" ENABLE ROW LEVEL SECURITY;
