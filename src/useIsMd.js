import { useSyncExternalStore } from "react";

// Same breakpoint as Tailwind's "md:" (48rem = 768px).
const MD_QUERY = "(min-width: 48rem)";

// true on screens md and up, false on smaller screens.
// Updates by itself when the window is resized across the breakpoint.
// Use it when something can't be done with Tailwind classes, like choosing
// which motion style (x or y) to use.
export function useIsMd() {
  return useSyncExternalStore(
    (onChange) => {
      const media = window.matchMedia(MD_QUERY);
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    () => window.matchMedia(MD_QUERY).matches,
  );
}
