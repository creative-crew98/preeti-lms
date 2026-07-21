"use client";

import { useEffect, useState } from "react";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { Loader2, Save } from "lucide-react";
import Topbar from "@/components/admin/Topbar";
import FirebaseSetupNotice from "@/components/admin/FirebaseSetupNotice";
import { Field, TextInput, TextArea, PrimaryButton } from "@/components/admin/ui";
import { db, isFirebaseConfigured } from "@/lib/firebase";

type SiteSettings = {
  siteName: string;
  supportEmail: string;
  supportPhone: string;
  razorpayKeyId: string;
  announcementBanner: string;
};

const defaults: SiteSettings = {
  siteName: "Preeti Soulpreneur",
  supportEmail: "hello@preetisoulpreneur.com",
  supportPhone: "+91 98765 43210",
  razorpayKeyId: "",
  announcementBanner: "",
};

export default function AdminSettingsPage() {
  const [form, setForm] = useState<SiteSettings>(defaults);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!isFirebaseConfigured) {
      setLoading(false);
      return;
    }
    getDoc(doc(db, "settings", "site")).then((snap) => {
      if (snap.exists()) setForm({ ...defaults, ...(snap.data() as Partial<SiteSettings>) });
      setLoading(false);
    });
  }, []);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    try {
      await setDoc(doc(db, "settings", "site"), form, { merge: true });
      setSaved(true);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <Topbar title="Settings" />
      <div className="max-w-xl space-y-5 p-5 sm:p-8">
        {!isFirebaseConfigured && <FirebaseSetupNotice />}

        <div className="rounded-2xl border border-ink/8 bg-white p-5 sm:p-6">
          {loading ? (
            <div className="flex items-center justify-center py-10">
              <Loader2 className="h-5 w-5 animate-spin text-ink/40" />
            </div>
          ) : (
            <form onSubmit={handleSave}>
              <Field label="Site Name">
                <TextInput value={form.siteName} onChange={(e) => setForm({ ...form, siteName: e.target.value })} />
              </Field>
              <Field label="Support Email">
                <TextInput type="email" value={form.supportEmail} onChange={(e) => setForm({ ...form, supportEmail: e.target.value })} />
              </Field>
              <Field label="Support Phone">
                <TextInput value={form.supportPhone} onChange={(e) => setForm({ ...form, supportPhone: e.target.value })} />
              </Field>
              <Field label="Razorpay Key ID (public)">
                <TextInput value={form.razorpayKeyId} onChange={(e) => setForm({ ...form, razorpayKeyId: e.target.value })} placeholder="rzp_live_..." />
              </Field>
              <Field label="Announcement Banner (optional)">
                <TextArea value={form.announcementBanner} onChange={(e) => setForm({ ...form, announcementBanner: e.target.value })} placeholder="Shows at the top of the public site" />
              </Field>

              {saved && <p className="mb-4 rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700">Settings save ho gayi.</p>}

              <PrimaryButton type="submit" disabled={saving}>
                {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />} Save Settings
              </PrimaryButton>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
