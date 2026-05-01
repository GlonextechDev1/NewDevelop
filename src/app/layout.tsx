import "./globals.css";

import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";

import Providers from "@/providers";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["600", "700", "800"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#0a1416" },
  ],
};

export const metadata: Metadata = {
  title: {
    default: "P-P NEXUS",
    template: "%s | P-P NEXUS",
  },
  description:
    "A digital sanctuary designed for families. Securely manage, share, and track clinical records.",
  openGraph: {
    type: "website",
    siteName: "P-P NEXUS",
    title: "P-P NEXUS",
    description:
      "Securely manage, share, and track clinical records for your family.",
  },
};

/**
 * Root layout — structural wrapper for every page in the app.
 *
 * Responsibilities:
 *   - Global font injection (Inter via next/font)
 *   - Composable provider stack (theme, auth, data fetching)
 *   - Metadata & viewport defaults
 *   - Responsive container via Tailwind
 *
 * Future pages (e.g. /dashboard) can define their own nested layout.tsx
 * with sidebar/topbar slots while inheriting this root shell.
 */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen font-sans antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
