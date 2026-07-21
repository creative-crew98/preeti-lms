"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  BookOpen,
  FolderTree,
  ClipboardList,
  Video,
  Award,
  BarChart3,
  Receipt,
  Mail,
  Tag,
  Bell,
  Newspaper,
  Quote,
  Settings,
  GraduationCap,
} from "lucide-react";

const NAV = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/users", label: "Users", icon: Users },
  { href: "/admin/courses", label: "Courses", icon: BookOpen },
  { href: "/admin/categories", label: "Categories", icon: FolderTree },
  { href: "/admin/enrollments", label: "Enrollments", icon: ClipboardList },
  { href: "/admin/live-classes", label: "Live Classes", icon: Video },
  { href: "/admin/certificates", label: "Certificates", icon: Award },
  { href: "/admin/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/admin/orders", label: "Orders & Payments", icon: Receipt },
  { href: "/admin/coupons", label: "Coupons", icon: Tag },
  { href: "/admin/blog", label: "Blog Management", icon: Newspaper },
  { href: "/admin/testimonials", label: "Testimonials", icon: Quote },
  { href: "/admin/email-campaigns", label: "Email Campaigns", icon: Mail },
  { href: "/admin/notifications", label: "Notifications", icon: Bell },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export default function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <aside className="flex h-full w-64 shrink-0 flex-col bg-ink text-cream">
      <div className="flex items-center gap-2.5 px-6 py-6">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold/90 text-ink">
          <GraduationCap className="h-4.5 w-4.5" strokeWidth={2} />
        </span>
        <div className="leading-tight">
          <p className="font-display text-[1.05rem] tracking-wide">Preeti</p>
          <p className="text-[0.68rem] uppercase tracking-[0.18em] text-cream/50">
            Admin Console
          </p>
        </div>
      </div>

      <div className="hr-flourish mx-6 opacity-30" />

      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <ul className="flex flex-col gap-0.5">
          {NAV.map(({ href, label, icon: Icon, exact }) => {
            const active = exact ? pathname === href : pathname.startsWith(href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  onClick={onNavigate}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-[0.88rem] transition-colors duration-200 ${
                    active
                      ? "bg-cream/10 text-gold font-medium"
                      : "text-cream/70 hover:bg-cream/5 hover:text-cream"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                  <span>{label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="px-6 py-5 text-[0.7rem] text-cream/40">
        Preeti Soulpreneur LMS
      </div>
    </aside>
  );
}
