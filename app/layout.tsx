import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Preeti Soulpreneur — Heal. Transform. Become Your Highest Self.",
  description:
    "1:1 soul coaching, transformation programs, and group coaching for women ready to heal from within and build a purpose-aligned life.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,400;1,9..144,500&family=Manrope:wght@400;500;600;700&family=Petit+Formal+Script&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-cream text-ink font-body antialiased">
        {children}
      </body>
    </html>
  );
}
