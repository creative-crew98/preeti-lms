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
import type { PostDoc, PostStatus } from "@/lib/types";

const slugify = (s: string) => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const emptyForm = { title: "", excerpt: "", content: "", author: "Preeti", status: "draft" as PostStatus };

export default function AdminBlogPage() {
  const { data: posts, loading } = useCollection<PostDoc>("posts");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<PostDoc | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<PostDoc | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(emptyForm);

  function openCreate() {
    setEditing(null);
    setForm(emptyForm);
    setModalOpen(true);
  }

  function openEdit(post: PostDoc) {
    setEditing(post);
    setForm({
      title: post.title,
      excerpt: post.excerpt ?? "",
      content: post.content ?? "",
      author: post.author ?? "Preeti",
      status: post.status,
    });
    setModalOpen(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        title: form.title,
        slug: slugify(form.title),
        excerpt: form.excerpt,
        content: form.content,
        author: form.author,
        status: form.status,
      };
      if (editing) {
        await updateDoc(doc(db, "posts", editing.id), payload);
      } else {
        await addDoc(collection(db, "posts"), { ...payload, createdAt: serverTimestamp() });
      }
      setModalOpen(false);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    await deleteDoc(doc(db, "posts", deleteTarget.id));
    setDeleteTarget(null);
  }

  return (
    <div>
      <Topbar title="Blog Management" />
      <div className="space-y-5 p-5 sm:p-8">
        {!isFirebaseConfigured && <FirebaseSetupNotice />}

        <div className="flex items-center justify-between">
          <p className="text-sm text-ink-soft">{posts.length} posts</p>
          <PrimaryButton onClick={openCreate}>
            <Plus className="h-4 w-4" /> New Post
          </PrimaryButton>
        </div>

        <DataTable
          rows={posts}
          emptyMessage={loading ? "Loading…" : "Abhi koi blog post nahi hai."}
          columns={[
            { header: "Title", render: (p) => <span className="font-medium">{p.title}</span> },
            { header: "Author", render: (p) => p.author || "—" },
            { header: "Status", render: (p) => <Badge tone={p.status === "published" ? "success" : "warning"}>{p.status}</Badge> },
            {
              header: "",
              render: (p) => (
                <div className="flex items-center gap-4">
                  <button onClick={() => openEdit(p)} className="flex items-center gap-1 text-sm text-ink hover:underline">
                    <Pencil className="h-3.5 w-3.5" /> Edit
                  </button>
                  <button onClick={() => setDeleteTarget(p)} className="text-sm text-rose-600 hover:underline">
                    Delete
                  </button>
                </div>
              ),
            },
          ]}
        />
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? "Edit Post" : "New Post"}>
        <form onSubmit={handleSubmit}>
          <Field label="Title">
            <TextInput required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          </Field>
          <Field label="Excerpt">
            <TextArea value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} />
          </Field>
          <Field label="Content">
            <TextArea className="min-h-40" value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Author">
              <TextInput value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} />
            </Field>
            <Field label="Status">
              <Select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as PostStatus })}>
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </Select>
            </Field>
          </div>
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
        title="Delete Post"
        message={`"${deleteTarget?.title}" delete karein?`}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
