import type { Metadata, Viewport } from "next";
import { Instrument_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const sans = Instrument_Sans({ subsets: ["latin"], variable: "--font-sans" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

const description =
  "An open-source runtime for portable AI agents. Checkpoint every step, survive a crash, move to another machine, switch models mid-task, and prove the record on-chain.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? "https://capsoryn.xyz"),
  title: { default: "Capsoryn: intelligence without a fixed runtime", template: "%s | Capsoryn" },
  description,
  openGraph: { title: "Capsoryn: intelligence without a fixed runtime", description, type: "website", url: "/" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0b0a09", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // pages under /zh/ get lang="zh-CN" from scripts/lang.mjs after the build
  return (
    <html lang="en" className={`${sans.variable} ${jetbrains.variable}`} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
