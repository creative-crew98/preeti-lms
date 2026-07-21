import type { ReactNode } from "react";

export type Column<T> = {
  header: string;
  render: (row: T) => ReactNode;
  className?: string;
};

export default function DataTable<T extends { id: string }>({
  columns,
  rows,
  emptyMessage = "Abhi koi data nahi hai.",
}: {
  columns: Column<T>[];
  rows: T[];
  emptyMessage?: string;
}) {
  if (rows.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-ink/15 bg-white/60 px-6 py-16 text-center">
        <p className="text-ink-soft">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-ink/8 bg-white shadow-[0_2px_16px_-8px_rgba(43,27,74,0.1)]">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-ink/8 bg-cream-2/60">
              {columns.map((col) => (
                <th
                  key={col.header}
                  className="whitespace-nowrap px-5 py-3.5 text-[0.72rem] font-semibold uppercase tracking-wide text-ink-soft"
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr
                key={row.id}
                className="border-b border-ink/6 last:border-0 hover:bg-cream/50"
              >
                {columns.map((col) => (
                  <td key={col.header} className={`px-5 py-4 align-middle text-ink ${col.className ?? ""}`}>
                    {col.render(row)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
