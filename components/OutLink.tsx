import type { ComponentProps } from "react";

/** A link to another site. Opens in a new tab and says so to screen readers. */
export function OutLink({ children, ...props }: ComponentProps<"a">) {
  return (
    <a target="_blank" rel="noopener" {...props}>
      {children}
      <span className="hidden-text"> (opens in a new tab)</span>
    </a>
  );
}
