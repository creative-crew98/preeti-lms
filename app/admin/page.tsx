"use client";

import { orderBy, limit, query as fsQuery, collection } from "firebase/firestore";
import { useMemo } from "react";
import {
  Users as UsersIcon,
  BookOpen,
  IndianRupee,
  ClipboardList,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import Topbar from "@/components/admin/Topbar";
import StatCard from "@/components/admin/StatCard";
import DataTable from "@/components/admin/DataTable";
import FirebaseSetupNotice from "@/components/admin/FirebaseSetupNotice";
import { Badge } from "@/components/admin/ui";
import { useCollection } from "@/lib/useCollection";
import { isFirebaseConfigured } from "@/lib/firebase";
import type { OrderDoc, UserDoc, CourseDoc, EnrollmentDoc } from "@/lib/types";

const ORDER_STATUS_TONE: Record<string, "success" | "warning" | "danger" | "neutral"> = {
  paid: "success",
  pending: "warning",
  failed: "danger",
  refunded: "neutral",
};

export default function AdminDashboardPage() {
  const { data: orders, loading: ordersLoading } = useCollection<OrderDoc>("orders", [
    orderBy("createdAt", "desc"),
  ]);
  const { data: users, loading: usersLoading } = useCollection<UserDoc>("users");
  const { data: courses, loading: coursesLoading } = useCollection<CourseDoc>("courses");
  const { data: enrollments } = useCollection<EnrollmentDoc>("enrollments");

  const revenue = useMemo(
    () => orders.filter((o) => o.status === "paid").reduce((sum, o) => sum + (o.amount || 0), 0),
    [orders]
  );

  const activeStudents = useMemo(
    () => users.filter((u) => u.role === "student" && u.status === "active").length,
    [users]
  );

  const chartData = useMemo(() => {
    // Group paid orders by day (last 14 entries) for a simple revenue trend.
    const byDay = new Map<string, number>();
    orders
      .filter((o) => o.status === "paid" && o.createdAt)
      .forEach((o) => {
        const d = o.createdAt!.toDate();
        const key = d.toLocaleDateString("en-IN", { day: "2-digit", month: "short" });
        byDay.set(key, (byDay.get(key) ?? 0) + o.amount);
      });
    return Array.from(byDay.entries())
      .map(([date, amount]) => ({ date, amount }))
      .slice(-14);
  }, [orders]);

  const loading = ordersLoading || usersLoading || coursesLoading;

  return (
    <div>
      <Topbar title="Dashboard" />
      <div className="space-y-6 p-5 sm:p-8">
        {!isFirebaseConfigured && <FirebaseSetupNotice />}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            label="Total Revenue"
            value={`₹${revenue.toLocaleString("en-IN")}`}
            icon={IndianRupee}
          />
          <StatCard label="Active Students" value={String(activeStudents)} icon={UsersIcon} />
          <StatCard label="Published Courses" value={String(courses.filter((c) => c.status === "published").length)} icon={BookOpen} />
          <StatCard label="Total Enrollments" value={String(enrollments.length)} icon={ClipboardList} />
        </div>

        <div className="rounded-2xl border border-ink/8 bg-white p-5 shadow-[0_2px_16px_-8px_rgba(43,27,74,0.1)] sm:p-6">
          <p className="mb-4 font-display text-lg text-ink">Revenue Trend</p>
          {chartData.length === 0 ? (
            <p className="py-10 text-center text-sm text-ink-soft">
              {loading ? "Loading…" : "Abhi tak koi paid order nahi hai — data yahan chart me dikhega."}
            </p>
          ) : (
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#b98b3e" stopOpacity={0.35} />
                      <stop offset="100%" stopColor="#b98b3e" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2b1b4a10" vertical={false} />
                  <XAxis dataKey="date" tick={{ fontSize: 12, fill: "#6b5b8a" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: "#6b5b8a" }} axisLine={false} tickLine={false} width={50} />
                  <Tooltip
                    formatter={(v) => [`₹${Number(v).toLocaleString("en-IN")}`, "Revenue"]}
                    contentStyle={{ borderRadius: 12, border: "1px solid #2b1b4a20" }}
                  />
                  <Area type="monotone" dataKey="amount" stroke="#b98b3e" strokeWidth={2} fill="url(#revGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div>
          <p className="mb-4 font-display text-lg text-ink">Recent Orders</p>
          <DataTable
            rows={orders.slice(0, 8)}
            emptyMessage={loading ? "Loading…" : "Abhi tak koi order nahi hai."}
            columns={[
              { header: "Student", render: (o) => o.userName },
              { header: "Course", render: (o) => o.courseTitle },
              { header: "Amount", render: (o) => `₹${o.amount?.toLocaleString("en-IN")}` },
              {
                header: "Status",
                render: (o) => <Badge tone={ORDER_STATUS_TONE[o.status] ?? "neutral"}>{o.status}</Badge>,
              },
              {
                header: "Date",
                render: (o) => (o.createdAt ? o.createdAt.toDate().toLocaleDateString("en-IN") : "—"),
              },
            ]}
          />
        </div>
      </div>
    </div>
  );
}
