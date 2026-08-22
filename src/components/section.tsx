import type { ReactNode } from "react";

import type { SectionId } from "@/content";
import { cx } from "@/lib/cx";

interface SectionProps {
  /**
   * Typed as `SectionId` so a section's anchor is the same value
   * `isSectionAvailable` and the calls to action resolve against. A heading with
   * an id the content layer does not know about is a compile error, which is the
   * failure mode that produces links pointing at nothing.
   */
  readonly id: SectionId;
  readonly title: string;
  readonly className?: string;
  readonly children: ReactNode;
}

/**
 * A titled page section.
 *
 * Wires `id`, `aria-labelledby` and the heading together in one place. Ten
 * sections repeating that wiring by hand is ten chances for a heading id and its
 * `aria-labelledby` to disagree — which is silent to everyone except a screen
 * reader user.
 */
export function Section({ id, title, className, children }: SectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cx("flex flex-col gap-rhythm", className)}
    >
      <h2 id={headingId} className="text-title">
        {title}
      </h2>
      {children}
    </section>
  );
}
