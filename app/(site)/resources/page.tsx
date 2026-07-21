import type { Metadata } from "next";
import { BookOpen, Headphones, FileText, Calendar, Sparkles } from "lucide-react";
import Reveal from "@/components/Reveal";
import Aura from "@/components/Aura";
import Portrait from "@/components/Portrait";
import Eyebrow from "@/components/Eyebrow";
import NewsletterForm from "@/components/NewsletterForm";

export const metadata: Metadata = {
  title: "Free Resources — Preeti Soulpreneur",
  description: "Workbooks, meditations, guides, podcast episodes and events for your healing journey.",
};

const resources = [
  { icon: FileText, title: "Soul Clarity Workbook", desc: "A guided workbook to help you gain clarity and take your first step toward transformation.", tag: "Free Download", tone: "gold" as const },
  { icon: Headphones, title: "Guided Meditations", desc: "A short library of meditations for grounding, self-love, and letting go.", tag: "Audio Series", tone: "lilac" as const },
  { icon: BookOpen, title: "Healing Guides", desc: "Practical guides on boundaries, self-worth, and rebuilding after burnout.", tag: "Reading", tone: "blush" as const },
  { icon: Sparkles, title: "The Soulpreneur Podcast", desc: "Weekly conversations on healing, purpose, and building an aligned life.", tag: "Podcast", tone: "gold" as const },
  { icon: Calendar, title: "Live Events & Workshops", desc: "Seasonal live workshops and community healing circles.", tag: "Events", tone: "lilac" as const },
];

export default function Resources() {
  return (
    <>
      <section className="grain relative overflow-hidden px-6 pb-24 pt-16 text-center lg:px-10 lg:pt-20">
        <Aura className="left-1/2 top-[-15%] h-[380px] w-[480px] -translate-x-1/2 bg-lilac/30" />
        <Reveal>
          <Eyebrow><span className="mx-auto">Free Resources</span></Eyebrow>
          <h1 className="mx-auto mt-5 max-w-2xl font-display text-5xl font-medium leading-[1.1] text-ink">
            Tools for Your{" "}
            <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-ink-2 to-gold">
              Healing Journey
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-ink-soft">
            A growing library of workbooks, meditations, and guides — free,
            because healing shouldn&apos;t be behind a paywall.
          </p>
        </Reveal>
      </section>

      <section className="px-6 py-24 lg:px-10">
        <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {resources.map((r, i) => (
            <Reveal
              key={r.title}
              delay={(i % 3) * 0.08}
              className="group flex flex-col rounded-[5px] border border-ink/10 bg-white p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-gold/40 hover:shadow-xl"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-lilac-soft text-ink transition-transform duration-300 group-hover:scale-110">
                <r.icon size={20} />
              </span>
              <span className="mt-5 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-gold">{r.tag}</span>
              <h3 className="mt-2 font-display text-lg text-ink">{r.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{r.desc}</p>
              <span className="mt-5 text-sm font-medium text-ink underline decoration-gold-soft decoration-2 underline-offset-4 transition-colors group-hover:text-gold">
                Access now
              </span>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Lead magnet */}
      <section className="bg-lilac-soft px-6 py-24 lg:px-10">
        <Reveal className="mx-auto flex max-w-4xl flex-col items-center gap-8 rounded-[5px] bg-white/60 p-10 backdrop-blur-sm sm:flex-row">
          <Portrait tone="gold" className="h-32 w-32 shrink-0 rounded-[5px]" />
          <div className="flex-1 text-center sm:text-left">
            <h3 className="font-display text-2xl text-ink">Get the Soul Clarity Workbook, free</h3>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-soft">
              Drop your email and it lands straight in your inbox.
            </p>
          </div>
          <NewsletterForm cta="Send It To Me" className="max-w-sm" />
        </Reveal>
      </section>
    </>
  );
}
