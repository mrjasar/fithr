import Link from "next/link";

export function Breadcrumb({
  trail,
}: {
  trail: { label: string; href?: string }[];
}) {
  return (
    <div className="text-xs uppercase tracking-wider text-slate-400">
      {trail.map((t, i) => (
        <span key={i}>
          {i > 0 && <span className="mx-2">›</span>}
          {t.href ? (
            <Link href={t.href as any} className="hover:text-slate-600">
              {t.label}
            </Link>
          ) : (
            <span>{t.label}</span>
          )}
        </span>
      ))}
    </div>
  );
}
