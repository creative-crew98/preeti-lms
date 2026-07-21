"use client";

import { useState } from "react";
import { addDoc, collection, deleteDoc, doc, serverTimestamp, updateDoc } from "firebase/firestore";
import { Plus, Loader2, Pencil } from "lucide-react";
import Topbar from "@/components/admin/Topbar";
import DataTable from "@/components/admin/DataTable";
import Modal from "@/components/admin/Modal";
import FirebaseSetupNotice from "@/components/admin/FirebaseSetupNotice";
import { Field, TextInput, Select, PrimaryButton, GhostButton, Badge, ConfirmDialog } from "@/components/admin/ui";
import { useCollection } from "@/lib/useCollection";
import { db, isFirebaseConfigured } from "@/lib/firebase";
import type { CouponDoc } from "@/lib/types";

const emptyForm = { code: "", type: "percent" as "percent" | "flat", value: "", maxUses: "", active: true };

export default function AdminCouponsPage() {
  const { data: coupons, loading } = useCollection<CouponDoc>("coupons");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<CouponDoc | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<CouponDoc | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(emptyForm);

  function openCreate() {
    setEditing(null);
    setForm(emptyForm);
    setModalOpen(true);
  }

  function openEdit(coupon: CouponDoc) {
    setEditing(coupon);
    setForm({
      code: coupon.code,
      type: coupon.type,
      value: String(coupon.value),
      maxUses: coupon.maxUses ? String(coupon.maxUses) : "",
      active: coupon.active,
    });
    setModalOpen(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        code: form.code.toUpperCase().trim(),
        type: form.type,
        value: Number(form.value) || 0,
        maxUses: form.maxUses ? Number(form.maxUses) : null,
        active: form.active,
      };
      if (editing) {
        await updateDoc(doc(db, "coupons", editing.id), payload);
      } else {
        await addDoc(collection(db, "coupons"), { ...payload, usedCount: 0, createdAt: serverTimestamp() });
      }
      setModalOpen(false);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    await deleteDoc(doc(db, "coupons", deleteTarget.id));
    setDeleteTarget(null);
  }

  async function toggleActive(coupon: CouponDoc) {
    await updateDoc(doc(db, "coupons", coupon.id), { active: !coupon.active });
  }

  return (
    <div>
      <Topbar title="Coupons" />
      <div className="space-y-5 p-5 sm:p-8">
        {!isFirebaseConfigured && <FirebaseSetupNotice />}

        <div className="flex items-center justify-between">
          <p className="text-sm text-ink-soft">{coupons.length} coupons</p>
          <PrimaryButton onClick={openCreate}>
            <Plus className="h-4 w-4" /> Add Coupon
          </PrimaryButton>
        </div>

        <DataTable
          rows={coupons}
          emptyMessage={loading ? "Loading…" : "Abhi koi coupon nahi hai."}
          columns={[
            { header: "Code", render: (c) => <span className="font-mono font-medium">{c.code}</span> },
            { header: "Discount", render: (c) => (c.type === "percent" ? `${c.value}%` : `₹${c.value}`) },
            { header: "Used", render: (c) => `${c.usedCount ?? 0}${c.maxUses ? ` / ${c.maxUses}` : ""}` },
            {
              header: "Status",
              render: (c) => (
                <button onClick={() => toggleActive(c)}>
                  <Badge tone={c.active ? "success" : "neutral"}>{c.active ? "active" : "disabled"}</Badge>
                </button>
              ),
            },
            {
              header: "",
              render: (c) => (
                <div className="flex items-center gap-4">
                  <button onClick={() => openEdit(c)} className="flex items-center gap-1 text-sm text-ink hover:underline">
                    <Pencil className="h-3.5 w-3.5" /> Edit
                  </button>
                  <button onClick={() => setDeleteTarget(c)} className="text-sm text-rose-600 hover:underline">
                    Delete
                  </button>
                </div>
              ),
            },
          ]}
        />
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? "Edit Coupon" : "Add Coupon"}>
        <form onSubmit={handleSubmit}>
          <Field label="Code">
            <TextInput required value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} placeholder="WELCOME20" />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Type">
              <Select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as "percent" | "flat" })}>
                <option value="percent">Percent (%)</option>
                <option value="flat">Flat (₹)</option>
              </Select>
            </Field>
            <Field label="Value">
              <TextInput type="number" min={0} required value={form.value} onChange={(e) => setForm({ ...form, value: e.target.value })} />
            </Field>
          </div>
          <Field label="Max Uses (optional)">
            <TextInput type="number" min={0} value={form.maxUses} onChange={(e) => setForm({ ...form, maxUses: e.target.value })} />
          </Field>
          <div className="flex justify-end gap-3">
            <GhostButton type="button" onClick={() => setModalOpen(false)}>Cancel</GhostButton>
            <PrimaryButton type="submit" disabled={saving}>
              {saving && <Loader2 className="h-4 w-4 animate-spin" />} Save
            </PrimaryButton>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete Coupon"
        message={`"${deleteTarget?.code}" delete karein?`}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
