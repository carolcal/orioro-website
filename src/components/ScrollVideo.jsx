import { useRef } from "react";
import { motion, useSpring, useMotionValueEvent } from "motion/react";

// A video that doesn't play by itself: the SCROLL decides which moment of the
// video is shown. Scroll down → it moves forward, scroll up → it goes back.
//
// It's only the video layer: the parent section decides the scroll timing and
// passes it in as `progress` (0 = first frame, 1 = last frame).
//   src       → the video file (imported from src/assets/videos)
//   progress  → a motion value from 0 to 1 (e.g. made with useTransform)
//   className → Tailwind classes for size/position
//   style     → motion styles, e.g. { opacity: ... }
//   loops     → how many times the video plays during the scroll (default 1).
//               loops={2}: progress 0→0.5 plays it once, 0.5→1 plays it again.
export default function ScrollVideo({
  src,
  progress,
  className,
  style,
  loops = 1,
}) {
  const videoRef = useRef(null);

  // Smooths out the jumpy steps of a mouse wheel, so the video glides
  // to the new moment instead of jumping there.
  const smoothProgress = useSpring(progress, {
    stiffness: 200,
    damping: 40,
    restDelta: 0.001,
  });

  // The moment we want to show next (in seconds).
  const targetTime = useRef(null);

  // Moves the video to the right moment: e.g. progress 0.5 → half of the video.
  // Jumping to a moment ("seeking") takes the browser a little time. If we ask
  // for a new jump before the last one is done, it starts over and never gets
  // to show a frame → the video looks frozen. So: while a jump is still
  // happening, we only remember the latest target, and go there when it ends.
  const goTo = (p) => {
    const video = videoRef.current;
    if (!video || !video.duration) return; // video not loaded yet
    // Turn the scroll progress into "where are we inside the current play":
    // e.g. loops=2, p=0.75 → 1.5 plays done → 0.5 = middle of the 2nd play.
    // At the very end (p=1) stay on the last frame instead of wrapping to 0.
    const played = p * loops;
    const inLoop = p >= 1 ? 1 : played - Math.floor(played);
    targetTime.current = inLoop * video.duration;
    if (!video.seeking) {
      video.currentTime = targetTime.current;
    }
  };

  // A jump just finished: if the scroll moved on meanwhile, go to the latest target.
  const onSeeked = () => {
    const video = videoRef.current;
    if (Math.abs(video.currentTime - targetTime.current) > 0.03) {
      video.currentTime = targetTime.current;
    }
  };

  // Every time the (smoothed) scroll progress changes, move the video.
  useMotionValueEvent(smoothProgress, "change", goTo);

  return (
    <motion.video
      ref={videoRef}
      src={src}
      muted
      playsInline // iPhone: don't open the video in fullscreen
      preload="auto" // download it right away, so scrolling has frames to show
      // When the video has loaded, jump to the right moment once
      // (in case the page was opened already scrolled to the middle).
      onLoadedMetadata={() => goTo(smoothProgress.get())}
      onSeeked={onSeeked}
      className={className}
      style={style}
    />
  );
}
