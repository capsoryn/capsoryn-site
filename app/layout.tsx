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
    <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" className="mark">
          <path d="M12.00 0.50 17.43 3.63 7.47 9.38 2.04 6.25z" fill="#6f8cff" />
          <path d="M2.04 17.75 12.00 23.50 12.00 17.23 7.47 14.62 7.47 9.38 2.04 6.25z" fill="#2f57ff" />
          <path d="M12.00 23.50 21.96 17.75 21.96 11.48 12.00 17.23z" fill="#1b38b8" />
          <path d="M17.98 3.95 21.96 6.25 12.00 12.00 8.02 9.70z" fill="#ffd978" />
          <path d="M8.02 14.30 12.00 16.60 12.00 12.00 8.02 9.70z" fill="#ffc42e" />
          <path d="M12.00 16.60 21.96 10.85 21.96 6.25 12.00 12.00z" fill="#d99a12" />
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
