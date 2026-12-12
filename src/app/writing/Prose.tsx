import type { ReactNode } from "react";
import type { Block } from "./posts";

/** Renders `inline code` inside plain text. */
function inline(text: string): ReactNode[] {
  return text.split("`").map((part, i) =>
    i % 2 === 1 ? (
      <code
        key={i}
        className="px-1.5 py-0.5 rounded-md bg-background-secondary border border-border font-mono text-[0.85em] text-foreground"
      >
        {part}
      </code>
    ) : (
      part
    )
  );
}

export default function Prose({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-6">
      {blocks.map((b, i) => {
        switch (b.t) {
          case "h":
            return (
              <h2 key={i} className="pt-4 text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                {b.text}
              </h2>
            );
          case "list":
            return (
              <ul key={i} className="space-y-3">
                {b.items.map((item) => (
                  <li key={item} className="flex gap-3 text-foreground-muted leading-relaxed">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{inline(item)}</span>
                  </li>
                ))}
              </ul>
            );
          case "code":
            return (
              <pre
                key={i}
                className="overflow-x-auto rounded-xl border border-border bg-background-secondary p-4 sm:p-5 text-[13px] leading-relaxed"
              >
                <code className="font-mono text-foreground">{b.text}</code>
              </pre>
            );
          default:
            return (
              <p key={i} className="text-[17px] text-foreground-muted leading-relaxed">
                {inline(b.text)}
              </p>
            );
        }
      })}
    </div>
  );
}
