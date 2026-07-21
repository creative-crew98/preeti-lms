"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

export default function NewsletterForm({
  cta = "Download Now",
  className = "",
}: {
  cta?: string;
  className?: string;
}) {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className={`flex items-center gap-2 bg-ink/5 px-5 py-3 text-sm text-ink ${className}`}>
        <CheckCircle2 size={16} className="text-gold" />
        Check your inbox — it&apos;s on its way!
      </div>
    );
  }

  return (
    <form
      className={`flex w-full flex-col gap-3 sm:flex-row ${className}`}
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <input
        type="email"
        required
        placeholder="Your Email Address"
        className="w-full border border-ink/15 bg-white px-5 py-3 text-sm text-ink outline-none transition-colors focus:border-gold"
      />
      <button
        type="submit"
        className="whitespace-nowrap bg-ink px-6 py-3 text-sm font-medium text-cream transition-transform duration-300 hover:-translate-y-0.5"
      >
        {cta}
      </button>
    </form>
  );
}
