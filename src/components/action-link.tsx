import type { ReactNode } from "react";

import { cx } from "@/lib/cx";

interface ActionLinkProps {
  readonly href: string;
  /**
   * Matches `CallToAction.emphasis` in the content layer, so the data decides
   * which action leads and the component does not have to be told twice.
   */
  readonly emphasis?: "primary" | "secondary";
  readonly className?: string;
  readonly children: ReactNode;
}

/**
 * A call to action.
 *
 * An anchor, never a `<button>`: every action on this site navigates somewhere —
 * a section, a mail client, an external profile. A button would announce the
 * wrong role and break open-in-new-tab.
 *
 * External destinations (`http(s):`, `mailto:`) open in a new tab so the reader
 * keeps their place on the page — the resume and profiles are references to
 * open alongside, not navigations away from. Same-page section anchors
 * (`#…`) must not, or the scroll would never happen.
 *
 * `min-h-11` keeps the target at 44px, the WCAG 2.5.5 pointer-target size.
 */
export function ActionLink({
  href,
  emphasis = "secondary",
  className,
  children,
}: ActionLinkProps) {
  const external = !href.startsWith("#");

  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener" } : {})}
      className={cx(
        "inline-flex min-h-11 items-center justify-center rounded-control px-4 text-small font-medium",
        "transition-colors duration-(--motion-fast) ease-standard",
        emphasis === "primary"
          ? "bg-accent text-on-accent hover:bg-accent-strong"
          : "border border-control text-ink hover:border-line-strong hover:bg-surface",
        className,
      )}
    >
      {children}
    </a>
  );
}
