"use client";

import { useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { Plus, Loader2, Award } from "lucide-react";
import Topbar from "@/components/admin/Topbar";
import DataTable from "@/components/admin/DataTable";
import Modal from "@/components/admin/Modal";
import FirebaseSetupNotice from "@/components/admin/FirebaseSetupNotice";
import { Field, Select, PrimaryButton, GhostButton } from "@/components/admin/ui";
import { useCollection } from "@/lib/useCollection";
import { db, isFirebaseConfigured } from "@/lib/firebase";
import type { EnrollmentDoc } from "@/lib/types";

type CertificateDoc = {
  id: string;
  userName: string;
  courseTitle: string;
  issuedAt?: { toDate: () => Date };
};

export default function AdminCertificatesPage() {
  const { data: certificates, loading } = useCollection<CertificateDoc>("certificates");
  const { data: enrollments } = useCollection<EnrollmentDoc>("enrollments");
  const [modalOpen, setModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [enrollmentId, setEnrollmentId] = useState("");

  const completedEnrollments = enrollments.filter((e) => e.status === "completed" || e.progress >= 100);

  async function handleIssue(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const enrollment = enrollments.find((en) => en.id === enrollmentId);
      if (!enrollment) return;
      await addDoc(collection(db, "certificates"), {
        userId: enrollment.userId,
        userName: enrollment.userName,
        courseId: enrollment.courseId,
        courseTitle: enrollment.courseTitle,
        issuedAt: serverTimestamp(),
      });
      setModalOpen(false);
      setEnrollmentId("");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <Topbar title="Certificates" />
      <div className="space-y-5 p-5 sm:p-8">
        {!isFirebaseConfigured && <FirebaseSetupNotice />}

        <div className="flex items-center justify-between">
          <p className="text-sm text-ink-soft">{certificates.length} certificates issued</p>
          <PrimaryButton onClick={() => setModalOpen(true)}>
            <Plus className="h-4 w-4" /> Issue Certificate
          </PrimaryButton>
        </div>

        <DataTable
          rows={certificates}
          emptyMessage={loading ? "Loading…" : "Abhi tak koi certificate issue nahi hua."}
          columns={[
            {
              header: "Student",
              render: (c) => (
                <span className="flex items-center gap-2 font-medium">
                  <Award className="h-3.5 w-3.5 text-gold" /> {c.userName}
                </span>
              ),
            },
            { header: "Course", render: (c) => c.courseTitle },
            {
              header: "Issued On",
              render: (c) => (c.issuedAt ? c.issuedAt.toDate().toLocaleDateString("en-IN") : "—"),
            },
          ]}
        />
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Issue Certificate">
        <form onSubmit={handleIssue}>
          <Field label="Completed Enrollment">
            <Select required value={enrollmentId} onChange={(e) => setEnrollmentId(e.target.value)}>
              <option value="">Select student + course</option>
              {(completedEnrollments.length ? completedEnrollments : enrollments).map((en) => (
                <option key={en.id} value={en.id}>{en.userName} — {en.courseTitle} ({en.progress}%)</option>
              ))}
            </Select>
          </Field>
          <div className="flex justify-end gap-3">
            <GhostButton type="button" onClick={() => setModalOpen(false)}>Cancel</GhostButton>
            <PrimaryButton type="submit" disabled={saving || !enrollmentId}>
              {saving && <Loader2 className="h-4 w-4 animate-spin" />} Issue
            </PrimaryButton>
          </div>
        </form>
      </Modal>
    </div>
  );
}
