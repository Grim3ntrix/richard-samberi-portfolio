import { cx } from "@/lib/cx";

interface TagListProps {
  readonly items: readonly string[];
  /**
   * Accessible name for the list. A bare row of technology names gives a screen
   * reader no indication of what it is a list of.
   */
  readonly label: string;
  readonly className?: string;
}

/**
 * A row of technology names.
 *
 * Set in the page's own typeface, not monospace: a technology name is a proper
 * noun, not code, and monospacing every technical fact makes the page read like
 * an IDE. A faint fill and a small radius group the items without adding another
 * bordered box to the page — these are labels, not cards.
 *
 * Renders nothing for an empty list, so a caller never has to guard it.
 */
export function TagList({ items, label, className }: TagListProps) {
  if (items.length === 0) return null;

  return (
    <ul aria-label={label} className={cx("flex flex-wrap gap-x-1.5 gap-y-1", className)}>
      {items.map((item) => (
        <li
          key={item}
          className="rounded-control bg-surface px-2 py-0.5 text-meta text-ink-muted"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
