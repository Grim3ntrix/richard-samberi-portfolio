import { getRecruiterLinks, profile } from "@/content";

import { Container } from "./container";

/**
 * Site footer.
 *
 * Identity, the recruiter-facing links, and a copyright line — deliberately not a second
 * navigation. Repeating the section links here would double the page's link count for a
 * reader who has already reached the bottom and can see the contact section directly above.
 *
 * The year is computed at build time. This is a static page, so it is stamped whenever the
 * site is rebuilt rather than tracking the reader's clock — accurate for a portfolio that is
 * redeployed when its content changes.
 */
export function SiteFooter() {
  const links = getRecruiterLinks();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <Container className="flex flex-col gap-4 py-rhythm">
        <div className="flex flex-col gap-1">
          <p className="text-small font-semibold text-ink">{profile.name}</p>
          <p className="text-meta text-ink-subtle">{profile.role}</p>
        </div>

        {links.length > 0 ? (
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {links.map((link) => (
              <li key={link.id}>
                {/*
                  New tab for the same reason as `ActionLink`: these are references to
                  open alongside, and a footer click should not lose the reader's place.
                */}
                <a
                  className="link text-small"
                  href={link.href}
                  target="_blank"
                  rel="noopener"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        ) : null}

        <p className="text-meta text-ink-subtle">
          © {year} {profile.name}
        </p>
      </Container>
    </footer>
  );
}
