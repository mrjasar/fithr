import { Plus, Trash2, GripVertical } from "lucide-react";
import { Breadcrumb } from "@/components/breadcrumb";
import { DataTable } from "@/components/data-table";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";

export default async function LocationsPage() {
  const session = await getServerSession(authOptions);
  const companyId = session!.user.companyId;

  const locations = await prisma.location.findMany({
    where: { companyId },
    orderBy: { sortOrder: "asc" },
  });

  const rows = locations.map((l) => ({
    id: l.id,
    name: l.name,
    address: l.address ?? "",
    unit: l.businessUnit ?? "",
    customer: l.customerName ?? "",
    lng: l.longitude ? l.longitude.toString() : "",
    lat: l.latitude ? l.latitude.toString() : "",
  }));

  return (
    <div className="space-y-6">
      <Breadcrumb trail={[{ label: "Domov", href: "/admin" }, { label: "Lokacije" }]} />

      <section className="rounded-2xl bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between pb-4">
          <h1 className="text-3xl font-semibold text-slate-700">Lokacije</h1>
          <button className="flex items-center gap-2 text-sm">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-sidebar text-white">
              <Plus className="h-5 w-5" />
            </span>
            Nova lokacija
          </button>
        </div>

        <DataTable
          rows={rows}
          searchKeys={["name", "address", "customer"]}
          columns={[
            {
              key: "name",
              header: "Ime",
              cell: (r) => (
                <div className="flex items-center gap-2">
                  <GripVertical className="h-4 w-4 text-slate-300" />
                  <span>{r.name}</span>
                </div>
              ),
            },
            { key: "address", header: "Naslov" },
            { key: "unit", header: "Poslovna enota" },
            { key: "customer", header: "Naročnik" },
            { key: "lng", header: "Longitude" },
            { key: "lat", header: "Latitude" },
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
