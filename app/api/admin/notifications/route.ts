import { NextRequest, NextResponse } from "next/server";
import { adminDb, getAdminApp } from "@/lib/firebase-admin";
import { getMessaging } from "firebase-admin/messaging";
import { FieldValue } from "firebase-admin/firestore";

export async function POST(req: NextRequest) {
  try {
    const { title, body } = await req.json();
    if (!title || !body) {
      return NextResponse.json({ error: "Title aur body required hain" }, { status: 400 });
    }

    // Reads FCM tokens stored under users/{uid}.fcmToken, set client-side when
    // a student grants notification permission.
    const snap = await adminDb().collection("users").where("fcmToken", "!=", null).get();
    const tokens = snap.docs.map((d) => d.data().fcmToken).filter(Boolean);

    if (tokens.length > 0) {
      await getMessaging(getAdminApp()).sendEachForMulticast({
        tokens,
        notification: { title, body },
      });
    }

    await adminDb().collection("notifications").add({
      title,
      body,
      recipientCount: tokens.length,
      sentAt: FieldValue.serverTimestamp(),
    });

    return NextResponse.json({ ok: true, sent: tokens.length });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Notification bhejna fail ho gaya";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
