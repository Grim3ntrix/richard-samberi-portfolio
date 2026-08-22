import type { Metadata } from "next";

import { getSiteUrl, site } from "@/content";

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

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={site.locale}>
      <body className="min-h-dvh antialiased">{children}</body>
    </html>
  );
}
