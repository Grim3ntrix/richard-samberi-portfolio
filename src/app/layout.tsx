import type { Metadata } from "next";

import { SiteFooter, SiteHeader } from "@/components";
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
 * Owns what every route needs and none should re-implement: the skip link, the `<main>`
 * landmark it targets, and the header and footer that frame them. `tabIndex={-1}` lets the
 * skip link move keyboard focus into the content, not merely scroll to it.
 *
 * The header sits before `<main>` so the skip link genuinely skips it, and the landmark order
 * — banner, main, contentinfo — is the one a screen reader user expects.
 */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={site.locale} className={fontVariables}>
      <body className="flex min-h-dvh flex-col">
        <a className="skip-link" href="#content">
          Skip to content
        </a>
        <SiteHeader />
        <main id="content" tabIndex={-1} className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
