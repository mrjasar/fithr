"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";

type Column<T> = {
  key: keyof T | string;
  header: string;
  cell?: (row: T) => React.ReactNode;
  width?: string;
};

export function DataTable<T extends Record<string, any>>({
  rows,
  columns,
  searchKeys,
  empty = "V tabeli ni zapisov",
}: {
  rows: T[];
  columns: Column<T>[];
  searchKeys?: (keyof T | string)[];
  empty?: string;
}) {
  const [q, setQ] = useState("");
  const [pageSize, setPageSize] = useState(50);
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    if (!q) return rows;
    const keys = searchKeys ?? Object.keys(rows[0] ?? {});
    const needle = q.toLowerCase();
    return rows.filter((r) =>
      keys.some((k) => String(r[k as keyof T] ?? "").toLowerCase().includes(needle))
    );
  }, [rows, q, searchKeys]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, pageCount);
  const slice = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  return (
    <div>
      <div className="flex items-center gap-3 pb-4">
        <div className="relative">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setPage(1);
            }}
            className="rounded-md border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm outline-none focus:border-primary"
            placeholder="Iskanje"
          />
        </div>
        <select
          value={pageSize}
          onChange={(e) => setPageSize(Number(e.target.value))}
          className="rounded-md border border-slate-200 bg-white px-3 py-2 text-sm"
        >
          {[10, 25, 50, 100].map((n) => (
            <option key={n}>{n}</option>
          ))}
        </select>
      </div>

      <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase tracking-wider text-slate-500">
            <tr>
              {columns.map((c) => (
                <th key={String(c.key)} className="px-4 py-3 font-medium" style={{ width: c.width }}>
                  {c.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {slice.length === 0 && (
              <tr>
                <td colSpan={columns.length} className="px-4 py-8 text-center text-slate-400">
                  {empty}
                </td>
              </tr>
            )}
            {slice.map((row, i) => (
              <tr key={i} className="border-t border-slate-100 hover:bg-slate-50">
                {columns.map((c) => (
                  <td key={String(c.key)} className="px-4 py-3">
                    {c.cell ? c.cell(row) : String(row[c.key as keyof T] ?? "")}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {pageCount > 1 && (
        <div className="flex justify-end gap-1 pt-3">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={safePage === 1}
            className="h-8 w-8 rounded-full bg-slate-200 text-slate-600 disabled:opacity-40"
          >
            ←
          </button>
          {Array.from({ length: pageCount }).map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i + 1)}
              className={
                "h-8 w-8 rounded-full text-sm " +
                (safePage === i + 1
                  ? "bg-sidebar text-white"
                  : "bg-slate-200 text-slate-600")
              }
            >
              {i + 1}
            </button>
          ))}
          <button
            onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
            disabled={safePage === pageCount}
            className="h-8 w-8 rounded-full bg-slate-200 text-slate-600 disabled:opacity-40"
          >
            →
          </button>
        </div>
      )}
    </div>
  );
}
