import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  icon?: boolean;
  onClick?: () => void;
};

export default function Button({
  href,
  children,
  variant = "primary",
  className = "",
  icon = true,
  onClick,
}: Props) {
  const base =
    "group relative inline-flex items-center justify-center gap-2 overflow-hidden px-7 py-3.5 text-[0.95rem] font-medium tracking-wide transition-all duration-300 ease-out";

  const styles = {
    primary:
      "bg-ink text-cream shadow-[0_8px_24px_-8px_rgba(43,27,74,0.55)] hover:shadow-[0_12px_32px_-8px_rgba(43,27,74,0.65)] hover:-translate-y-0.5",
    secondary:
      "border border-ink/20 text-ink bg-transparent hover:border-ink/40 hover:-translate-y-0.5",
    ghost:
      "text-ink hover:text-gold",
  };

  return (
    <Link href={href} onClick={onClick} className={`${base} ${styles[variant]} ${className}`}>
      {variant === "primary" && (
        <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />
      )}
      <span className="relative">{children}</span>
      {icon && (
        <svg
          className="relative h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
          viewBox="0 0 16 16"
          fill="none"
        >
          <path
            d="M1 8h13M9 3l5 5-5 5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </Link>
  );
}
