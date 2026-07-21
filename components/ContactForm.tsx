"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 border border-ink/10 bg-white p-14 text-center">
        <CheckCircle2 size={30} className="text-gold" />
        <h3 className="font-display text-xl text-ink">Message sent!</h3>
        <p className="max-w-xs text-sm text-ink-soft">
          Thank you for reaching out — I&apos;ll get back to you within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form
      className="grid gap-5 sm:grid-cols-2"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <label className="flex flex-col gap-2 text-sm text-ink-soft">
        Name
        <input
          required
          type="text"
          placeholder="Your full name"
          className="border border-ink/15 bg-cream/40 px-4 py-3 text-ink outline-none transition-colors focus:border-gold"
        />
      </label>
      <label className="flex flex-col gap-2 text-sm text-ink-soft">
        Email
        <input
          required
          type="email"
          placeholder="you@example.com"
          className="border border-ink/15 bg-cream/40 px-4 py-3 text-ink outline-none transition-colors focus:border-gold"
        />
      </label>
      <label className="flex flex-col gap-2 text-sm text-ink-soft sm:col-span-2">
        I&apos;m interested in
        <select className="border border-ink/15 bg-cream/40 px-4 py-3 text-ink outline-none transition-colors focus:border-gold">
          <option>1:1 Soul Coaching</option>
          <option>Soul Transformation Program</option>
          <option>Group Coaching</option>
          <option>Not sure yet</option>
        </select>
      </label>
      <label className="flex flex-col gap-2 text-sm text-ink-soft sm:col-span-2">
        Message
        <textarea
          rows={5}
          placeholder="Tell me a little about where you are right now..."
          className="resize-none border border-ink/15 bg-cream/40 px-4 py-3 text-ink outline-none transition-colors focus:border-gold"
        />
      </label>
      <button
        type="submit"
        className="group relative mt-1 inline-flex items-center justify-center gap-2 overflow-hidden bg-ink px-7 py-3.5 text-sm font-medium text-cream shadow-[0_8px_24px_-8px_rgba(43,27,74,0.55)] transition-all duration-300 hover:-translate-y-0.5 sm:col-span-2 sm:w-fit"
      >
        <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />
        <span className="relative">Send Message</span>
      </button>
    </form>
  );
}
