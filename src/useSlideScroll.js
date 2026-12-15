import { useEffect } from "react";
import { animate } from "motion/react";

// Slide scrolling. One scroll (mouse wheel, trackpad swipe, finger swipe,
// arrow keys / Page Down / Space) glides the page to the next or previous stop.
// Stops:
// - sections marked `data-slide` (CirclesVideo → Contact), framed on the
//   whole screen;
// - invisible markers marked `data-scroll-stop`: the page stops with the
//   marker at the top of the screen (NegativeVideo's texts 5 and 6).
// Above the `data-scroll-free-end` marker (or the first stop, if there's no
// such marker) the page scrolls normally. A scroll that would cross it glides
// to the first stop instead; scrolling up from the first stop goes back to
// normal scrolling.

// Tweak these to change the feel:
const DURATION = 1.2; // seconds the glide to the next slide takes
const EASE = [0.65, 0, 0.35, 1]; // starts slowly, speeds up, slows down at the end
// One scroll = one slide. A trackpad keeps sending fading scroll events for
// about a second after a swipe ("inertia"); those belong to the same scroll
// and must not move another slide. A scroll event counts as a NEW scroll if:
// - it comes more than GESTURE_GAP ms after the previous scroll event
//   (a separate mouse-wheel click, or a new swipe after a pause), or
// - it's clearly stronger than the previous one while the last swipe was
//   already fading out (inertia only fades: getting stronger = a new swipe).
const GESTURE_GAP = 200;
// A finger must move at least this far (px) to count as a swipe.
const MIN_SWIPE = 40;

export function useSlideScroll() {
  useEffect(() => {
    let busy = false; // true while gliding
    // A scroll made during a glide isn't lost: its direction waits here and
    // the next glide starts as soon as the current one ends (only one waits).
    let queuedDir = 0;
    let touchStartY = null;
    // Wheel gesture tracking (see GESTURE_GAP).
    let lastWheelTime = -Infinity;
    let lastWheelSize = 0;
    let gesturePeak = 0; // strongest event of the current scroll so far
    let gestureUsed = false; // the current scroll already moved (or queued) a slide

    // Where the page must be scrolled to (scrollY) to stop at the next slide
    // in direction dir (1 = down, -1 = up). null = no stop that way: let the
    // browser scroll normally.
    const findTarget = (dir, delta = 0) => {
      const pageTop = (el) => el.getBoundingClientRect().top + window.scrollY;
      const slides = [...document.querySelectorAll("[data-slide]")].map(
        (el) => {
          const top = pageTop(el);
          return { top, bottom: top + el.offsetHeight };
        },
      );
      const y = window.scrollY;
      const vh = window.innerHeight;

      // All the places the page can stop at: the markers, each slide's top
      // and, for slides taller than the screen, their bottom too.
      const stops = [...document.querySelectorAll("[data-scroll-stop]")].map(
        pageTop,
      );
      for (const s of slides) {
        stops.push(s.top);
        if (s.bottom - s.top > vh + 1) stops.push(s.bottom - vh);
      }
      if (!stops.length) return null;
      stops.sort((a, b) => a - b);

      // Before the stops: scroll normally. But if this scroll would cross the
      // end of the free zone, glide to the first stop instead.
      const freeEndEl = document.querySelector("[data-scroll-free-end]");
      const freeEnd = freeEndEl ? pageTop(freeEndEl) : stops[0];
      if (y < freeEnd - 1) {
        return dir > 0 && y + delta > freeEnd
          ? (stops.find((t) => t > y + 1) ?? null)
          : null;
      }

      // A slide taller than the screen (Operation/Partners/Contact on phones):
      // scroll normally inside it until you reach its bottom (or top).
      const current = slides.find((s) => y >= s.top - 1 && y < s.bottom - 1);
      if (current && current.bottom - current.top > vh + 1) {
        if (dir > 0 && y + vh < current.bottom - 1) return null;
        if (dir < 0 && y > current.top + 1) return null;
      }

      const target =
        dir > 0
          ? stops.find((t) => t > y + 1)
          : stops.findLast((t) => t < y - 1);
      return target ?? null;
    };

    const glideTo = (top) => {
      busy = true;
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      animate(window.scrollY, top, {
        duration: reduceMotion ? 0 : DURATION,
        ease: EASE,
        // behavior "instant": skip the smooth scroll-behavior from index.css,
        // we are already moving it smoothly, step by step.
        onUpdate: (v) => window.scrollTo({ top: v, behavior: "instant" }),
        onComplete: () => {
          busy = false;
          if (queuedDir) {
            const dir = queuedDir;
            queuedDir = 0;
            const target = findTarget(dir);
            if (target !== null) glideTo(target);
          }
        },
      });
    };

    // Glide one slide in direction dir. Returns true if it took over the
    // scroll (the caller should then stop the browser's own scroll).
    const step = (dir, delta) => {
      if (busy) {
        queuedDir = dir;
        return true;
      }
      const target = findTarget(dir, delta);
      if (target === null) return false;
      glideTo(target);
      return true;
    };

    // Mouse wheel and trackpad.
    const onWheel = (e) => {
      const size = Math.abs(e.deltaY);
      const isNewScroll =
        e.timeStamp - lastWheelTime > GESTURE_GAP ||
        (size > 20 &&
          lastWheelSize < gesturePeak * 0.5 &&
          size > lastWheelSize * 1.5);
      lastWheelTime = e.timeStamp;
      lastWheelSize = size;
      if (isNewScroll) {
        gesturePeak = size;
        gestureUsed = false;
      } else {
        gesturePeak = Math.max(gesturePeak, size);
      }

      const dir = Math.sign(e.deltaY);
      if (!dir) return;
      // Rest of a scroll that already moved a slide (e.g. trackpad inertia).
      if (gestureUsed) return e.preventDefault();
      if (step(dir, e.deltaY)) {
        e.preventDefault(); // stop the browser's own scroll
        gestureUsed = true;
      }
    };

    // Phones: block the finger's own scroll where slides take over, then
    // glide when the finger is lifted.
    const onTouchStart = (e) => {
      touchStartY = e.touches[0].clientY;
    };
    const onTouchMove = (e) => {
      if (touchStartY === null) return;
      if (busy) return e.preventDefault();
      const dir = Math.sign(touchStartY - e.touches[0].clientY);
      if (dir && findTarget(dir) !== null) e.preventDefault();
    };
    const onTouchEnd = (e) => {
      if (touchStartY === null) return;
      const moved = touchStartY - e.changedTouches[0].clientY;
      touchStartY = null;
      if (Math.abs(moved) < MIN_SWIPE) return;
      step(Math.sign(moved));
    };

    // Keyboard (but not while typing in a form field).
    const onKeyDown = (e) => {
      if (e.target.closest?.("input, textarea, select, [contenteditable]")) {
        return;
      }
      let dir = 0;
      if (["ArrowDown", "PageDown"].includes(e.key)) dir = 1;
      if (["ArrowUp", "PageUp"].includes(e.key)) dir = -1;
      if (e.key === " ") dir = e.shiftKey ? -1 : 1;
      if (!dir) return;
      if (step(dir)) e.preventDefault();
    };

    // passive: false is needed so preventDefault can stop the browser's scroll.
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);
}
