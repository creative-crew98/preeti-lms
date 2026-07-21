"use client";

import { useState } from "react";
import { addDoc, collection, deleteDoc, doc, serverTimestamp, updateDoc } from "firebase/firestore";
import { Plus, Loader2, Pencil } from "lucide-react";
import Topbar from "@/components/admin/Topbar";
import DataTable from "@/components/admin/DataTable";
import Modal from "@/components/admin/Modal";
import FirebaseSetupNotice from "@/components/admin/FirebaseSetupNotice";
import { Field, TextInput, TextArea, Select, PrimaryButton, GhostButton, Badge, ConfirmDialog } from "@/components/admin/ui";
import { useCollection } from "@/lib/useCollection";
import { db, isFirebaseConfigured } from "@/lib/firebase";
import type { CourseDoc, CategoryDoc, CourseStatus } from "@/lib/types";

const slugify = (s: string) => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const STATUS_TONE: Record<CourseStatus, "success" | "warning" | "neutral"> = {
  published: "success",
  draft: "warning",
  archived: "neutral",
};

const emptyForm = {
  title: "",
  categoryId: "",
  price: "",
  compareAtPrice: "",
  status: "draft" as CourseStatus,
  description: "",
};

export default function AdminCoursesPage() {
  const { data: courses, loading } = useCollection<CourseDoc>("courses");
  const { data: categories } = useCollection<CategoryDoc>("categories");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<CourseDoc | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<CourseDoc | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(emptyForm);

  function openCreate() {
    setEditing(null);
    setForm(emptyForm);
    setModalOpen(true);
  }

  function openEdit(course: CourseDoc) {
    setEditing(course);
    setForm({
      title: course.title,
      categoryId: course.categoryId ?? "",
      price: String(course.price ?? ""),
      compareAtPrice: course.compareAtPrice ? String(course.compareAtPrice) : "",
      status: course.status,
      description: course.description ?? "",
    });
    setModalOpen(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const categoryName = categories.find((c) => c.id === form.categoryId)?.name ?? "";
      const payload = {
        title: form.title,
        slug: slugify(form.title),
        categoryId: form.categoryId,
        categoryName,
        price: Number(form.price) || 0,
        compareAtPrice: form.compareAtPrice ? Number(form.compareAtPrice) : null,
        status: form.status,
        description: form.description,
      };
      if (editing) {
        await updateDoc(doc(db, "courses", editing.id), payload);
      } else {
        await addDoc(collection(db, "courses"), {
          ...payload,
          moduleCount: 0,
          lessonCount: 0,
          enrollCount: 0,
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
    await deleteDoc(doc(db, "courses", deleteTarget.id));
    setDeleteTarget(null);
  }

  return (
    <div>
      <Topbar title="Courses" />
      <div className="space-y-5 p-5 sm:p-8">
        {!isFirebaseConfigured && <FirebaseSetupNotice />}

        <div className="flex items-center justify-between">
          <p className="text-sm text-ink-soft">{courses.length} courses</p>
          <PrimaryButton onClick={openCreate}>
            <Plus className="h-4 w-4" /> Add Course
          </PrimaryButton>
        </div>

        <DataTable
          rows={courses}
          emptyMessage={loading ? "Loading…" : "Abhi koi course nahi hai."}
          columns={[
            { header: "Title", render: (c) => <span className="font-medium">{c.title}</span> },
            { header: "Category", render: (c) => c.categoryName || "—" },
            { header: "Price", render: (c) => `₹${c.price?.toLocaleString("en-IN")}` },
            { header: "Enrolled", render: (c) => c.enrollCount ?? 0 },
            { header: "Status", render: (c) => <Badge tone={STATUS_TONE[c.status]}>{c.status}</Badge> },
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

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? "Edit Course" : "Add Course"}>
        <form onSubmit={handleSubmit}>
          <Field label="Title">
            <TextInput required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          </Field>
          <Field label="Category">
            <Select required value={form.categoryId} onChange={(e) => setForm({ ...form, categoryId: e.target.value })}>
              <option value="">Select category</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </Select>
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Price (₹)">
              <TextInput type="number" min={0} required value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
            </Field>
            <Field label="Compare-at Price (₹)">
              <TextInput type="number" min={0} value={form.compareAtPrice} onChange={(e) => setForm({ ...form, compareAtPrice: e.target.value })} />
            </Field>
          </div>
          <Field label="Status">
            <Select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as CourseStatus })}>
              <option value="draft">Draft</option>
              <option value="published">Published</option>
              <option value="archived">Archived</option>
            </Select>
          </Field>
          <Field label="Description">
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
        title="Delete Course"
        message={`"${deleteTarget?.title}" delete karein? Ye action undo nahi ho sakta.`}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
