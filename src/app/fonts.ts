import { Inter, JetBrains_Mono, Newsreader } from "next/font/google";

/**
 * Typefaces.
 *
 * `next/font` downloads these at build time and serves them from our own origin,
 * so there is no request to Google at runtime, no third-party cookie, and no
 * layout shift — it also generates a metric-matched fallback for each family.
 * No npm dependency is added: `next/font` ships with Next.js.
 *
 * All three are variable fonts, so one file per family covers every weight the
 * design uses instead of one request per weight.
 *
 * The exported CSS variables are consumed by `--font-sans` / `--font-serif` /
 * `--font-mono` in `globals.css`, which is the only place they are referenced.
 */

/** Interface and body copy. Chosen for its legibility at 13–16px. */
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

/** Display headings — the editorial voice of the page. */
const newsreader = Newsreader({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-newsreader",
});

/** Technical metadata: stacks, dates, versions. */
const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains-mono",
});

/** Every font variable, for the root element's `className`. */
export const fontVariables = [inter.variable, newsreader.variable, jetBrainsMono.variable].join(
  " ",
);
