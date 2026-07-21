import type { Metadata } from "next";
import { Star, Play } from "lucide-react";
import Reveal from "@/components/Reveal";
import Aura from "@/components/Aura";
import Portrait from "@/components/Portrait";
import Button from "@/components/Button";
import Eyebrow from "@/components/Eyebrow";
import CountUp from "@/components/CountUp";

export const metadata: Metadata = {
  title: "Success Stories — Preeti Soulpreneur",
  description: "Real transformations from women who worked with Preeti.",
};

const stories = [
  { name: "Neha", program: "Soul Transformation Program", quote: "I healed my past and found self-love. I finally like the person I see in the mirror.", tone: "lilac" as const },
  { name: "Shruti", program: "1:1 Soul Coaching", quote: "I gained clarity and changed my career after years of feeling stuck.", tone: "blush" as const },
  { name: "Aarti", program: "Group Coaching", quote: "I feel confident, calm, and in control of my life for the first time.", tone: "gold" as const },
  { name: "Priya", program: "Soul Transformation Program", quote: "I built a life of purpose and fulfillment — this program changed everything.", tone: "lilac" as const },
  { name: "Kavya", program: "1:1 Soul Coaching", quote: "Preeti held space for me in a way no one ever had. I feel truly seen.", tone: "blush" as const },
  { name: "Ritu", program: "Group Coaching", quote: "The community alone was worth it. I found my people and my voice.", tone: "gold" as const },
];

const stats = [
  { value: 500, suffix: "+", label: "Women Transformed" },
  { value: 96, suffix: "%", label: "Would Recommend" },
  { value: 15, suffix: "+", label: "Countries Reached" },
  { value: 5, suffix: ".0", label: "Average Rating" },
];

export default function SuccessStories() {
  return (
    <>
      <section className="grain relative overflow-hidden px-6 pb-24 pt-16 text-center lg:px-10 lg:pt-20">
        <Aura className="right-[-10%] top-[-10%] h-[380px] w-[380px] bg-gold/25" />
        <Reveal>
          <Eyebrow><span className="mx-auto">Real Women, Real Change</span></Eyebrow>
          <h1 className="mx-auto mt-5 max-w-2xl font-display text-5xl font-medium leading-[1.1] text-ink">
            Real People.{" "}
            <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-ink-2 to-gold">
              Real Transformations.
            </span>
          </h1>
        </Reveal>
      </section>

      <section className="bg-ink py-12">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-8 px-6 sm:grid-cols-4 lg:px-10">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="text-center">
              <p className="font-display text-3xl font-semibold text-gold sm:text-4xl">
                <CountUp to={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-1.5 text-xs uppercase tracking-[0.15em] text-cream/60">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="px-6 py-24 lg:px-10">
        <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {stories.map((s, i) => (
            <Reveal
              key={s.name}
              delay={(i % 3) * 0.1}
              className="group overflow-hidden rounded-[5px] border border-ink/10 bg-white transition-all duration-500 hover:-translate-y-1.5 hover:shadow-xl"
            >
              <div className="relative">
                <Portrait tone={s.tone} className="aspect-video w-full" />
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/85 text-ink shadow-md transition-transform duration-300 group-hover:scale-110">
                    <Play size={16} fill="currentColor" />
                  </span>
                </span>
              </div>
              <div className="p-6">
                <div className="flex gap-0.5 text-gold">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} size={12} fill="currentColor" strokeWidth={0} />
                  ))}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">&ldquo;{s.quote}&rdquo;</p>
                <p className="mt-4 text-sm font-semibold text-ink">— {s.name}</p>
                <p className="text-xs text-ink-soft/70">{s.program}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="grain px-6 py-24 text-center lg:px-10">
        <Reveal>
          <h2 className="font-display text-4xl font-medium text-ink sm:text-5xl">Your Story Could Be Next</h2>
          <div className="mt-8 flex justify-center">
            <Button href="/contact">Book Your Free Clarity Call</Button>
          </div>
        </Reveal>
      </section>
    </>
  );
}
