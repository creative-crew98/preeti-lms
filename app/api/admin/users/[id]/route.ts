import { NextRequest, NextResponse } from "next/server";
import { adminAuth, adminDb } from "@/lib/firebase-admin";

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await adminAuth().deleteUser(id).catch(() => null); // ignore if auth user already gone
    await adminDb().collection("users").doc(id).delete();
    return NextResponse.json({ ok: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Delete nahi ho paya";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
