import { LucideIcon } from "lucide-react";

export function StatCard({
  label,
  value,
  sub,
  icon: Icon,
}: {
  label: string;
  value: string;
  sub?: string;
  icon: LucideIcon;
}) {
  return (
    <div className="stat-card">
      <div className="icon-disc">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <div className="text-xs uppercase tracking-wide text-white/70">
          {label}
        </div>
        <div className="mt-1 text-2xl font-semibold leading-none">{value}</div>
        {sub ? (
          <div className="mt-1 text-xs text-white/60">{sub}</div>
        ) : null}
      </div>
    </div>
  );
}
