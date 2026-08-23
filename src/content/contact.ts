import type { Contact } from "./types";

/**
 * Contact and recruiter-facing links.
 *
 * This module owns the link registry: every URL the portfolio can render is defined once
 * here, so the contact section, the hero actions, and the recruiter resource list cannot
 * drift apart or apply different rules.
 *
 * The hrefs below are **placeholders**, flagged with `placeholder: true`. They use the
 * reserved `.invalid` TLD (RFC 2606), so they can never resolve to a real site or reach a
 * real person's inbox. They render in `npm run dev` so the contact section can be built and
 * designed, and `getVisibleLinks()` drops them from production builds.
 *
 * To go live: replace the href with the real value and delete the `placeholder` flag.
 *
 * `preferredChannel` is a structural default, not a stated preference — confirm it with the
 * developer. It resolves to nothing while the channel it names is still a placeholder.
 *
 * No phone channel, by decision rather than by omission: see `LinkId` in `types.ts`.
 */
export const contact: Contact = {
  blurb: [
    "I'm reachable by email, and my code and professional profile are linked below.",
  ],
  preferredChannel: "email",
  channels: [
    {
      id: "email",
      label: "Email",
      kind: "contact",
      description: "Direct enquiries.",
      href: "mailto:placeholder@example.invalid",
      placeholder: true,
    },
    {
      id: "github",
      label: "GitHub",
      kind: "profile",
      description: "Source code and commit history.",
      href: "https://example.invalid/PLACEHOLDER-github-profile",
      placeholder: true,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      kind: "profile",
      description: "Professional background and history.",
      href: "https://example.invalid/PLACEHOLDER-linkedin-profile",
      placeholder: true,
    },
    {
      id: "resume",
      label: "Resume",
      kind: "document",
      description: "One-page CV.",
      href: "https://example.invalid/PLACEHOLDER-resume.pdf",
      placeholder: true,
    },
  ],
};
