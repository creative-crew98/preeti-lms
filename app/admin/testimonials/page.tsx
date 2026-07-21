"use client";

import { useState } from "react";
import { addDoc, collection, deleteDoc, doc, serverTimestamp, updateDoc } from "firebase/firestore";
import { Plus, Loader2, Pencil } from "lucide-react";
import Topbar from "@/components/admin/Topbar";
import DataTable from "@/components/admin/DataTable";
import Modal from "@/components/admin/Modal";
import FirebaseSetupNotice from "@/components/admin/FirebaseSetupNotice";
import { Field, TextInput, TextArea, PrimaryButton, GhostButton, Badge, ConfirmDialog } from "@/components/admin/ui";
import { useCollection } from "@/lib/useCollection";
import { db, isFirebaseConfigured } from "@/lib/firebase";
import type { TestimonialDoc } from "@/lib/types";

const emptyForm = { name: "", role: "", quote: "", rating: "5", featured: false };

export default function AdminTestimonialsPage() {
  const { data: testimonials, loading } = useCollection<TestimonialDoc>("testimonials");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<TestimonialDoc | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<TestimonialDoc | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(emptyForm);

  function openCreate() {
    setEditing(null);
    setForm(emptyForm);
    setModalOpen(true);
  }

  function openEdit(t: TestimonialDoc) {
    setEditing(t);
    setForm({ name: t.name, role: t.role ?? "", quote: t.quote, rating: String(t.rating ?? 5), featured: !!t.featured });
    setModalOpen(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        name: form.name,
        role: form.role,
        quote: form.quote,
        rating: Number(form.rating) || 5,
        featured: form.featured,
      };
      if (editing) {
        await updateDoc(doc(db, "testimonials", editing.id), payload);
      } else {
        await addDoc(collection(db, "testimonials"), { ...payload, createdAt: serverTimestamp() });
      }
      setModalOpen(false);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    await deleteDoc(doc(db, "testimonials", deleteTarget.id));
    setDeleteTarget(null);
  }

  async function toggleFeatured(t: TestimonialDoc) {
    await updateDoc(doc(db, "testimonials", t.id), { featured: !t.featured });
  }

  return (
    <div>
      <Topbar title="Testimonials" />
      <div className="space-y-5 p-5 sm:p-8">
        {!isFirebaseConfigured && <FirebaseSetupNotice />}

        <div className="flex items-center justify-between">
          <p className="text-sm text-ink-soft">{testimonials.length} testimonials</p>
          <PrimaryButton onClick={openCreate}>
            <Plus className="h-4 w-4" /> Add Testimonial
          </PrimaryButton>
        </div>

        <DataTable
          rows={testimonials}
          emptyMessage={loading ? "Loading…" : "Abhi koi testimonial nahi hai."}
          columns={[
            { header: "Name", render: (t) => <span className="font-medium">{t.name}</span> },
            { header: "Quote", render: (t) => <span className="line-clamp-2 max-w-xs text-ink-soft">{t.quote}</span> },
            { header: "Rating", render: (t) => "★".repeat(t.rating ?? 5) },
            {
              header: "Featured",
              render: (t) => (
                <button onClick={() => toggleFeatured(t)}>
                  <Badge tone={t.featured ? "gold" : "neutral"}>{t.featured ? "featured" : "hidden"}</Badge>
                </button>
              ),
            },
            {
              header: "",
              render: (t) => (
                <div className="flex items-center gap-4">
                  <button onClick={() => openEdit(t)} className="flex items-center gap-1 text-sm text-ink hover:underline">
                    <Pencil className="h-3.5 w-3.5" /> Edit
                  </button>
                  <button onClick={() => setDeleteTarget(t)} className="text-sm text-rose-600 hover:underline">
                    Delete
                  </button>
                </div>
              ),
            },
          ]}
        />
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? "Edit Testimonial" : "Add Testimonial"}>
        <form onSubmit={handleSubmit}>
          <Field label="Name">
            <TextInput required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </Field>
          <Field label="Role / Title (optional)">
            <TextInput value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} placeholder="e.g. Program Graduate" />
          </Field>
          <Field label="Quote">
            <TextArea required value={form.quote} onChange={(e) => setForm({ ...form, quote: e.target.value })} />
          </Field>
          <Field label="Rating (1-5)">
            <TextInput type="number" min={1} max={5} value={form.rating} onChange={(e) => setForm({ ...form, rating: e.target.value })} />
          </Field>
          <label className="mb-4 flex items-center gap-2 text-sm text-ink">
            <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} />
            Feature on homepage
          </label>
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
        title="Delete Testimonial"
        message={`"${deleteTarget?.name}" ka testimonial delete karein?`}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
