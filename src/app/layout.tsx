import type { Metadata } from "next";
import { playfair, dmSans, jetbrainsMono } from "@/lib/fonts";
import SmoothScroll from "@/components/layout/SmoothScroll";
import "./globals.css";

const DESCRIPTION =
  "Backend engineer with production experience at Airbnb and Hilton. Building distributed systems that scale to millions. STEM OPT — available May 2026.";

export const metadata: Metadata = {
  title: "Wasif Karim — Backend Engineer",
  description: DESCRIPTION,
  openGraph: {
    title: "Wasif Karim — Backend Engineer",
    description: DESCRIPTION,
    type: "website",
    siteName: "Wasif Karim",
  },
  twitter: {
    card: "summary_large_image",
    title: "Wasif Karim — Backend Engineer",
    description: DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${dmSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <a href="#main-content" className="skip-link">Skip to content</a>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
