import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic, Unna, Assistant } from "next/font/google";
import "./globals.css";
import { Masthead } from "@/components/Masthead";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";

const ibmArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-ibm-arabic",
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});
const unna = Unna({
  variable: "--font-unna",
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  display: "swap",
});
const assistant = Assistant({
  variable: "--font-assistant",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "متراس",
    template: "%s | متراس",
  },
  description:
    "منصّة إعلامية مستقلّة تُعنى بالسياسة والمجتمع والثقافة والملفات المعمّقة في فلسطين والإقليم.",
  metadataBase: new URL("https://metras.co"),
  openGraph: { siteName: "متراس", locale: "ar_AR", type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${ibmArabic.variable} ${unna.variable} ${assistant.variable}`}
    >
      <body className="min-h-dvh flex flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:right-3 focus:top-3 focus:z-[200] focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          تخطَّ إلى المحتوى
        </a>
        <Masthead />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <Reveal />
      </body>
    </html>
  );
}
