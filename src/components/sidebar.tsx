"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Clock,
  Calendar,
  Archive,
  FileText,
  BarChart3,
  Users,
  Mail,
  Bell,
  Hourglass,
  ChevronDown,
  Cog,
  History,
} from "lucide-react";
import { MoonyLogo } from "./logo";
import { cn } from "@/lib/utils";
import { useState } from "react";

const top = [
  { href: "/admin", label: "Nadzorna plošča", icon: LayoutDashboard },
  { href: "/admin/timetracker", label: "Časovni sledilnik", icon: Clock },
  { href: "/admin/schedule/planer", label: "Planer", icon: Calendar },
  { href: "/admin/archive", label: "Arhiv", icon: Archive },
  { href: "/admin/workreports", label: "Poročila o delu", icon: FileText },
  { href: "/admin/hours", label: "Evidenca", icon: BarChart3 },
  { href: "/admin/users/employees", label: "Zaposleni", icon: Users },
  { href: "/admin/notifications", label: "Email obvestila", icon: Mail },
  { href: "/admin/tips", label: "Obvestila", icon: Bell },
  { href: "/admin/quota", label: "Kvota ur", icon: Hourglass },
];

const codelists = [
  { href: "/admin/codelists/locations", label: "Lokacije" },
  { href: "/admin/codelists/facility", label: "Objekti" },
  { href: "/admin/codelists/fonds", label: "Fond ur" },
  { href: "/admin/codelists/employee-roles", label: "Delovna mesta" },
  { href: "/admin/codelists/signature-roles", label: "Podpisniki" },
  { href: "/admin/codelists/knowledges", label: "Kompetence" },
  { href: "/admin/codelists/equipments", label: "Oprema" },
  { href: "/admin/codelists/holidays", label: "Prazniki" },
  { href: "/admin/codelists/archives", label: "Arhiv uporabnikov" },
];

const system = [
  { href: "/admin/access-log", label: "Zgodovina prijav", icon: History },
  { href: "/admin/settings", label: "Nastavitve", icon: Cog },
];

function Item({
  href,
  label,
  icon: Icon,
  active,
}: {
  href: string;
  label: string;
  icon?: React.ComponentType<{ className?: string }>;
  active: boolean;
}) {
  return (
    <Link
      href={href as any}
      className={cn(
        // Match the live `.listMarker` row: 47px line-height, 20px left pad,
        // active state flips to body bg + ink text.
        "flex h-[47px] items-center gap-3 px-5 text-[13px] font-semibold tracking-[0.5px] transition-colors",
        active
          ? "bg-body text-ink"
          : "text-[#f0f1f6] hover:bg-body hover:text-ink"
      )}
    >
      {Icon ? <Icon className="h-4 w-4 shrink-0" /> : <span className="w-4" />}
      <span className="truncate">{label}</span>
    </Link>
  );
}

export function Sidebar() {
  const pathname = usePathname();
  const [codeListsOpen, setCodeListsOpen] = useState(
    pathname?.startsWith("/admin/codelists") ?? false
  );

  return (
    // Floating, rounded sidebar — matches `#sidebar-wrapper` in admin.css
    <aside
      className="hidden w-[230px] shrink-0 flex-col overflow-y-auto rounded-sidebar md:flex"
      style={{
        backgroundImage:
          "linear-gradient(168deg, #1f1d2c 2%, #383261 97%)",
        margin: "16px 0 16px 16px",
        height: "calc(100vh - 32px)",
        position: "sticky",
        top: 16,
      }}
    >
      <div className="flex flex-col items-center gap-2 pb-4 pt-8">
        <MoonyLogo size={140} />
      </div>

      <nav className="flex-1 pb-6">
        {top.map((it) => (
          <Item key={it.href} {...it} active={pathname === it.href} />
        ))}

        <button
          onClick={() => setCodeListsOpen((v) => !v)}
          className={cn(
            "flex h-[47px] w-full items-center justify-between px-5 text-[13px] font-semibold tracking-[0.5px] text-[#f0f1f6] hover:bg-body hover:text-ink",
            codeListsOpen && "bg-white/5"
          )}
        >
          <span className="flex items-center gap-3">
            <span className="w-4" />
            Šifranti
          </span>
          <ChevronDown
            className={cn("h-4 w-4 transition-transform", codeListsOpen && "rotate-180")}
          />
        </button>
        {codeListsOpen && (
          <div className="bg-black/10">
            {codelists.map((it) => (
              <Item key={it.href} {...it} active={pathname === it.href} />
            ))}
          </div>
        )}

        <div className="mt-2">
          {system.map((it) => (
            <Item key={it.href} {...it} active={pathname === it.href} />
          ))}
        </div>
      </nav>
    </aside>
  );
}
