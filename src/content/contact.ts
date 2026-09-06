import type { Contact } from "./types";

/**
 * Contact and recruiter-facing links.
 *
 * This module owns the link registry: every URL the portfolio can render is defined once
 * here, so the contact section, the hero actions, and the recruiter resource list cannot
 * drift apart or apply different rules.
 *
 * All channels are live as of 2026-09-06, from the developer's resume and their
 * 2026-09-06 decisions:
 *
 * - Email and LinkedIn are from the resume.
 * - GitHub is the account the repository remote uses — `Grim3ntrix`, developer-confirmed.
 * - The resume is a PDF hosted in the repo at `/resume/richard-samberi-resume.pdf` (moved to
 *   the developer on 2026-09-06). Note the standing consequence: the PDF as supplied
 *   carries the developer's phone number, which is therefore public and indexable through
 *   the hosted copy. That trade-off was accepted with the hosting decision.
 * - No phone channel, by decision rather than by omission: see `LinkId` in `types.ts`.
 *   The number printed on the resume PDF is the resume's own decision, not the site's.
 *
 * `preferredChannel` is a structural default, not a stated preference — confirm it with the
 * developer. It resolves to nothing while the channel it names is still a placeholder.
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
      href: "mailto:richardsamberi101@gmail.com",
    },
    {
      id: "github",
      label: "GitHub",
      kind: "profile",
      description: "Source code and commit history.",
      href: "https://github.com/Grim3ntrix",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      kind: "profile",
      description: "Professional background and history.",
      href: "https://linkedin.com/in/richard-samberi",
    },
    {
      id: "resume",
      label: "Resume",
      kind: "document",
      description: "One-page CV.",
      href: "/resume/richard-samberi-resume.pdf",
    },
  ],
};
