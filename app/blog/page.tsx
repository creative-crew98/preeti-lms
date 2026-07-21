import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import Portrait from "@/components/Portrait";
import Eyebrow from "@/components/Eyebrow";

export const metadata: Metadata = {
  title: "Blog — Preeti Soulpreneur",
  description: "Reflections on healing, purpose, and building a soul-aligned life.",
};

const categories = ["All", "Healing", "Purpose", "Mindset", "Relationships"];

const posts = [
  { title: "Why Healing Isn't Linear (And That's Okay)", cat: "Healing", read: "6 min read", tone: "lilac" as const },
  { title: "5 Signs You're Ready for a Soul-Aligned Career", cat: "Purpose", read: "5 min read", tone: "gold" as const },
  { title: "The Difference Between Self-Care and Self-Avoidance", cat: "Mindset", read: "7 min read", tone: "blush" as const },
  { title: "Setting Boundaries Without Guilt", cat: "Relationships", read: "4 min read", tone: "lilac" as const },
  { title: "How to Recognise Burnout Before It Breaks You", cat: "Healing", read: "8 min read", tone: "gold" as const },
  { title: "Journaling Prompts for Deep Self-Discovery", cat: "Mindset", read: "3 min read", tone: "blush" as const },
];

export default function Blog() {
  return (
    <>
      <section className="grain px-6 pb-24 pt-16 text-center lg:px-10 lg:pt-20">
        <Reveal>
          <Eyebrow><span className="mx-auto">The Journal</span></Eyebrow>
          <h1 className="mx-auto mt-5 max-w-2xl font-display text-5xl font-medium leading-[1.1] text-ink">
            Reflections on{" "}
            <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-ink-2 to-gold">
              Healing &amp; Purpose
            </span>
          </h1>
        </Reveal>

        <Reveal delay={0.1} className="mt-8 flex flex-wrap justify-center gap-3">
          {categories.map((c) => (
            <span
              key={c}
              className={`cursor-pointer rounded-full border px-4 py-1.5 text-sm transition-colors duration-300 ${
                c === "All"
                  ? "border-ink bg-ink text-cream"
                  : "border-ink/15 text-ink-soft hover:border-gold/50 hover:text-ink"
              }`}
            >
              {c}
            </span>
          ))}
        </Reveal>
      </section>

      <section className="px-6 py-24 lg:px-10">
        <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p, i) => (
            <Reveal
              key={p.title}
              delay={(i % 3) * 0.08}
              className="group overflow-hidden rounded-[5px] border border-ink/10 bg-white transition-all duration-500 hover:-translate-y-1.5 hover:shadow-xl"
            >
              <Link href="/blog">
                <Portrait tone={p.tone} className="aspect-[16/10] w-full" />
                <div className="p-6">
                  <span className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-gold">
                    {p.cat} &middot; {p.read}
                  </span>
                  <h3 className="mt-3 font-display text-lg leading-snug text-ink transition-colors group-hover:text-ink-2">
                    {p.title}
                  </h3>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-ink">
                    Read more
                    <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
