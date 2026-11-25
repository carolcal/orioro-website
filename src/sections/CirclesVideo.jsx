import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

const VIDEO_ID = "e2bbb-6Clhs";

const params = new URLSearchParams({
  autoplay: "1",
  mute: "1",
  loop: "1",
  playlist: VIDEO_ID,
  controls: "0",
  playsinline: "1", // don't force fullscreen on iPhone
  rel: "0",
});

function CirclesVideo() {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const textOpacity = useTransform(
    scrollYProgress,
    [0.1, 0.2, 0.6, 0.8],
    [0, 1, 1, 0],
  );

  return (
    // h-[300vh]: 3 screens of scroll room. scrollYProgress needs the section to be
    // TALLER than the screen: with offset ["start start", "end end"], a 100vh section
    // starts and ends at the same scroll position, so progress jumps 0 → 1 instantly
    // and the text never reaches its visible range.
    <section ref={sectionRef} className="relative z-[60] h-[300vh]">
      {/* Sticky screen: video + text stay pinned while the section scrolls by.
          overflow-hidden crops the oversized ("cover") video to the screen. */}
      <div className="sticky top-0 h-screen overflow-hidden bg-black">
        <motion.iframe
          src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?${params}`}
          title="OriOro video"
          allow="autoplay; encrypted-media; picture-in-picture"
          // YouTube needs the referrer to identify the embedding site; without it some videos refuse to play
          referrerPolicy="strict-origin-when-cross-origin"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[max(100vh,56.25vw)] w-[max(100vw,177.78vh)] -translate-x-1/2 -translate-y-1/2 border-0"
        />

        <motion.div
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 py-[calc(min(72px,10vw)+3.5rem)] text-center text-white lg:mx-auto lg:max-w-6xl"
          style={{ opacity: textOpacity }}
        >
          <h5 className="text-3xl font-light md:text-4xl">
            na <strong className="font-black">ORI:ORO</strong>, acreditamos que a tecnologia
            <br />
            só ganha sentido quando pensada para o
          </h5>
          <h1 className="mt-8 font-display text-[min(11vw,14vh)] leading-none uppercase whitespace-nowrap">
            INTERESSE
          </h1>
          <h1 className="mt-8 font-display text-[min(11vw,14vh)] leading-none uppercase whitespace-nowrap">
            COLETIVO
          </h1>
        </motion.div>
      </div>
    </section>
  );
}

export default CirclesVideo;
