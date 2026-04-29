import { Sidebar } from "@/components/sidebar";
import { Home, Power } from "lucide-react";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1">
        <header className="flex items-center justify-end gap-3 px-6 py-5 text-slate-500">
          <Link href="/admin" className="hover:text-slate-800" aria-label="Domov">
            <Home className="h-5 w-5" />
          </Link>
          <form action="/api/auth/signout" method="post">
            <button
              type="submit"
              className="hover:text-slate-800"
              aria-label="Odjava"
              title="Odjava"
            >
              <Power className="h-5 w-5" />
            </button>
          </form>
        </header>
        <div className="px-6 pb-10">{children}</div>
      </main>
    </div>
  );
}
