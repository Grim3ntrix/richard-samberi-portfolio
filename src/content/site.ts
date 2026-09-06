import type { SiteMeta } from "./types";

/**
 * Site-level metadata.
 *
 * `url` stays null until a portfolio domain is chosen, so no canonical or Open Graph
 * URL is emitted pointing at a domain that does not exist.
 */
export const site: SiteMeta = {
  title: "Richard Samberi - Developer Portfolio",
  description:
    "Personal portfolio of Richard Samberi, Associate Software Engineer and Web Developer.",
  url: null,
  locale: "en",
};
