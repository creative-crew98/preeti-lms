"use client";

import { useState } from "react";
import { addDoc, collection, doc, serverTimestamp, updateDoc, increment } from "firebase/firestore";
import { Plus, Loader2 } from "lucide-react";
import Topbar from "@/components/admin/Topbar";
import DataTable from "@/components/admin/DataTable";
import Modal from "@/components/admin/Modal";
import FirebaseSetupNotice from "@/components/admin/FirebaseSetupNotice";
import { Field, Select, PrimaryButton, GhostButton, Badge } from "@/components/admin/ui";
import { useCollection } from "@/lib/useCollection";
import { db, isFirebaseConfigured } from "@/lib/firebase";
import type { EnrollmentDoc, UserDoc, CourseDoc } from "@/lib/types";

const STATUS_TONE: Record<string, "success" | "warning" | "neutral"> = {
  active: "success",
  completed: "success",
  expired: "neutral",
};

export default function AdminEnrollmentsPage() {
  const { data: enrollments, loading } = useCollection<EnrollmentDoc>("enrollments");
  const { data: users } = useCollection<UserDoc>("users");
  const { data: courses } = useCollection<CourseDoc>("courses");
  const [modalOpen, setModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ userId: "", courseId: "" });

  const students = users.filter((u) => u.role === "student");

  async function handleEnroll(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const user = students.find((u) => u.id === form.userId);
      const course = courses.find((c) => c.id === form.courseId);
      if (!user || !course) return;

      await addDoc(collection(db, "enrollments"), {
        userId: user.id,
        userName: user.name,
        courseId: course.id,
        courseTitle: course.title,
        progress: 0,
        status: "active",
        enrolledAt: serverTimestamp(),
      });
      await updateDoc(doc(db, "courses", course.id), { enrollCount: increment(1) });
      await updateDoc(doc(db, "users", user.id), { coursesEnrolled: increment(1) });
      setModalOpen(false);
      setForm({ userId: "", courseId: "" });
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <Topbar title="Enrollments" />
      <div className="space-y-5 p-5 sm:p-8">
        {!isFirebaseConfigured && <FirebaseSetupNotice />}

        <div className="flex items-center justify-between">
          <p className="text-sm text-ink-soft">{enrollments.length} enrollments</p>
          <PrimaryButton onClick={() => setModalOpen(true)}>
            <Plus className="h-4 w-4" /> Manually Enroll
          </PrimaryButton>
        </div>

        <DataTable
          rows={enrollments}
          emptyMessage={loading ? "Loading…" : "Abhi koi enrollment nahi hai — payment ke baad ye yahan automatically aayega."}
          columns={[
            { header: "Student", render: (e) => e.userName },
            { header: "Course", render: (e) => e.courseTitle },
            {
              header: "Progress",
              render: (e) => (
                <div className="flex items-center gap-2">
                  <div className="h-1.5 w-24 overflow-hidden rounded-full bg-ink/10">
                    <div className="h-full bg-gold" style={{ width: `${e.progress ?? 0}%` }} />
                  </div>
                  <span className="text-xs text-ink-soft">{e.progress ?? 0}%</span>
                </div>
              ),
            },
            { header: "Status", render: (e) => <Badge tone={STATUS_TONE[e.status] ?? "neutral"}>{e.status}</Badge> },
            {
              header: "Enrolled On",
              render: (e) => (e.enrolledAt ? e.enrolledAt.toDate().toLocaleDateString("en-IN") : "—"),
            },
          ]}
        />
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Manually Enroll Student">
        <form onSubmit={handleEnroll}>
          <Field label="Student">
            <Select required value={form.userId} onChange={(e) => setForm({ ...form, userId: e.target.value })}>
              <option value="">Select student</option>
              {students.map((s) => (
                <option key={s.id} value={s.id}>{s.name} ({s.email})</option>
              ))}
            </Select>
          </Field>
          <Field label="Course">
            <Select required value={form.courseId} onChange={(e) => setForm({ ...form, courseId: e.target.value })}>
              <option value="">Select course</option>
              {courses.map((c) => (
                <option key={c.id} value={c.id}>{c.title}</option>
              ))}
            </Select>
          </Field>
          <div className="flex justify-end gap-3">
            <GhostButton type="button" onClick={() => setModalOpen(false)}>Cancel</GhostButton>
            <PrimaryButton type="submit" disabled={saving}>
              {saving && <Loader2 className="h-4 w-4 animate-spin" />} Enroll
            </PrimaryButton>
          </div>
        </form>
      </Modal>
    </div>
  );
}
