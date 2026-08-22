import { Source_Sans_3 } from "next/font/google";

/**
 * Typeface.
 *
 * One webfont, used for everything: headings, interface, and body copy.
 *
 * `next/font` downloads it at build time and serves it from our own origin, so
 * there is no request to Google at runtime, no third-party cookie, and no layout
 * shift — it also generates a metric-matched fallback. No npm dependency is
 * added: `next/font` ships with Next.js.
 *
 * It is a variable font, so one file covers every weight the design uses instead
 * of one request per weight.
 *
 * Source Sans 3 is a humanist sans designed for user interfaces and long-form
 * reading. It carries a little more warmth than the geometric grotesques that
 * have become the house style of developer-tool marketing sites, which is the
 * point: the page should read as a person's site, not a product's.
 *
 * There is deliberately no second webfont. Monospace is now reserved for genuine
 * code and technical identifiers, and `--font-mono` in `globals.css` maps that to
 * the reader's own system monospace stack — correct where it is used, and zero
 * bytes where it is not.
 */
const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-source-sans",
});

/** Font variables for the root element's `className`. */
export const fontVariables = sourceSans.variable;
