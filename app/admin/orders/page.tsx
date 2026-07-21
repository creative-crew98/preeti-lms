"use client";

import { doc, updateDoc } from "firebase/firestore";
import Topbar from "@/components/admin/Topbar";
import DataTable from "@/components/admin/DataTable";
import FirebaseSetupNotice from "@/components/admin/FirebaseSetupNotice";
import { Badge } from "@/components/admin/ui";
import { useCollection } from "@/lib/useCollection";
import { db, isFirebaseConfigured } from "@/lib/firebase";
import type { OrderDoc } from "@/lib/types";

const STATUS_TONE: Record<string, "success" | "warning" | "danger" | "neutral"> = {
  paid: "success",
  pending: "warning",
  failed: "danger",
  refunded: "neutral",
};

export default function AdminOrdersPage() {
  const { data: orders, loading } = useCollection<OrderDoc>("orders");
  const totalRevenue = orders.filter((o) => o.status === "paid").reduce((s, o) => s + (o.amount || 0), 0);

  async function markRefunded(order: OrderDoc) {
    await updateDoc(doc(db, "orders", order.id), { status: "refunded" });
  }

  return (
    <div>
      <Topbar title="Orders & Payments" />
      <div className="space-y-5 p-5 sm:p-8">
        {!isFirebaseConfigured && <FirebaseSetupNotice />}

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-soft">
          <span>{orders.length} orders</span>
          <span>Total collected: <strong className="text-ink">₹{totalRevenue.toLocaleString("en-IN")}</strong></span>
        </div>

        <DataTable
          rows={orders}
          emptyMessage={loading ? "Loading…" : "Abhi koi order nahi hai — Razorpay checkout complete hone par order yahan aayega."}
          columns={[
            { header: "Student", render: (o) => o.userName },
            { header: "Course", render: (o) => o.courseTitle },
            { header: "Amount", render: (o) => `₹${o.amount?.toLocaleString("en-IN")}` },
            { header: "Coupon", render: (o) => o.couponCode || "—" },
            { header: "Razorpay ID", render: (o) => <span className="font-mono text-xs text-ink-soft">{o.razorpayPaymentId || o.razorpayOrderId || "—"}</span> },
            { header: "Status", render: (o) => <Badge tone={STATUS_TONE[o.status] ?? "neutral"}>{o.status}</Badge> },
            { header: "Date", render: (o) => (o.createdAt ? o.createdAt.toDate().toLocaleDateString("en-IN") : "—") },
            {
              header: "",
              render: (o) =>
                o.status === "paid" ? (
                  <button onClick={() => markRefunded(o)} className="text-sm text-rose-600 hover:underline">
                    Mark Refunded
                  </button>
                ) : null,
            },
          ]}
        />
      </div>
    </div>
  );
}
