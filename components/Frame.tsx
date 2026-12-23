import type { ComponentProps } from "react";
import { Photo } from "./Photo";

type Props = ComponentProps<typeof Photo> & {
  /** Let the photo drift a little as the page scrolls past. For wide ones. */
  drift?: boolean;
  /** Runs to the edges of the window. */
  full?: boolean;
};

/** A photo that fades in as it comes into view. The class name gives the frame its shape. */
export function Frame({ drift, full, className = "", ...photo }: Props) {
  return (
    <div
      className={`frame ${full ? "full" : ""} ${drift ? "drift" : ""} ${className}`}
      data-reveal="fade"
    >
      <Photo {...photo} />
    </div>
  );
}
