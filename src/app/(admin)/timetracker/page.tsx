import { Breadcrumb } from "@/components/breadcrumb";
import { DataTable } from "@/components/data-table";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { formatDate } from "@/lib/utils";

export default async function TimeTrackerPage({
  searchParams,
}: {
  // Next.js 15 made searchParams an async Promise
  searchParams: Promise<{ y?: string; m?: string }>;
}) {
  const session = await getServerSession(authOptions);
  const companyId = session!.user.companyId;
  const now = new Date();
  const sp = await searchParams;
  const year = Number(sp.y ?? now.getFullYear());
  const month = Number(sp.m ?? now.getMonth() + 1);

  const start = new Date(Date.UTC(year, month - 1, 1));
  const end = new Date(Date.UTC(year, month, 1));

  const entries = await prisma.timeEntry.findMany({
    where: { companyId, date: { gte: start, lt: end } },
    include: {
      employee: { include: { user: true, jobRole: true } },
      location: true,
    },
    orderBy: { date: "desc" },
  });

  const rows = entries.map((e) => ({
    date: formatDate(e.date),
    employee: `${e.employee.user.firstName} ${e.employee.user.lastName} - ${e.employee.jobRole?.name ?? ""}`,
    location: e.location?.name ?? "",
    arrival: e.arrivalAt ? new Intl.DateTimeFormat("sl-SI", { hour: "2-digit", minute: "2-digit" }).format(e.arrivalAt) : "",
    break:
      e.breakStartAt && e.breakEndAt
        ? `${e.breakStartAt.toISOString().slice(11, 16)}–${e.breakEndAt.toISOString().slice(11, 16)}`
        : "",
    departure: e.departureAt ? new Intl.DateTimeFormat("sl-SI", { hour: "2-digit", minute: "2-digit" }).format(e.departureAt) : "",
    manual: e.manualClose,
    signature:
      e.signatureStatus === "SIGNED"
        ? "Podpisano"
        : e.signatureStatus === "PENDING"
        ? "Čaka podpis"
        : "Podpis ni potreben",
    status: e.status === "PRESENT" ? "Prisoten" : e.status,
  }));

  return (
    <div className="space-y-6">
      <Breadcrumb trail={[{ label: "Domov", href: "/admin" }, { label: "Časovni sledilnik" }]} />
      <h1 className="text-3xl font-semibold text-slate-700">
        Časovni sledilnik {String(month).padStart(2, "0")}/{year}
      </h1>

      <form className="flex items-end gap-2" method="get">
        <label className="text-sm">
          <span className="block text-slate-500">Leto</span>
          <select name="y" defaultValue={year} className="rounded-md border border-slate-200 bg-white px-3 py-2">
            {Array.from({ length: 6 }).map((_, i) => {
              const y = now.getFullYear() - 3 + i;
              return <option key={y}>{y}</option>;
            })}
          </select>
        </label>
        <label className="text-sm">
          <span className="block text-slate-500">Mesec</span>
          <select name="m" defaultValue={month} className="rounded-md border border-slate-200 bg-white px-3 py-2">
            {[
              "Januar","Februar","Marec","April","Maj","Junij",
              "Julij","Avgust","September","Oktober","November","December",
            ].map((label, i) => (
              <option key={label} value={i + 1}>{label}</option>
            ))}
          </select>
        </label>
        <button type="submit" className="btn-pill-secondary">IZBERI</button>
      </form>

      <section className="rounded-2xl bg-white p-6 shadow-sm">
        <DataTable
          rows={rows}
          searchKeys={["employee", "location", "date"]}
          columns={[
            { key: "date", header: "Datum" },
            { key: "employee", header: "Zaposlen" },
            { key: "location", header: "Lokacija" },
            { key: "arrival", header: "Prihod" },
            { key: "break", header: "Odmor" },
            { key: "departure", header: "Odhod" },
            { key: "signature", header: "Podpis" },
            {
              key: "status",
              header: "Status",
              cell: (r) => (
                <span className={r.status === "Prisoten" ? "badge-present" : "badge-absent"}>
                  {r.status}
                </span>
              ),
            },
          ]}
        />
      </section>
    </div>
  );
}
