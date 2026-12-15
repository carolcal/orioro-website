import { useRef } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";
import fundoXiadoEscuro from "../assets/images/fundo_xiado_escuro.jpg";
import circlesVideo from "../assets/videos/orioro-circulos_v3.webm";

function CirclesVideo() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);

  // Arrival progress: 0 when this section's top touches the bottom of the
  // screen (NegativeVideo's dark last screen still fills it), 1 when this
  // section fills the screen. After 1 it stays 1.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "start start"],
  });

  // The section itself scrolls up from below like any other, but during the
  // arrival (between 0 and 1) its screen layer is position: fixed, so it stays
  // put over the whole screen while the page glides. Once arrived (1) it's
  // absolute at the section's top, which is then the same place, and from
  // there it moves normally with the section.
  // (fixed, not a scroll-driven y: that is always applied one frame after the
  // page has moved, which made the layer jump a little at each end.)
  const layerPosition = useTransform(scrollYProgress, (p) =>
    p > 0 && p < 1 ? "fixed" : "absolute",
  );
  // Hidden until the arrival starts. Before that, it would sit in front of
  // NegativeVideo while you're still reading its texts.
  const layerVisibility = useTransform(scrollYProgress, (p) =>
    p > 0 ? "visible" : "hidden",
  );
  // The video fades in over the dark background during the arrival.
  const videoOpacity = useTransform(scrollYProgress, [0.1, 1], [0, 1]);

  // Start the video from the beginning each time the fade-in begins (it
  // doesn't loop, so otherwise it might already be over when you get here).
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const video = videoRef.current;
    const prev = scrollYProgress.getPrevious();
    if (video && p > 0 && !(prev > 0)) {
      video.currentTime = 0;
      video.play().catch(() => {}); // play() can be refused; then it just stays still
    }
  });

  return (
    // h-screen: exactly one screen, like a slide.
    // data-slide: one scroll glides the page to this slide (or away from it)
    // and frames it on the whole screen. See src/useSlideScroll.js.
    // No background and no overflow-hidden here: the screen layer below
    // reaches above the section during the arrival.
    <section
      ref={sectionRef}
      data-slide
      data-nav="dark"
      className="relative z-[60] h-screen"
    >
      {/* Screen layer, always exactly over the screen during the arrival.
          Same background as NegativeVideo (fundo_xiado_escuro, bg-cover
          bg-center, screen-sized), so it lines up pixel for pixel with
          NegativeVideo's last screen: you don't see one replace the other.
          overflow-hidden crops the oversized ("cover") video to the screen. */}
      <motion.div
        className="absolute inset-x-0 top-0 h-screen overflow-hidden bg-cover bg-center"
        style={{
          backgroundImage: `url(${fundoXiadoEscuro})`,
          position: layerPosition,
          visibility: layerVisibility,
        }}
      >
        {/* Video: muted (needed to play by itself); playsInline keeps iPhones
            from forcing fullscreen. object-cover crops it to fill the screen.
            preload="auto": ready to play when the fade-in starts. */}
        <motion.video
          ref={videoRef}
          src={circlesVideo}
          muted
          playsInline
          preload="auto"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          style={{ opacity: videoOpacity }}
        />
      </motion.div>
    </section>
  );
}

export default CirclesVideo;
