import { AlertTriangle } from "lucide-react";

export default function FirebaseSetupNotice() {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-amber-900">
      <AlertTriangle className="mt-0.5 h-4.5 w-4.5 shrink-0" />
      <div className="text-sm leading-relaxed">
        <p className="font-medium">Firebase abhi connect nahi hai.</p>
        <p className="mt-0.5 text-amber-800">
          <code className="rounded bg-amber-100 px-1.5 py-0.5">.env.local</code> file me
          apni Firebase project keys daalein (<code className="rounded bg-amber-100 px-1.5 py-0.5">.env.local.example</code>{" "}
          dekhein), phir server restart karein. Tab tak login aur data kaam nahi karega.
        </p>
      </div>
    </div>
  );
}
