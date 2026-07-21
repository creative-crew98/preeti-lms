"use client";

import { useState } from "react";
import { orderBy } from "firebase/firestore";
import { Send, Loader2 } from "lucide-react";
import Topbar from "@/components/admin/Topbar";
import DataTable from "@/components/admin/DataTable";
import FirebaseSetupNotice from "@/components/admin/FirebaseSetupNotice";
import { Field, TextInput, TextArea, PrimaryButton, Select } from "@/components/admin/ui";
import { useCollection } from "@/lib/useCollection";
import { isFirebaseConfigured } from "@/lib/firebase";
import type { UserDoc } from "@/lib/types";

type CampaignDoc = { id: string; subject: string; recipientCount: number; sentAt?: { toDate: () => Date } };

export default function AdminEmailCampaignsPage() {
  const { data: campaigns, loading } = useCollection<CampaignDoc>("email_campaigns", [orderBy("sentAt", "desc")]);
  const { data: users } = useCollection<UserDoc>("users");
  const [audience, setAudience] = useState<"all" | "student" | "coach">("student");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    setSending(true);
    setMessage(null);
    try {
      const recipients = users
        .filter((u) => audience === "all" || u.role === audience)
        .map((u) => u.email);

      const res = await fetch("/api/admin/email-campaigns", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subject, body, recipients }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setMessage({ type: "success", text: `Bhej diya ${recipients.length} logo ko.` });
      setSubject("");
      setBody("");
    } catch (err) {
      setMessage({ type: "error", text: err instanceof Error ? err.message : "Kuch galat ho gaya" });
    } finally {
      setSending(false);
    }
  }

  return (
    <div>
      <Topbar title="Email Campaigns" />
      <div className="grid grid-cols-1 gap-6 p-5 sm:p-8 lg:grid-cols-[1fr_1.2fr]">
        <div>
          {!isFirebaseConfigured && <div className="mb-5"><FirebaseSetupNotice /></div>}
          <div className="rounded-2xl border border-ink/8 bg-white p-5 sm:p-6">
            <p className="mb-4 font-display text-lg text-ink">Compose Campaign</p>
            <form onSubmit={handleSend}>
              <Field label="Audience">
                <Select value={audience} onChange={(e) => setAudience(e.target.value as typeof audience)}>
                  <option value="student">Students</option>
                  <option value="coach">Coaches</option>
                  <option value="all">Everyone</option>
                </Select>
              </Field>
              <Field label="Subject">
                <TextInput required value={subject} onChange={(e) => setSubject(e.target.value)} />
              </Field>
              <Field label="Message (HTML supported)">
                <TextArea className="min-h-32" required value={body} onChange={(e) => setBody(e.target.value)} />
              </Field>

              {message && (
                <p className={`mb-4 rounded-lg px-3 py-2 text-sm ${message.type === "success" ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-600"}`}>
                  {message.text}
                </p>
              )}

              <PrimaryButton type="submit" disabled={sending} className="w-full">
                {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />} Send Campaign
              </PrimaryButton>
              <p className="mt-2 text-[0.72rem] text-ink-soft">
                Bhejne ke liye Resend API key .env.local me honi chahiye.
              </p>
            </form>
          </div>
        </div>

        <div>
          <p className="mb-4 font-display text-lg text-ink">Sent Campaigns</p>
          <DataTable
            rows={campaigns}
            emptyMessage={loading ? "Loading…" : "Abhi tak koi campaign nahi bheja gaya."}
            columns={[
              { header: "Subject", render: (c) => c.subject },
              { header: "Recipients", render: (c) => c.recipientCount },
              { header: "Sent On", render: (c) => (c.sentAt ? c.sentAt.toDate().toLocaleString("en-IN") : "—") },
            ]}
          />
        </div>
      </div>
    </div>
  );
}
