// Vercel build orchestrator.
//
// Always:  prisma generate → next build
// If DATABASE_URL is set: also push the schema and seed the demo data,
// so a freshly-connected Postgres goes from empty to a working login
// (admin@demo.moony / demo1234) without any manual steps.
//
// If DATABASE_URL isn't set (or the DB is unreachable) we log a warning
// and continue with `next build` so the static landing page still ships.

import { spawnSync } from "node:child_process";

function run(cmd, args, { allowFail = false } = {}) {
  console.log(`\n$ ${cmd} ${args.join(" ")}`);
  const r = spawnSync(cmd, args, { stdio: "inherit", shell: false });
  if (r.status !== 0) {
    if (allowFail) {
      console.warn(`! ${cmd} ${args.join(" ")} exited with ${r.status} — continuing.`);
      return false;
    }
    process.exit(r.status ?? 1);
  }
  return true;
}

run("npx", ["prisma", "generate"]);

if (process.env.DATABASE_URL) {
  console.log("DATABASE_URL is set — applying schema and seeding demo data.");
  // db push instead of migrate deploy: this scaffold has no migrations
  // folder. Safe for greenfield Postgres; idempotent for re-deploys.
  const pushed = run(
    "npx",
    ["prisma", "db", "push", "--skip-generate", "--accept-data-loss"],
    { allowFail: true },
  );
  if (pushed) {
    run("npx", ["tsx", "prisma/seed.ts"], { allowFail: true });
  } else {
    console.warn("Skipping seed because db push failed.");
  }
} else {
  console.log("DATABASE_URL not set — skipping schema push and seed.");
  console.log("Set DATABASE_URL + NEXTAUTH_SECRET in Vercel env vars to enable login.");
}

run("npx", ["next", "build"]);
