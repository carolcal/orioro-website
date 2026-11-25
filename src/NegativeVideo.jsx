import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

// YouTube video ID: the part after "v=" in youtube.com/watch?v=XXXXXXXXXXX
// (or after "/embed/"). Only the ID itself, without "?si=..." (that's a share-tracking tag).
const VIDEO_ID = "e2bbb-6Clhs";

// autoplay only works in browsers when the video is muted.
// loop needs playlist=<same id> to actually repeat a single video.
const params = new URLSearchParams({
  autoplay: "1",
  mute: "1",
  loop: "1",
  playlist: VIDEO_ID,
  controls: "0",
  playsinline: "1", // don't force fullscreen on iPhone
  rel: "0",
});

function NegativeVideo() {
  const sectionRef = useRef(null);
  // Progress through THIS section: 0 when its top reaches the top of the screen
  // (video fully visible), 1 when its bottom reaches the bottom of the screen
  // (video about to scroll away). Independent of how tall the sections above are.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  // Each text: fade in, hold, fade out — all while the screen stays pinned.
  // Numbers are progress through the section, which ALWAYS goes from 0 (start)
  // to 1 (end) — never above 1. So everything gets a slice of 0→1, in order:
  // (0 → 0.071: Introduction slides up, revealing the video underneath)
  // (0.071 → 0.23: video alone on screen, ~2 screens of scrolling, before the first text)
  // text 1 → text 2 → text 3 → text 4 → video fades out → text 5.
  const textOpacity = useTransform(
    scrollYProgress,
    [0.23, 0.253, 0.317, 0.348],
    [0, 1, 1, 0],
  );
  const text2Opacity = useTransform(
    scrollYProgress,
    [0.371, 0.395, 0.458, 0.489],
    [0, 1, 1, 0],
  );
  const text3Opacity = useTransform(
    scrollYProgress,
    [0.513, 0.537, 0.599, 0.63],
    [0, 1, 1, 0],
  );
  const text4Opacity = useTransform(
    scrollYProgress,
    [0.655, 0.678, 0.741, 0.772],
    [0, 1, 1, 0],
  );
  // Only the video fades out, revealing the fundo_xiado_escuro background behind it.
  const VIDEO_FADE_OUT = [0.796, 0.859];
  const videoOpacity = useTransform(scrollYProgress, VIDEO_FADE_OUT, [1, 0]);
  // Last text: appears only after the video is gone, over the background,
  // and stays visible until the section scrolls away.
  const text5Opacity = useTransform(scrollYProgress, [0.883, 0.921], [0, 1]);

  return (
    // -mt-[100vh]: pulled up one screen so the video is already pinned on screen
    // UNDERNEATH the Introduction while the Introduction slides up and away.
    // z-[60]: below the Introduction (z-70), so it really is underneath.
    // h-[1500vh]: 15 screens of scroll room: 1 for the reveal + 2 of video alone + the five texts
    // + the video fade out; the video stays pinned (sticky) during it.
    <section ref={sectionRef} className="relative z-[60] -mt-[100vh] h-[1500vh]">
      {/* Sticky screen: stays stuck to the viewport while the section scrolls by.
          Background: fundo_xiado_escuro (in public/, so the path starts with "/"),
          filling the screen (bg-cover) and centered. It shows while the video loads
          and when the video fades out. overflow-hidden crops the video. */}
      <div className="sticky top-0 h-screen overflow-hidden bg-[url(/fundo_xiado_escuro.jpg)] bg-cover bg-center">
        {/* "Cover" sizing for a 16:9 video: always at least as wide AND as tall
          as the screen, centered, with the excess cropped (like object-fit: cover).
          pointer-events-none makes it a pure background: no clicking/pausing. */}
        <motion.iframe
          style={{ opacity: videoOpacity }}
          src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?${params}`}
          title="OriOro video"
          allow="autoplay; encrypted-media; picture-in-picture"
          // YouTube needs the referrer to identify the embedding site; without it some videos refuse to play
          referrerPolicy="strict-origin-when-cross-origin"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[max(100vh,56.25vw)] w-[max(100vw,177.78vh)] -translate-x-1/2 -translate-y-1/2 border-0"
        />

        {/* Text over the video, centered on screen */}
        <motion.div
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white lg:mx-auto lg:max-w-6xl"
          style={{ opacity: textOpacity }}
        >
          <h5 className="text-3xl font-light md:text-5xl mb-5">
            a nossa sociedade está cada vez mais refém de políticas tecnológicas
            que intensificam
          </h5>
          <h1 className="whitespace-nowrap">
            <span className="text-3xl font-light md:text-5xl mb-5">o </span>
            <span className="mt-6 font-display text-[11vw] leading-none uppercase mt-10 mb-8">
              INDIVIDUALISMO
            </span>
          </h1>
          <h1 className="whitespace-nowrap">
            <span className="text-3xl font-light md:text-5xl mb-5">e a </span>
            <span className="mt-6 font-display text-[11vw] leading-none uppercase mt-10 mb-8">
              CONCENTRAÇÃO
            </span>
          </h1>
          <h1 className="mt-6 font-display text-[11vw] leading-none uppercase mt-10 mb-8 whitespace-nowrap">
            DE PODER,
          </h1>
        </motion.div>

        <motion.div
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white lg:mx-auto lg:max-w-6xl"
          style={{ opacity: text2Opacity }}
        >
          <h5 className="text-3xl font-light md:text-5xl mb-5">que</h5>
          <h1 className="mt-6 font-display text-[11vw] leading-none uppercase mt-10 mb-8 whitespace-nowrap">
            CANCELAM
          </h1>
          <h5 className="text-3xl font-light md:text-5xl mb-5">
            a nossa perspectiva de futuro
          </h5>
        </motion.div>

        <motion.div
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white lg:mx-auto lg:max-w-6xl"
          style={{ opacity: text3Opacity }}
        >
          <h5 className="text-3xl font-light md:text-5xl mb-5">
            reproduzem lógicas
          </h5>
          <h1 className="mt-6 font-display text-[11vw] leading-none uppercase mt-10 mb-8 whitespace-nowrap">
            COLONIAIS,
          </h1>
          <h1 className="whitespace-nowrap">
            <span className="mt-6 font-display text-[11vw] leading-none uppercase mt-10 mb-8">
              RACISTAS
            </span>
            <span className="text-3xl font-light md:text-5xl mb-5"> e </span>
          </h1>
          <h1 className="mt-6 font-display text-[11vw] leading-none uppercase mt-10 mb-8 whitespace-nowrap">
            EXCLUDENTES
          </h1>
        </motion.div>

        <motion.div
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white lg:mx-auto lg:max-w-6xl"
          style={{ opacity: text4Opacity }}
        >
          <h5 className="text-3xl font-light md:text-5xl mb-5">
            e aprofunda os
          </h5>
          <h1 className="whitespace-nowrap">
            <span className="mt-6 font-display text-[11vw] leading-none uppercase mt-10 mb-8">
              PROBLEMAS
            </span>
            <span className="text-3xl font-light md:text-5xl mb-5"> e </span>
          </h1>
          <h1 className="mt-6 font-display text-[11vw] leading-none uppercase mt-10 mb-8 whitespace-nowrap">
            DESIGUALDADES
          </h1>
          <h5 className="text-3xl font-light md:text-5xl mb-5">
            dos nossos tempos.
          </h5>
        </motion.div>

        <motion.div
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white lg:mx-auto lg:max-w-6xl"
          style={{ opacity: text5Opacity }}
        >
          <h5 className="text-3xl font-light md:text-5xl mb-5">
            afinal, qual o
          </h5>
          <h1 className="whitespace-nowrap mt-6 font-display text-[11vw] leading-none uppercase mt-10 mb-8">
            SENTIDO
          </h1>
          <h5 className="text-3xl font-light md:text-5xl mb-5">
            de tudo isso?
          </h5>
        </motion.div>
      </div>
    </section>
  );
}
export default NegativeVideo;
