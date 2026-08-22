/**
 * Public component API.
 *
 * The app layer imports from `@/components` only, mirroring how it consumes
 * `@/content`. Four primitives, each with several real call sites — the design
 * system lives in CSS tokens, so a component only exists where markup or
 * accessibility wiring would otherwise be repeated:
 *
 * - `Container`  page width and gutter
 * - `Section`    heading, anchor and `aria-labelledby` wiring
 * - `ActionLink` calls to action, styled from the content layer's `emphasis`
 * - `TagList`    technology names
 *
 * Everything else — links, panels, headings, metadata — is a token or a utility
 * class, because wrapping those in components would add indirection without
 * removing duplication.
 */

export { ActionLink } from "./action-link";
export { Container, type ContainerWidth } from "./container";
export { Section } from "./section";
export { TagList } from "./tag-list";
