import { useSyncExternalStore } from "react";

// Same breakpoint as Tailwind's "lg:" (64rem = 1024px).
const LG_QUERY = "(min-width: 64rem)";

// true on screens lg and up, false on smaller screens.
// Updates by itself when the window is resized across the breakpoint.
// Use it when something can't be done with Tailwind classes, like choosing
// which motion style (x or y) to use.
export function useIsLg() {
  return useSyncExternalStore(
    (onChange) => {
      const media = window.matchMedia(LG_QUERY);
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    () => window.matchMedia(LG_QUERY).matches,
  );
}
