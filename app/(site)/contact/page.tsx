import type { Metadata } from "next";
import { Mail, Phone, MapPin } from "lucide-react";
import Reveal from "@/components/Reveal";
import Aura from "@/components/Aura";
import Eyebrow from "@/components/Eyebrow";
import ContactForm from "@/components/ContactForm";
import { InstagramIcon, FacebookIcon, LinkedInIcon } from "@/components/SocialIcons";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact — Preeti Soulpreneur",
  description: "Book your free clarity call or reach out with a question.",
};

const info = [
  { icon: Mail, label: "Email", value: SITE.email },
  { icon: Phone, label: "Phone", value: SITE.phone },
  { icon: MapPin, label: "Location", value: SITE.location },
];

export default function Contact() {
  return (
    <>
      <section className="grain relative overflow-hidden px-6 pb-24 pt-16 lg:px-10 lg:pt-20">
        <Aura className="left-[-10%] top-[-10%] h-[380px] w-[380px] bg-lilac/35" />
        <Reveal className="mx-auto max-w-xl text-center">
          <Eyebrow><span className="mx-auto">Get In Touch</span></Eyebrow>
          <h1 className="mt-5 font-display text-5xl font-medium leading-[1.1] text-ink">
            Let&apos;s Start Your{" "}
            <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-ink-2 to-gold">
              Transformation
            </span>
          </h1>
          <p className="mt-5 text-ink-soft">
            Fill out the form below or book a free clarity call — I&apos;ll
            get back to you within 24 hours.
          </p>
        </Reveal>
      </section>

      <section className="px-6 py-24 lg:px-10">
        <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal className="rounded-[5px] border border-ink/10 bg-white p-8 sm:p-10">
            <ContactForm />
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col gap-6">
            <div className="rounded-[5px] bg-ink p-8 text-cream">
              <h3 className="font-display text-xl">Contact Details</h3>
              <ul className="mt-6 space-y-5">
                {info.map((it) => (
                  <li key={it.label} className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-cream/10 text-gold">
                      <it.icon size={16} />
                    </span>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-cream/50">{it.label}</p>
                      <p className="text-sm text-cream/90">{it.value}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex gap-3">
                {[InstagramIcon, FacebookIcon, LinkedInIcon].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    aria-label="social link"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/20 text-cream/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:text-gold"
                  >
                    <Icon size={15} />
                  </a>
                ))}
              </div>
            </div>

            <div className="rounded-[5px] border border-gold-soft bg-blush/30 p-8">
              <h3 className="font-display text-lg text-ink">Prefer to talk first?</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                Book a free 20-minute clarity call — no pressure, just a real conversation about where you are.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
