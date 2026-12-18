import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Funnel_Display, Funnel_Sans, JetBrains_Mono } from "next/font/google";
import { APP, GITHUB } from "@/lib/content";
import "./globals.css";

const display = Funnel_Display({ subsets: ["latin"], variable: "--font-display" });
const sans = Funnel_Sans({ subsets: ["latin"], variable: "--font-sans" });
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

export const viewport: Viewport = { themeColor: "#0a0a0c", colorScheme: "dark" };

function Mark() {
  return (
    <svg viewBox="0 0 32 16" width="32" height="16" aria-hidden="true" className="mark">
      <path d="M8 1h8v14H8a7 7 0 0 1 0-14z" fill="#2f57ff" />
      <path d="M16 1h8a7 7 0 0 1 0 14h-8z" fill="#ffc42e" />
    </svg>
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${jetbrains.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <header className="top">
          <div className="wrap top-in">
            <Link href="/" className="brand">
              <Mark />
              <span>Capsoryn</span>
            </Link>
            <nav aria-label="Site">
              <Link href="/docs/">Docs</Link>
              <Link href="/spec/">Spec</Link>
              <a href={`${GITHUB}/capsoryn`}>GitHub</a>
              <a className="top-cta" href={APP}>Open app</a>
            </nav>
          </div>
        </header>
        <main id="main">{children}</main>
        <footer className="foot">
          <div className="wrap foot-in">
            <p>
              Capsoryn is open source under the Apache 2.0 license. The capsule format is an open spec that any runtime
              can implement.
            </p>
            <nav aria-label="Footer">
              <a href={APP}>App</a>
              <Link href="/docs/quickstart/">Quickstart</Link>
              <Link href="/docs/">Docs</Link>
              <Link href="/spec/">Capsule spec</Link>
              <Link href="/docs/security/">Security</Link>
              <a href={`${GITHUB}`}>GitHub</a>
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
