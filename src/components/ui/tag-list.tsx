import { cn } from "@/lib/utils";

type TagListProps = {
  items: string[];
  label?: string;
  className?: string;
};

/** Compact mono pills matching the focus-area tags on capability cards. */
export function TagList({ items, label, className }: TagListProps) {
  if (items.length === 0) return null;

  return (
    <ul
      aria-label={label}
      className={cn("flex flex-wrap gap-1.5", className)}
    >
      {items.map((tag, index) => (
        <li
          key={`${tag}-${index}`}
          className="max-w-full rounded-full border border-white/[0.06] bg-white/[0.025] px-2.5 py-1 font-mono text-[9px] uppercase leading-relaxed tracking-[0.16em] break-words text-muted"
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}
