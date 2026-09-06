import Link from "next/link";

import { getLink, isSectionAvailable, profile, type SectionId } from "@/content";

import { Container } from "./container";

/**
 * The sections offered in the navigation, in the order a recruiter is most likely to want
 * them — what was built first, then who built it, then the evidence behind both.
 *
 * A curated subset rather than every available section: the content layer can render ten,
 * and listing ten would make the bar a table of contents. Each entry is still checked
 * against `isSectionAvailable`, so a link can never point at a section that was not
 * rendered.
 */
const NAV_SECTIONS: readonly { readonly id: SectionId; readonly label: string }[] = [
  { id: "projects", label: "Projects" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

/**
 * Site header and section navigation.
 *
 * A server component with no interactive state: the links are anchors, so navigation works
 * without JavaScript and needs no client bundle. There is no hamburger menu — the links wrap
 * onto a second row on a narrow screen, which costs one line of height and avoids a
 * disclosure widget, its focus management, and its failure modes.
 *
 * Sticky from the small breakpoint up, so contact and resume access stay one click away
 * through a long page. Deliberately not sticky on a phone: there the bar wraps to two or three
 * rows, and pinning that much of a short viewport costs more reading space than the
 * convenience is worth. The offset anchored sections keep from the top is `--scroll-offset` in
 * `globals.css`, sized to clear this bar.
 */
export function SiteHeader() {
  const sections = NAV_SECTIONS.filter((section) => isSectionAvailable(section.id));
  const resume = getLink("resume");

  if (sections.length === 0 && !resume) return null;

  return (
    <header className="z-40 border-b border-line bg-canvas sm:sticky sm:top-0">
      <Container className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-2">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center rounded-control text-small font-semibold text-ink transition-colors duration-(--motion-fast) ease-standard hover:text-accent"
        >
          {profile.name}
        </Link>

        {sections.length > 0 || resume ? (
          <nav aria-label="Sections">
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-1">
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="inline-flex min-h-11 items-center rounded-control text-small text-ink-muted transition-colors duration-(--motion-fast) ease-standard hover:text-accent"
                  >
                    {section.label}
                  </a>
                </li>
              ))}

              {/*
                Resume sits in the navigation rather than only in the contact section: it is
                the single document a recruiter is most likely to be looking for. It is a
                plain link, not an `ActionLink`, so it reads as part of the bar. New tab,
                for the same reason as `ActionLink`: a reference to open alongside.
              */}
              {resume ? (
                <li>
                  <a
                    href={resume.href}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex min-h-11 items-center rounded-control text-small font-medium text-accent transition-colors duration-(--motion-fast) ease-standard hover:text-accent-strong"
                  >
                    {resume.label}
                  </a>
                </li>
              ) : null}
            </ul>
          </nav>
        ) : null}
      </Container>
    </header>
  );
}
