/**
 * Public component API.
 *
 * The app layer imports from `@/components` only, mirroring how it consumes
 * `@/content`. Each component either removes markup that was repeated across
 * sections, or carries accessibility wiring that must not be re-derived per call
 * site — the design system itself lives in CSS tokens, not in components:
 *
 * - `Container`    page width and gutter
 * - `Section`      heading, anchor and `aria-labelledby` wiring
 * - `ActionLink`   calls to action, styled from the content layer's `emphasis`
 * - `TagList`      technology names
 * - `ProjectCard`  the one card in the system, for the page's primary evidence
 * - `SiteHeader`   sticky section navigation and resume access
 * - `SiteFooter`   identity, recruiter links, copyright
 *
 * Everything else — links, panels, headings, metadata — is a token or a utility
 * class, because wrapping those in components would add indirection without
 * removing duplication.
 */

export { ActionLink } from "./action-link";
export { Container } from "./container";
export { ProjectCard } from "./project-card";
export { Section } from "./section";
export { SiteFooter } from "./site-footer";
export { SiteHeader } from "./site-header";
export { TagList } from "./tag-list";
