import { Briefcase, FileText, UserRound } from "lucide-react";
import { Breadcrumb } from "@/components/breadcrumb";
import { StatCard } from "@/components/stat-card";
import { DataTable } from "@/components/data-table";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { formatDateTime } from "@/lib/utils";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  const companyId = session!.user.companyId;
  const name = session!.user.name ?? "";

  const [totalEmployees, atWork, lastLogin, locations] = await Promise.all([
    prisma.employee.count({ where: { companyId, status: "ACTIVE" } }),
    prisma.employee.count({ where: { companyId, workStatus: "AT_WORK" } }),
    prisma.accessLog.findFirst({
      where: { companyId, userId: session!.user.id },
      orderBy: { occurredAt: "desc" },
      skip: 1, // skip the current login
    }),
    prisma.location.findMany({
      where: { companyId },
      orderBy: { sortOrder: "asc" },
      include: {
        timeEntries: {
          where: {
            date: new Date(new Date().toISOString().slice(0, 10)),
          },
          include: { employee: { include: { user: true } } },
          take: 1,
        },
      },
    }),
  ]);

  const rows = locations.map((loc) => {
    const entry = loc.timeEntries[0];
    return {
      location: loc.name,
      employee: entry
        ? `${entry.employee.user.firstName} ${entry.employee.user.lastName}`
        : "",
      status: entry?.status === "PRESENT" ? "Prisoten" : "Odsoten",
      arrival: entry?.arrivalAt ? formatDateTime(entry.arrivalAt) : "",
      break:
        entry?.breakStartAt && entry?.breakEndAt
          ? `${formatDateTime(entry.breakStartAt)}–${formatDateTime(entry.breakEndAt)}`
          : "",
      departure: entry?.departureAt ? formatDateTime(entry.departureAt) : "",
    };
  });

  return (
    <div className="space-y-6">
      <Breadcrumb trail={[{ label: "Domov" }]} />
      <h1 className="text-3xl font-semibold text-slate-700">
        Zdravo, {name}!
      </h1>

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard
          icon={UserRound}
          label="Zadnja prijava"
          value={
            lastLogin
              ? new Intl.DateTimeFormat("sl-SI", {
                  day: "2-digit",
                  month: "2-digit",
                  year: "numeric",
                }).format(lastLogin.occurredAt)
              : "—"
          }
          sub={
            lastLogin
              ? new Intl.DateTimeFormat("sl-SI", {
                  hour: "2-digit",
                  minute: "2-digit",
                }).format(lastLogin.occurredAt)
              : undefined
          }
        />
        <StatCard
          icon={FileText}
          label="Št. vseh zaposlenih"
          value={String(totalEmployees)}
        />
        <StatCard
          icon={Briefcase}
          label="Št. zaposlenih na delu"
          value={String(atWork)}
        />
      </div>

      <section className="rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="pb-4 text-lg font-semibold text-slate-700">
          Pregled po lokacijah
        </h2>
        <DataTable
          rows={rows}
          searchKeys={["location", "employee"]}
          columns={[
            { key: "location", header: "Lokacija" },
            { key: "employee", header: "Zaposlen" },
            {
              key: "status",
              header: "Status",
              cell: (r) => (
                <span
                  className={
                    r.status === "Prisoten" ? "badge-present" : "badge-absent"
                  }
                >
                  {r.status}
                </span>
              ),
            },
            { key: "arrival", header: "Prihod" },
            { key: "break", header: "Odmor" },
            { key: "departure", header: "Odhod" },
          ]}
        />
      </section>
    </div>
  );
}
