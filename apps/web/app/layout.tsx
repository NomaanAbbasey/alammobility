import type { Metadata } from "next";
import type { ReactNode } from "react";
import { GeistSans } from "geist/font/sans";
import { brandLogoSrc, name } from "./site-content";
import "./globals.css";

export const metadata: Metadata = {
  title: name,
  icons: { icon: brandLogoSrc },
  description: "Non-emergency wheelchair, stretcher, and bariatric transportation in London and Southwestern Ontario.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en" className={GeistSans.variable}>
    <body><a className="skip-link" href="#main">Skip to content</a>{children}</body>
  </html>;
}
