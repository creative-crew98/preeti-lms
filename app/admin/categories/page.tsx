"use client";

import { useState } from "react";
import { addDoc, collection, deleteDoc, doc, serverTimestamp, updateDoc } from "firebase/firestore";
import { Plus, Loader2, Pencil } from "lucide-react";
import Topbar from "@/components/admin/Topbar";
import DataTable from "@/components/admin/DataTable";
import Modal from "@/components/admin/Modal";
import FirebaseSetupNotice from "@/components/admin/FirebaseSetupNotice";
import { Field, TextInput, TextArea, PrimaryButton, GhostButton, ConfirmDialog } from "@/components/admin/ui";
import { useCollection } from "@/lib/useCollection";
import { db, isFirebaseConfigured } from "@/lib/firebase";
import type { CategoryDoc } from "@/lib/types";

const slugify = (s: string) => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export default function AdminCategoriesPage() {
  const { data: categories, loading } = useCollection<CategoryDoc>("categories");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<CategoryDoc | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<CategoryDoc | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ name: "", description: "" });

  function openCreate() {
    setEditing(null);
    setForm({ name: "", description: "" });
    setModalOpen(true);
  }

  function openEdit(cat: CategoryDoc) {
    setEditing(cat);
    setForm({ name: cat.name, description: cat.description ?? "" });
    setModalOpen(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      if (editing) {
        await updateDoc(doc(db, "categories", editing.id), {
          name: form.name,
          slug: slugify(form.name),
          description: form.description,
        });
      } else {
        await addDoc(collection(db, "categories"), {
          name: form.name,
          slug: slugify(form.name),
          description: form.description,
          courseCount: 0,
          createdAt: serverTimestamp(),
        });
      }
      setModalOpen(false);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    await deleteDoc(doc(db, "categories", deleteTarget.id));
    setDeleteTarget(null);
  }

  return (
    <div>
      <Topbar title="Categories" />
      <div className="space-y-5 p-5 sm:p-8">
        {!isFirebaseConfigured && <FirebaseSetupNotice />}

        <div className="flex items-center justify-between">
          <p className="text-sm text-ink-soft">{categories.length} categories</p>
          <PrimaryButton onClick={openCreate}>
            <Plus className="h-4 w-4" /> Add Category
          </PrimaryButton>
        </div>

        <DataTable
          rows={categories}
          emptyMessage={loading ? "Loading…" : "Abhi koi category nahi hai."}
          columns={[
            { header: "Name", render: (c) => <span className="font-medium">{c.name}</span> },
            { header: "Slug", render: (c) => <span className="text-ink-soft">/{c.slug}</span> },
            { header: "Courses", render: (c) => c.courseCount ?? 0 },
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

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? "Edit Category" : "Add Category"}>
        <form onSubmit={handleSubmit}>
          <Field label="Name">
            <TextInput required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </Field>
          <Field label="Description (optional)">
            <TextArea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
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
        title="Delete Category"
        message={`"${deleteTarget?.name}" delete karein? Courses is category se unlinked ho jayenge.`}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
