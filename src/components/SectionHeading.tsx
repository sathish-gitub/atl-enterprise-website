import type { ElementType } from "react";

type SectionHeadingProps = {
  eyebrow?: string;
  text: string;
  highlight?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  as?: ElementType;
  className?: string;
  headingClassName?: string;
};

function splitByHighlight(text: string, highlight?: string) {
  if (!highlight) {
    return { before: text, match: "", after: "" };
  }

  const index = text.toLowerCase().indexOf(highlight.toLowerCase());
  if (index === -1) {
    return { before: text, match: "", after: "" };
  }

  return {
    before: text.slice(0, index),
    match: text.slice(index, index + highlight.length),
    after: text.slice(index + highlight.length),
  };
}

export function SectionHeading({
  eyebrow,
  text,
  highlight,
  align = "left",
  tone = "dark",
  as,
  className,
  headingClassName,
}: SectionHeadingProps) {
  const HeadingTag = (as || "h2") as ElementType;
  const parts = splitByHighlight(text, highlight);

  const headingColor = tone === "light" ? "text-white" : "text-[var(--atl-navy)]";
  const alignment = align === "center" ? "text-center" : "text-left";

  return (
    <div className={`${alignment} ${className ?? ""}`.trim()}>
      {eyebrow ? (
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--atl-orange)]">{eyebrow}</p>
      ) : null}
      <HeadingTag
        className={`${eyebrow ? "mt-3" : ""} text-3xl font-bold leading-tight sm:text-4xl ${headingColor} ${headingClassName ?? ""}`}
      >
        <span>{parts.before}</span>
        {parts.match ? (
          <span className="relative inline-block text-[var(--atl-orange)]">
            {parts.match}
            <span
              className="pointer-events-none absolute -bottom-2 left-0 h-3 w-full border-b-2 border-[var(--atl-orange)]/85"
              style={{ borderRadius: "100%" }}
            />
          </span>
        ) : null}
        <span>{parts.after}</span>
      </HeadingTag>
    </div>
  );
}
