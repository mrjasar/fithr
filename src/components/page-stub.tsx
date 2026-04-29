import { Breadcrumb } from "@/components/breadcrumb";

/**
 * Minimal placeholder for routes that aren't fleshed out yet.
 * Lets the navigation work end-to-end without 404s.
 */
export function PageStub({
  title,
  trail,
  hint,
}: {
  title: string;
  trail: { label: string; href?: string }[];
  hint?: string;
}) {
  return (
    <div className="space-y-6">
      <Breadcrumb trail={trail} />
      <h1 className="text-3xl font-semibold text-slate-700">{title}</h1>
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-slate-400">
        {hint ?? "Stran je v izdelavi."}
      </div>
    </div>
  );
}
