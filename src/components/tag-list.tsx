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
 * Monospaced because the mono face is reserved for technical metadata, which is
 * a semantic distinction rather than a decorative one. Renders nothing for an
 * empty list, so a caller never has to guard it.
 */
export function TagList({ items, label, className }: TagListProps) {
  if (items.length === 0) return null;

  return (
    <ul aria-label={label} className={cx("flex flex-wrap gap-1.5", className)}>
      {items.map((item) => (
        <li
          key={item}
          className="rounded-chip border border-line bg-surface px-2 py-1 font-mono text-meta text-ink-muted"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
