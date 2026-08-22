import type { ReactNode } from "react";

import { cx } from "@/lib/cx";

/**
 * Horizontal layout widths.
 *
 * - `measure`  a reading width for prose — long lines cost line-tracking accuracy
 * - `content`  the main column
 * - `wide`     the outer shell, for anything multi-column
 */
export type ContainerWidth = "measure" | "content" | "wide";

const WIDTH: Record<ContainerWidth, string> = {
  measure: "max-w-measure",
  content: "max-w-content",
  wide: "max-w-wide",
};

interface ContainerProps {
  readonly width?: ContainerWidth;
  readonly className?: string;
  readonly children: ReactNode;
}

/**
 * Centres content at one of the three system widths and applies the page gutter.
 *
 * The gutter is a token rather than a responsive class list, so page edges stay
 * aligned across every route and breakpoint.
 */
export function Container({ width = "content", className, children }: ContainerProps) {
  return <div className={cx("mx-auto w-full px-gutter", WIDTH[width], className)}>{children}</div>;
}
