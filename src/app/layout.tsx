import type { Metadata } from "next";

import { getSiteUrl, site } from "@/content";

import { fontVariables } from "./fonts";
import "./globals.css";

/**
 * Metadata is derived from the content layer. `metadataBase` stays undefined while no
 * portfolio domain is chosen, so no canonical URL points at a host that does not exist.
 */
export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: site.title,
  description: site.description,
};

/**
 * Application shell.
 *
 * Owns the two things every route needs and none should re-implement: the skip
 * link and the `<main>` landmark it targets. `tabIndex={-1}` lets the skip link
 * move keyboard focus into the content, not merely scroll to it.
 */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={site.locale} className={fontVariables}>
      <body className="min-h-dvh">
        <a className="skip-link" href="#content">
          Skip to content
        </a>
        <main id="content" tabIndex={-1}>
          {children}
        </main>
      </body>
    </html>
  );
}
