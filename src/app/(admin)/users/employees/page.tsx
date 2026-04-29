import Link from "next/link";
import { Plus, Trash2 } from "lucide-react";
import { Breadcrumb } from "@/components/breadcrumb";
import { DataTable } from "@/components/data-table";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";

export default async function EmployeesPage() {
  const session = await getServerSession(authOptions);
  const companyId = session!.user.companyId;

  const employees = await prisma.employee.findMany({
    where: { companyId, status: { not: "ARCHIVED" } },
    include: {
      user: true,
      jobRole: true,
      primaryLocation: true,
      secondaryLocation: true,
    },
    orderBy: [{ user: { lastName: "asc" } }],
  });

  const rows = employees.map((e) => ({
    id: e.id,
    name: `${e.user.firstName} ${e.user.lastName}`,
    role: e.jobRole?.name ?? "",
    email: e.user.email,
    unit: e.businessUnit ?? "",
    primary: e.primaryLocation?.name ?? "",
    secondary: e.secondaryLocation?.name ?? "",
  }));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Breadcrumb trail={[{ label: "Domov", href: "/admin" }, { label: "Zaposleni" }]} />
        <div className="flex gap-2">
          <button className="btn-pill-secondary">IZVOZ UR</button>
          <button className="btn-pill-secondary">IZVOZ PLANER</button>
          <button className="btn-pill-secondary">IZVOZ ARHIV</button>
          <button className="btn-pill-secondary">IZVOZ VASCO</button>
        </div>
      </div>

      <h1 className="text-3xl font-semibold text-slate-700">Zaposleni</h1>

      <section className="rounded-2xl bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between pb-4">
          <h2 className="text-lg font-semibold text-slate-700">Zaposleni</h2>
          <Link href="/admin/users/employees/new" className="flex items-center gap-2 text-sm">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-sidebar text-white">
              <Plus className="h-5 w-5" />
            </span>
            Nov zaposlen
          </Link>
        </div>

        <DataTable
          rows={rows}
          searchKeys={["name", "email", "role", "primary", "secondary"]}
          columns={[
            {
              key: "name",
              header: "Ime in priimek",
              cell: (r) => (
                <Link
                  href={`/admin/users/view/${r.id}`}
                  className="text-slate-800 hover:text-primary"
                >
                  {r.name}
                </Link>
              ),
            },
            { key: "role", header: "Delovno mesto" },
            { key: "email", header: "Email" },
            { key: "unit", header: "Poslovna enota" },
            { key: "primary", header: "Primarna lokacija" },
            { key: "secondary", header: "Sekundarna lokacija" },
            {
              key: "actions",
              header: "",
              width: "60px",
              cell: () => (
                <button className="text-slate-400 hover:text-statusAbsent">
                  <Trash2 className="h-4 w-4" />
                </button>
              ),
            },
          ]}
        />
      </section>
    </div>
  );
}
