import Link from "next/link";
import { Mail, MapPin, Phone, Heart } from "lucide-react";
import { InstagramIcon, FacebookIcon, LinkedInIcon } from "./SocialIcons";
import { SITE } from "@/lib/site";

const columns = [
  {
    title: "Quick Links",
    links: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Services", href: "/services" },
      { label: "Success Stories", href: "/success-stories" },
      { label: "Blog", href: "/blog" },
      { label: "Resources", href: "/resources" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Free Workbook", href: "/resources" },
      { label: "Meditations", href: "/resources" },
      { label: "Guides", href: "/resources" },
      { label: "Podcast", href: "/resources" },
      { label: "Events", href: "/resources" },
    ],
  },
  {
    title: "Programs",
    links: [
      { label: "1:1 Soul Coaching", href: "/services" },
      { label: "Soul Transformation Program", href: "/services" },
      { label: "Group Coaching", href: "/services" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="grain bg-ink text-cream/80">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-10 px-6 py-16 sm:grid-cols-2 lg:grid-cols-5 lg:px-10">
        {/* Brand col */}
        <div className="col-span-2 lg:col-span-2">
          <span className="font-script text-3xl text-cream">Preeti</span>
          <p className="mt-1 text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-cream/50">
            Soulpreneur
          </p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/60">
            Helping women heal, transform, and create a soul-aligned life.
          </p>
          <div className="mt-6 flex gap-3">
            {[InstagramIcon, FacebookIcon, LinkedInIcon, Mail].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="social link"
                className="flex h-9 w-9 items-center justify-center border border-cream/20 text-cream/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:text-gold"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <h4 className="mb-4 text-sm font-semibold text-cream">{col.title}</h4>
            <ul className="space-y-2.5">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-sm text-cream/60 transition-colors duration-200 hover:text-gold"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Contact col */}
        <div>
          <h4 className="mb-4 text-sm font-semibold text-cream">Let&apos;s Connect</h4>
          <ul className="space-y-3 text-sm text-cream/60">
            <li className="flex items-center gap-2">
              <Mail size={14} className="text-gold" /> {SITE.email}
            </li>
            <li className="flex items-center gap-2">
              <Phone size={14} className="text-gold" /> {SITE.phone}
            </li>
            <li className="flex items-center gap-2">
              <MapPin size={14} className="text-gold" /> {SITE.location}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-xs text-cream/45 sm:flex-row lg:px-10">
          <p className="flex items-center gap-1.5">
            © 2025 Preeti Soulpreneur. All Rights Reserved.
            <Heart size={11} className="text-gold" />
          </p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-gold">Privacy Policy</Link>
            <Link href="#" className="hover:text-gold">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
