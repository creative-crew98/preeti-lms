import type { Metadata } from "next";
import "./globals.css";
<<<<<<< HEAD
=======
import Header from "@/components/Header";
import Footer from "@/components/Footer";
>>>>>>> 22918897f8ce1373fca549a2a4ac670948499a6b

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
<<<<<<< HEAD
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,400;1,9..144,500&family=Manrope:wght@400;500;600;700&family=Petit+Formal+Script&family=JetBrains+Mono:wght@400;500;600&display=swap"
=======
        {/* Loaded as a stylesheet (not next/font) so the build never depends on
           reaching Google Fonts; the browser fetches it at runtime with a
           safe system-font fallback already set in globals.css. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,400;1,9..144,500&family=Manrope:wght@400;500;600;700&family=Petit+Formal+Script&display=swap"
>>>>>>> 22918897f8ce1373fca549a2a4ac670948499a6b
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-cream text-ink font-body antialiased">
<<<<<<< HEAD
        {children}
=======
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
>>>>>>> 22918897f8ce1373fca549a2a4ac670948499a6b
      </body>
    </html>
  );
}
