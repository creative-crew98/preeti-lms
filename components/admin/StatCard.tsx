import type { LucideIcon } from "lucide-react";

export default function StatCard({
  label,
  value,
  icon: Icon,
  trend,
}: {
  label: string;
  value: string;
  icon: LucideIcon;
  trend?: { value: string; positive: boolean };
}) {
  return (
    <div className="rounded-2xl border border-ink/8 bg-white p-5 shadow-[0_2px_16px_-8px_rgba(43,27,74,0.12)]">
      <div className="flex items-start justify-between">
        <p className="text-[0.8rem] font-medium text-ink-soft">{label}</p>
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-lilac-soft text-ink">
          <Icon className="h-4 w-4" strokeWidth={1.75} />
        </span>
      </div>
      <p className="mt-3 font-display text-[1.85rem] text-ink">{value}</p>
      {trend && (
        <p
          className={`mt-1 text-[0.78rem] font-medium ${
            trend.positive ? "text-emerald-600" : "text-rose-600"
          }`}
        >
          {trend.positive ? "▲" : "▼"} {trend.value}
        </p>
      )}
    </div>
  );
}
