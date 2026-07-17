import type { Metadata } from "next";
import { CheckCircle2, HelpCircle } from "lucide-react";
import Reveal from "@/components/Reveal";
import Aura from "@/components/Aura";
import Button from "@/components/Button";
import Eyebrow from "@/components/Eyebrow";

export const metadata: Metadata = {
  title: "Services & Programs — Preeti Soulpreneur",
  description: "1:1 Soul Coaching, the Soul Transformation Program, and Group Coaching for women.",
};

const programs = [
  {
    title: "1:1 Soul Coaching",
    price: "Starting at ₹15,000",
    desc: "Deeply personalized coaching, fully tailored to your story, your pace, and your goals.",
    points: ["Weekly 1:1 sessions", "Deep healing & inner work", "Personalized action plan", "WhatsApp support between sessions"],
    tone: "border-lilac/50 bg-lilac-soft/40",
    featured: false,
  },
  {
    title: "Soul Transformation Program",
    price: "₹45,000 · 8 Weeks",
    desc: "My signature journey — structured, immersive, and built for women ready for real change.",
    points: ["8 weeks, 1:1 + group calls", "Inner healing curriculum", "Mindset & identity work", "Soul-aligned life design", "Private community access"],
    tone: "bg-ink text-cream",
    featured: true,
  },
  {
    title: "Group Coaching",
    price: "₹8,000 / month",
    desc: "Heal and grow alongside a small circle of women on the same path as you.",
    points: ["Bi-weekly live group calls", "Peer accountability circle", "Guided healing exercises", "Recordings + resource library"],
    tone: "border-blush bg-blush/30",
    featured: false,
  },
];

const faqs = [
  { q: "How do I know which program is right for me?", a: "Book a free clarity call — we'll talk through where you are and I'll recommend the best fit, no pressure." },
  { q: "Are sessions online or in person?", a: "All sessions are online via video call, so you can join from anywhere in the world." },
  { q: "What if I need to pause or reschedule?", a: "Life happens. Every program includes flexibility to reschedule sessions with 24 hours notice." },
  { q: "Do you offer payment plans?", a: "Yes — the Soul Transformation Program can be split into 2 or 3 installments." },
];

export default function Services() {
  return (
    <>
      <section className="grain relative overflow-hidden px-6 pb-24 pt-16 text-center lg:px-10 lg:pt-20">
        <Aura className="left-1/2 top-[-15%] h-[380px] w-[480px] -translate-x-1/2 bg-lilac/30" />
        <Reveal>
          <Eyebrow><span className="mx-auto">Programs &amp; Services</span></Eyebrow>
          <h1 className="mx-auto mt-5 max-w-2xl font-display text-5xl font-medium leading-[1.1] text-ink">
            Ways I Can{" "}
            <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-ink-2 to-gold">
              Support You
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-ink-soft">
            Whether you want deep 1:1 guidance, a structured transformation
            journey, or the support of a community — there&apos;s a path here for you.
          </p>
        </Reveal>
      </section>

      <section className="px-6 py-24 lg:px-10">
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-3">
          {programs.map((p, i) => (
            <Reveal
              key={p.title}
              delay={i * 0.1}
              className={`relative flex flex-col rounded-[5px] border p-8 transition-all duration-500 hover:-translate-y-1.5 ${p.featured ? "border-transparent shadow-[0_20px_50px_-15px_rgba(43,27,74,0.5)] lg:scale-105" : "hover:shadow-xl"} ${p.tone}`}
            >
              {p.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gold px-4 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-ink">
                  Most Popular
                </span>
              )}
              <h3 className={`font-display text-2xl ${p.featured ? "text-cream" : "text-ink"}`}>{p.title}</h3>
              <p className={`mt-1 text-sm font-semibold ${p.featured ? "text-gold" : "text-gold"}`}>{p.price}</p>
              <p className={`mt-4 text-sm leading-relaxed ${p.featured ? "text-cream/70" : "text-ink-soft"}`}>{p.desc}</p>
              <ul className="mt-6 flex-1 space-y-2.5">
                {p.points.map((pt) => (
                  <li key={pt} className={`flex items-start gap-2 text-sm ${p.featured ? "text-cream/85" : "text-ink-soft"}`}>
                    <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-gold" />
                    {pt}
                  </li>
                ))}
              </ul>
              <Button href="/contact" variant={p.featured ? "primary" : "secondary"} className={`mt-8 justify-center ${p.featured ? "!bg-gold !text-ink" : ""}`}>
                Enroll Now
              </Button>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-cream-2 px-6 py-24 lg:px-10">
        <Reveal className="mx-auto max-w-xl text-center">
          <Eyebrow><span className="mx-auto">Questions</span></Eyebrow>
          <h2 className="mt-4 font-display text-4xl font-medium text-ink">Frequently Asked</h2>
        </Reveal>
        <div className="mx-auto mt-12 max-w-2xl space-y-4">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={i * 0.06} className="rounded-[5px] border border-ink/10 bg-white p-6">
              <div className="flex items-start gap-3">
                <HelpCircle size={18} className="mt-0.5 shrink-0 text-gold" />
                <div>
                  <h3 className="font-display text-base text-ink">{f.q}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{f.a}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="grain px-6 py-24 text-center lg:px-10">
        <Reveal>
          <h2 className="font-display text-4xl font-medium text-ink sm:text-5xl">Still Not Sure?</h2>
          <p className="mx-auto mt-4 max-w-md text-ink-soft">
            Book a free clarity call and let&apos;s figure out the right path together.
          </p>
          <div className="mt-8 flex justify-center">
            <Button href="/contact">Book Your Free Clarity Call</Button>
          </div>
        </Reveal>
      </section>
    </>
  );
}
