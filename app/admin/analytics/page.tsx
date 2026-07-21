"use client";

import { useMemo } from "react";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from "recharts";
import Topbar from "@/components/admin/Topbar";
import FirebaseSetupNotice from "@/components/admin/FirebaseSetupNotice";
import { useCollection } from "@/lib/useCollection";
import { isFirebaseConfigured } from "@/lib/firebase";
import type { CourseDoc, OrderDoc, UserDoc, EnrollmentDoc } from "@/lib/types";

const PIE_COLORS = ["#2b1b4a", "#b98b3e", "#c9b6e4", "#f0cfc0", "#6b5b8a"];

export default function AdminAnalyticsPage() {
  const { data: courses } = useCollection<CourseDoc>("courses");
  const { data: orders } = useCollection<OrderDoc>("orders");
  const { data: users } = useCollection<UserDoc>("users");
  const { data: enrollments } = useCollection<EnrollmentDoc>("enrollments");

  const topCourses = useMemo(
    () =>
      [...courses]
        .sort((a, b) => (b.enrollCount ?? 0) - (a.enrollCount ?? 0))
        .slice(0, 6)
        .map((c) => ({ name: c.title.length > 18 ? c.title.slice(0, 18) + "…" : c.title, enrollments: c.enrollCount ?? 0 })),
    [courses]
  );

  const roleSplit = useMemo(() => {
    const counts: Record<string, number> = {};
    users.forEach((u) => {
      counts[u.role] = (counts[u.role] ?? 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [users]);

  const orderStatusSplit = useMemo(() => {
    const counts: Record<string, number> = {};
    orders.forEach((o) => {
      counts[o.status] = (counts[o.status] ?? 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [orders]);

  const avgProgress = useMemo(() => {
    if (!enrollments.length) return 0;
    return Math.round(enrollments.reduce((s, e) => s + (e.progress ?? 0), 0) / enrollments.length);
  }, [enrollments]);

  return (
    <div>
      <Topbar title="Analytics" />
      <div className="space-y-6 p-5 sm:p-8">
        {!isFirebaseConfigured && <FirebaseSetupNotice />}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-ink/8 bg-white p-5">
            <p className="text-[0.8rem] text-ink-soft">Conversion (paid orders)</p>
            <p className="mt-2 font-display text-2xl text-ink">
              {orders.length ? Math.round((orders.filter((o) => o.status === "paid").length / orders.length) * 100) : 0}%
            </p>
          </div>
          <div className="rounded-2xl border border-ink/8 bg-white p-5">
            <p className="text-[0.8rem] text-ink-soft">Avg. Course Progress</p>
            <p className="mt-2 font-display text-2xl text-ink">{avgProgress}%</p>
          </div>
          <div className="rounded-2xl border border-ink/8 bg-white p-5">
            <p className="text-[0.8rem] text-ink-soft">Total Users</p>
            <p className="mt-2 font-display text-2xl text-ink">{users.length}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-ink/8 bg-white p-5 sm:p-6">
            <p className="mb-4 font-display text-lg text-ink">Top Courses by Enrollment</p>
            {topCourses.length === 0 ? (
              <p className="py-10 text-center text-sm text-ink-soft">Abhi data nahi hai.</p>
            ) : (
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={topCourses}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#2b1b4a10" vertical={false} />
                    <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#6b5b8a" }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 12, fill: "#6b5b8a" }} axisLine={false} tickLine={false} width={30} />
                    <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #2b1b4a20" }} />
                    <Bar dataKey="enrollments" fill="#2b1b4a" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-ink/8 bg-white p-5 sm:p-6">
            <p className="mb-4 font-display text-lg text-ink">User Base by Role</p>
            {roleSplit.length === 0 ? (
              <p className="py-10 text-center text-sm text-ink-soft">Abhi data nahi hai.</p>
            ) : (
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={roleSplit} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={2}>
                      {roleSplit.map((_, i) => (
                        <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                      ))}
                    </Pie>
                    <Legend />
                    <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #2b1b4a20" }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-ink/8 bg-white p-5 sm:p-6 lg:col-span-2">
            <p className="mb-4 font-display text-lg text-ink">Order Status Breakdown</p>
            {orderStatusSplit.length === 0 ? (
              <p className="py-10 text-center text-sm text-ink-soft">Abhi data nahi hai.</p>
            ) : (
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={orderStatusSplit} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#2b1b4a10" horizontal={false} />
                    <XAxis type="number" tick={{ fontSize: 12, fill: "#6b5b8a" }} axisLine={false} tickLine={false} />
                    <YAxis type="category" dataKey="name" tick={{ fontSize: 12, fill: "#6b5b8a" }} axisLine={false} tickLine={false} width={80} />
                    <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #2b1b4a20" }} />
                    <Bar dataKey="value" fill="#b98b3e" radius={[0, 6, 6, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
