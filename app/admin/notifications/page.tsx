"use client";

import { useState } from "react";
import { orderBy } from "firebase/firestore";
import { Send, Loader2 } from "lucide-react";
import Topbar from "@/components/admin/Topbar";
import DataTable from "@/components/admin/DataTable";
import FirebaseSetupNotice from "@/components/admin/FirebaseSetupNotice";
import { Field, TextInput, TextArea, PrimaryButton } from "@/components/admin/ui";
import { useCollection } from "@/lib/useCollection";
import { isFirebaseConfigured } from "@/lib/firebase";

type NotificationDoc = { id: string; title: string; body: string; recipientCount: number; sentAt?: { toDate: () => Date } };

export default function AdminNotificationsPage() {
  const { data: notifications, loading } = useCollection<NotificationDoc>("notifications", [orderBy("sentAt", "desc")]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    setSending(true);
    setMessage(null);
    try {
      const res = await fetch("/api/admin/notifications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, body }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setMessage({ type: "success", text: `${data.sent} devices ko push notification bhej diya.` });
      setTitle("");
      setBody("");
    } catch (err) {
      setMessage({ type: "error", text: err instanceof Error ? err.message : "Kuch galat ho gaya" });
    } finally {
      setSending(false);
    }
  }

  return (
    <div>
      <Topbar title="Notifications" />
      <div className="grid grid-cols-1 gap-6 p-5 sm:p-8 lg:grid-cols-[1fr_1.2fr]">
        <div>
          {!isFirebaseConfigured && <div className="mb-5"><FirebaseSetupNotice /></div>}
          <div className="rounded-2xl border border-ink/8 bg-white p-5 sm:p-6">
            <p className="mb-4 font-display text-lg text-ink">Send Push Notification</p>
            <form onSubmit={handleSend}>
              <Field label="Title">
                <TextInput required value={title} onChange={(e) => setTitle(e.target.value)} />
              </Field>
              <Field label="Message">
                <TextArea required value={body} onChange={(e) => setBody(e.target.value)} />
              </Field>

              {message && (
                <p className={`mb-4 rounded-lg px-3 py-2 text-sm ${message.type === "success" ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-600"}`}>
                  {message.text}
                </p>
              )}

              <PrimaryButton type="submit" disabled={sending} className="w-full">
                {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />} Send to All Students
              </PrimaryButton>
              <p className="mt-2 text-[0.72rem] text-ink-soft">
                FCM tokens studio app se students ke browsers/devices se aate hain jab wo notification permission dete hain.
              </p>
            </form>
          </div>
        </div>

        <div>
          <p className="mb-4 font-display text-lg text-ink">Sent Notifications</p>
          <DataTable
            rows={notifications}
            emptyMessage={loading ? "Loading…" : "Abhi tak koi notification nahi bheja gaya."}
            columns={[
              { header: "Title", render: (n) => n.title },
              { header: "Recipients", render: (n) => n.recipientCount },
              { header: "Sent On", render: (n) => (n.sentAt ? n.sentAt.toDate().toLocaleString("en-IN") : "—") },
            ]}
          />
        </div>
      </div>
    </div>
  );
}
