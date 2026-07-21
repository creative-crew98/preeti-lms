"use client";

import { useState } from "react";
import { doc, updateDoc } from "firebase/firestore";
import { Plus, Loader2 } from "lucide-react";
import Topbar from "@/components/admin/Topbar";
import DataTable from "@/components/admin/DataTable";
import Modal from "@/components/admin/Modal";
import FirebaseSetupNotice from "@/components/admin/FirebaseSetupNotice";
import { Field, TextInput, Select, PrimaryButton, GhostButton, Badge, ConfirmDialog } from "@/components/admin/ui";
import { useCollection } from "@/lib/useCollection";
import { db, isFirebaseConfigured } from "@/lib/firebase";
import type { UserDoc, Role } from "@/lib/types";

export default function AdminUsersPage() {
  const { data: users, loading } = useCollection<UserDoc>("users");
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<UserDoc | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "student" as Role, phone: "" });

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setFormError(null);
    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "User create nahi ho paya");
      setModalOpen(false);
      setForm({ name: "", email: "", password: "", role: "student", phone: "" });
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Kuch galat ho gaya");
    } finally {
      setSaving(false);
    }
  }

  async function toggleStatus(user: UserDoc) {
    await updateDoc(doc(db, "users", user.id), {
      status: user.status === "active" ? "blocked" : "active",
    });
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await fetch(`/api/admin/users/${deleteTarget.id}`, { method: "DELETE" });
      setDeleteTarget(null);
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div>
      <Topbar title="Users" />
      <div className="space-y-5 p-5 sm:p-8">
        {!isFirebaseConfigured && <FirebaseSetupNotice />}

        <div className="flex items-center justify-between">
          <p className="text-sm text-ink-soft">{users.length} total users</p>
          <PrimaryButton onClick={() => setModalOpen(true)}>
            <Plus className="h-4 w-4" /> Add User
          </PrimaryButton>
        </div>

        <DataTable
          rows={users}
          emptyMessage={loading ? "Loading…" : "Abhi koi user nahi hai."}
          columns={[
            { header: "Name", render: (u) => <span className="font-medium">{u.name}</span> },
            { header: "Email", render: (u) => u.email },
            {
              header: "Role",
              render: (u) => <Badge tone={u.role === "admin" ? "gold" : "neutral"}>{u.role}</Badge>,
            },
            {
              header: "Status",
              render: (u) => (
                <button
                  onClick={() => toggleStatus(u)}
                  title="Click to toggle"
                >
                  <Badge tone={u.status === "active" ? "success" : "danger"}>{u.status}</Badge>
                </button>
              ),
            },
            { header: "Courses", render: (u) => u.coursesEnrolled ?? 0 },
            {
              header: "",
              render: (u) => (
                <button
                  onClick={() => setDeleteTarget(u)}
                  className="text-sm text-rose-600 hover:underline"
                >
                  Delete
                </button>
              ),
            },
          ]}
        />
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Add User">
        <form onSubmit={handleCreate}>
          <Field label="Full Name">
            <TextInput required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </Field>
          <Field label="Email">
            <TextInput type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </Field>
          <Field label="Password">
            <TextInput type="password" required minLength={6} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          </Field>
          <Field label="Phone (optional)">
            <TextInput value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </Field>
          <Field label="Role">
            <Select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value as Role })}>
              <option value="student">Student</option>
              <option value="coach">Coach</option>
              <option value="admin">Admin</option>
            </Select>
          </Field>

          {formError && <p className="mb-4 rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-600">{formError}</p>}

          <div className="flex justify-end gap-3">
            <GhostButton type="button" onClick={() => setModalOpen(false)}>Cancel</GhostButton>
            <PrimaryButton type="submit" disabled={saving}>
              {saving && <Loader2 className="h-4 w-4 animate-spin" />} Create User
            </PrimaryButton>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete User"
        message={`${deleteTarget?.name} ko permanently delete karein? Ye undo nahi ho sakta.`}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        confirmLabel={deleting ? "Deleting…" : "Delete"}
      />
    </div>
  );
}
