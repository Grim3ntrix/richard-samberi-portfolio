import type { ReactNode } from "react";

import { cx } from "@/lib/cx";

interface ContainerProps {
  readonly className?: string;
  readonly children: ReactNode;
}

/**
 * Centres content in the page column and applies the page gutter.
 *
 * The gutter is a token rather than a responsive class list, so page edges stay
 * aligned across every route and breakpoint.
 *
 * One width, not a set of variants: prose is narrowed where it is written, with
 * `max-w-measure`, and nothing yet needs a wider shell. A width prop no caller
 * passes is an abstraction ahead of its use.
 */
export function Container({ className, children }: ContainerProps) {
  return (
    <div className={cx("mx-auto w-full max-w-content px-gutter", className)}>{children}</div>
  );
}
