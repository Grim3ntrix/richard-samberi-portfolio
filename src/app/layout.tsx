import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Richard Samberi — Developer Portfolio",
  description:
    "Personal portfolio of Richard Samberi, Associate Software Engineer and Web Developer.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="min-h-dvh antialiased">{children}</body>
    </html>
  );
}
