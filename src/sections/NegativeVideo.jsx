import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import fundoXiadoEscuro from "../assets/images/fundo_xiado_escuro.jpg";
import noticiasNegativo from "../assets/images/noticias/noticias_negativo.png";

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
  // Only the video fades out, revealing the fundo_xiado_escuro background behind it.
  const VIDEO_FADE_OUT = [0.796, 0.859];
  const videoOpacity = useTransform(scrollYProgress, VIDEO_FADE_OUT, [1, 0]);
  // News image: scrolls up over the video, from the moment the video is fully on
  // screen (end of the Introduction reveal) until right before the video fades out.
  // The image starts just below the screen (0%) and ends with its bottom edge at
  // the bottom of the screen (-100% of its own height): you reach its end exactly
  // at VIDEO_FADE_OUT[0]. Then it fades out together with the video.
  const NEWS_SCROLL = [0, VIDEO_FADE_OUT[0]];
  const newsY = useTransform(scrollYProgress, NEWS_SCROLL, ["0%", "-102%"]);
  // News image at 80% opacity, fading to 0 together with the video.
  const newsOpacity = useTransform(scrollYProgress, VIDEO_FADE_OUT, [0.8, 0]);

  // Each text: fade in, hold, fade out — all while the screen stays pinned.
  // Numbers are progress through the section, which ALWAYS goes from 0 (start)
  // to 1 (end) — never above 1. So everything gets a slice of 0→1, in order:
  // (0 → 0.071: Introduction slides up, revealing the video underneath)
  // (text 1 starts at 0.05, fading in while the Introduction finishes sliding away)
  // text 1 → text 2 → text 3 → text 4 → video fades out → text 5.
  // Last text: appears only after the video is gone, over the background,
  // and stays visible until the section scrolls away.
  const textOpacity = useTransform(
    scrollYProgress,
    [0.05, 0.073, 0.182, 0.213],
    [0, 1, 1, 0],
  );
  const text2Opacity = useTransform(
    scrollYProgress,
    [0.236, 0.259, 0.368, 0.399],
    [0, 1, 1, 0],
  );
  const text3Opacity = useTransform(
    scrollYProgress,
    [0.422, 0.445, 0.554, 0.585],
    [0, 1, 1, 0],
  );
  const text4Opacity = useTransform(
    scrollYProgress,
    [0.608, 0.631, 0.74, 0.771],
    [0, 1, 1, 0],
  );

  const text5Opacity = useTransform(
    scrollYProgress,
    [0.882, 0.9, 0.988, 1],
    [0, 1, 1, 0],
  );

  return (
    // -mt-[100vh]: pulled up one screen so the video is already pinned on screen
    // UNDERNEATH the Introduction while the Introduction slides up and away.
    // z-[60]: below the Introduction (z-70), so it really is underneath.
    // h-[1500vh]: 15 screens of scroll room: 1 for the reveal + the five texts
    // + the video fade out; the video stays pinned (sticky) during it.
    <section
      ref={sectionRef}
      className="relative z-[60] -mt-[100vh] h-[1500vh]"
    >
      {/* Sticky screen: stays stuck to the viewport while the section scrolls by.
          Background: fundo_xiado_escuro (imported from src/assets/images),
          filling the screen (bg-cover) and centered. It shows while the video loads
          and when the video fades out. overflow-hidden crops the video. */}
      <div
        className="sticky top-0 h-screen overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: `url(${fundoXiadoEscuro})` }}
      >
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

        {/* News image (src/assets/images/noticias/noticias_negativo.png), 90% of the screen width, centered.
            top-full: starts right below the screen; newsY moves it up as you scroll.
            Sits above the video and below the texts (texts come later in the markup). */}
        <motion.img
          src={noticiasNegativo}
          alt="Notícias"
          className="pointer-events-none absolute top-full left-[5%] w-[90%] max-w-none"
          style={{ y: newsY, opacity: newsOpacity }}
        />

        {/* Text over the video, centered on screen.
            py-[calc(min(72px,10vw)+3.5rem)]: keeps the texts out of the logo area.
            The dots sit at the top: 24px padding + the logo row (min(72px,10vw)
            tall, see Introduction). This reserves that height + ~2rem of breathing
            room at the top (and the same at the bottom, so the text stays centered).
            Big words: text-[min(11vw,12vh)] — 11% of the screen width, but never
            more than 12% of the screen height, so tall stacks fit short screens. */}
        <motion.div
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 py-[calc(min(72px,10vw)+3.5rem)] text-center text-white lg:mx-auto lg:max-w-6xl"
          style={{ opacity: textOpacity }}
        >
          <h5 className="text-3xl font-light md:text-4xl mb-5">
            a nossa sociedade está cada vez
            <br />
            mais refém de políticas
            <br />
            tecnológicas que intensificam
          </h5>
          <h1 className="whitespace-nowrap">
            <span className="text-3xl font-light md:text-4xl">o </span>
            <span className="mt-6 font-display text-[min(11vw,14vh)] leading-none uppercase">
              INDIVIDUALISMO
            </span>
          </h1>
          <h1 className="whitespace-nowrap mt-8">
            <span className="text-3xl font-light md:text-4xl mb-5">e a </span>
            <span className="mt-6 font-display text-[min(11vw,14vh)] leading-none uppercase">
              CONCENTRAÇÃO
            </span>
          </h1>
          <h1 className="mt-6 font-display text-[min(11vw,14vh)] leading-none uppercase whitespace-nowrap">
            DE PODER,
          </h1>
        </motion.div>

        <motion.div
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 py-[calc(min(72px,10vw)+3.5rem)] text-center text-white lg:mx-auto lg:max-w-6xl"
          style={{ opacity: text2Opacity }}
        >
          <h5 className="text-3xl font-light md:text-4xl">que</h5>
          <h1 className="mt-6 font-display text-[min(11vw,14vh)] leading-none uppercase mt-10 mb-8 whitespace-nowrap">
            CANCELAM
          </h1>
          <h5 className="text-3xl font-light md:text-4xl mb-5">
            a nossa perspectiva de futuro
          </h5>
        </motion.div>

        <motion.div
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 py-[calc(min(72px,10vw)+3.5rem)] text-center text-white lg:mx-auto lg:max-w-6xl"
          style={{ opacity: text3Opacity }}
        >
          <h5 className="text-3xl font-light md:text-4xl">
            reproduzem lógicas
          </h5>
          <h1 className="mt-6 font-display text-[min(11vw,14vh)] leading-none uppercase mt-8 whitespace-nowrap">
            COLONIAIS,
          </h1>
          <h1 className="whitespace-nowrap mt-8">
            <span className="mt-6 font-display text-[min(11vw,14vh)] leading-none uppercase">
              RACISTAS
            </span>
            <span className="text-3xl font-light md:text-4xl"> e </span>
          </h1>
          <h1 className="mt-6 font-display text-[min(11vw,14vh)] leading-none uppercase mt-10 whitespace-nowrap">
            EXCLUDENTES
          </h1>
        </motion.div>

        <motion.div
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 py-[calc(min(72px,10vw)+3.5rem)] text-center text-white lg:mx-auto lg:max-w-6xl"
          style={{ opacity: text4Opacity }}
        >
          <h5 className="text-3xl font-light md:text-4xl">e aprofunda os</h5>
          <h1 className="whitespace-nowrap mt-8">
            <span className="mt-6 font-display text-[min(11vw,14vh)] leading-none uppercase">
              PROBLEMAS
            </span>
            <span className="text-3xl font-light md:text-4xl"> e </span>
          </h1>
          <h1 className="mt-6 font-display text-[min(11vw,14vh)] leading-none uppercase mt-10 whitespace-nowrap">
            DESIGUALDADES
          </h1>
          <h5 className="text-3xl font-light md:text-4xl mt-5">
            dos nossos tempos.
          </h5>
        </motion.div>

        <motion.div
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 py-[calc(min(72px,10vw)+3.5rem)] text-center text-white lg:mx-auto lg:max-w-6xl"
          style={{ opacity: text5Opacity }}
        >
          <h5 className="text-3xl font-light md:text-4xl">afinal, qual o</h5>
          <h1 className="whitespace-nowrap mt-6 font-display text-[min(11vw,14vh)] leading-none uppercase mt-8 mb-8">
            SENTIDO
          </h1>
          <h5 className="text-3xl font-light md:text-4xl mb-5">
            de tudo isso?
          </h5>
        </motion.div>
      </div>
    </section>
  );
}
export default NegativeVideo;
