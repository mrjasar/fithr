import Link from "next/link";
import { MoonyLogo } from "@/components/logo";

export default function Page() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 py-16 text-center">
      <MoonyLogo size={140} />

      <h1 className="mt-8 text-4xl font-semibold text-slate-700">Moony</h1>
      <p className="mt-3 max-w-xl text-slate-500">
        Workforce + time-tracking SaaS — multi-tenant admin for shift planning,
        GPS-aware clock-in, monthly hour records, and payroll handoff.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link href="/login" className="btn-pill-primary inline-flex items-center justify-center">
          PRIJAVA
        </Link>
        <Link
          href="/admin"
          className="btn-pill-secondary inline-flex items-center justify-center"
        >
          NADZORNA PLOŠČA
        </Link>
      </div>

      <p className="mt-10 text-xs uppercase tracking-[0.2em] text-slate-400">
        v0.1 · Next.js 15 · Prisma · NextAuth
      </p>
    </main>
  );
}
