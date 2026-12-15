import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import fundoXiadoEscuro from "../assets/images/fundo_xiado_escuro.jpg";
import noticias from "../assets/images/noticias/noticias.png";
// video1_scroll.mp4: copy of video1.mp4 made for scrolling (720p, no audio,
// a complete picture every 6 frames so jumping around is smooth).
import video1 from "../assets/videos/orioro_video1-low.mp4";
import ScrollVideo from "../components/ScrollVideo";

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
  const VIDEO_FADE_OUT = [0.656, 0.707];
  const videoOpacity = useTransform(scrollYProgress, VIDEO_FADE_OUT, [1, 0]);
  // Which moment of the video to show: the video goes from its first frame (0)
  // to its last frame (1) during the whole time it's on screen, from the start
  // of this section until it has faded out. Scrolling up rewinds it.
  const videoProgress = useTransform(
    scrollYProgress,
    [0, VIDEO_FADE_OUT[1]],
    [0, 1],
  );
  // News: moves up at EXACTLY the scroll speed (1px of scroll = 1px up), as if
  // glued to the bottom of the Introduction's white layer, which slides up at
  // scroll speed too. The section is h-[1800vh] and progress 0→1 covers its
  // height minus one screen = 1700vh of scrolling. (Change this if h-[1800vh]
  // changes.)
  const SCROLL_LENGTH_VH = 1500;
  const newsY = useTransform(
    scrollYProgress,
    [0, 1],
    ["0vh", `-${SCROLL_LENGTH_VH}vh`],
  );
  // How tall the news layer is: enough to still cover the screen until the
  // video (and the news) have fully faded out.
  const NEWS_HEIGHT_VH = Math.ceil(VIDEO_FADE_OUT[1] * SCROLL_LENGTH_VH);
  // How many copies of the news image are stacked. More than any screen needs
  // (even a tall, narrow phone); the extra ones are cut off by overflow-hidden.
  const NEWS_COPIES = 12;
  // News image fully visible (so the blend gives the full negative, see below),
  // fading to 0 together with the video.
  const newsOpacity = useTransform(scrollYProgress, VIDEO_FADE_OUT, [1, 0]);

  // Each text: fade in, hold, fade out — all while the screen stays pinned.
  // Numbers are progress through the section, which ALWAYS goes from 0 (start)
  // to 1 (end) — never above 1. So everything gets a slice of 0→1, in order:
  // (0 → 0.059: Introduction slides up, revealing the video underneath)
  // (text 1 starts at 0.041, fading in while the Introduction finishes sliding away)
  // text 1 → text 2 → text 3 → text 4 → video fades out → text 5 → text 6.
  // Texts 5 and 6: appear only after the video is gone, over the dark background.
  const textOpacity = useTransform(
    scrollYProgress,
    [0.041, 0.06, 0.15, 0.175],
    [0, 1, 1, 0],
  );
  const text2Opacity = useTransform(
    scrollYProgress,
    [0.194, 0.213, 0.303, 0.329],
    [0, 1, 1, 0],
  );
  const text3Opacity = useTransform(
    scrollYProgress,
    [0.348, 0.367, 0.456, 0.482],
    [0, 1, 1, 0],
  );
  const text4Opacity = useTransform(
    scrollYProgress,
    [0.501, 0.52, 0.609, 0.635],
    [0, 1, 1, 0],
  );

  const TEXT5 = [0.726, 0.745, 0.835, 0.861];
  const TEXT6 = [0.88, 0.899, 0.988, 1];
  const text5Opacity = useTransform(scrollYProgress, TEXT5, [0, 1, 1, 0]);
  const text6Opacity = useTransform(scrollYProgress, TEXT6, [0, 1, 1, 0]);

  // Texts 5 and 6 work like slides (see src/useSlideScroll.js): once the video
  // has faded out, one scroll glides to text 5 (centered in its "fully
  // visible" stretch), the next to text 6, the next on to CirclesVideo.
  // Before that (video, texts 1–4) the page scrolls freely.
  // The markers below are invisible points placed at those progress values.
  const SCROLL_FREE_END = VIDEO_FADE_OUT[1];
  const SCROLL_STOPS = [
    (TEXT5[1] + TEXT5[2]) / 2, // text 5 fully visible
    (TEXT6[1] + TEXT6[2]) / 2, // text 6 fully visible
  ];
  // Progress p → place in the section: p = 0 is its top, p = 1 is one screen
  // above its bottom (100% = the section's height).
  const atProgress = (p) => ({ top: `calc(${p} * (100% - 100vh))` });

  return (
    // -mt-[100vh]: pulled up one screen so the video is already pinned on screen
    // UNDERNEATH the Introduction while the Introduction slides up and away.
    // z-[60]: below the Introduction (z-70), so it really is underneath.
    // h-[1800vh]: 18 screens of scroll room: 1 for the reveal + the six texts
    // + the video fade out; the video stays pinned (sticky) during it.
    <section
      ref={sectionRef}
      className="relative z-[60] -mt-[100vh] h-[1800vh]"
    >
      {/* Sticky screen: stays stuck to the viewport while the section scrolls by.
          Background: fundo_xiado_escuro (imported from src/assets/images),
          filling the screen (bg-cover) and centered. It shows while the video loads
          and when the video fades out. overflow-hidden crops the video. */}
      <div
        data-nav="dark"
        className="sticky top-0 h-screen overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: `url(${fundoXiadoEscuro})` }}
      >
        {/* Video controlled by the scroll (see src/components/ScrollVideo.jsx).
            absolute inset-0 h-full w-full: fills the whole screen.
            object-cover: crops the video (instead of squashing it) so it always
            covers the screen, whatever its shape.
            pointer-events-none: a pure background, nothing to click. */}
        <ScrollVideo
          src={video1}
          progress={videoProgress}
          loops={2}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          style={{ opacity: videoOpacity }}
        />

        {/* News (src/assets/images/noticias/noticias.png), repeated downwards:
            NEWS_COPIES copies stacked one below the other.
            gap-[10vw]: the empty space between one copy and the next (so the
            last news of a copy doesn't touch the first of the next). In vw, so
            it shrinks with the image on small screens.
            Each copy is as wide as the layer, height in proportion. The layer is
            NEWS_HEIGHT_VH tall (in screen heights) and overflow-hidden, so
            taller/narrower screens show more copies.
            top-full: starts right below the screen, i.e. right under the bottom
            edge of the Introduction; newsY moves it up at scroll speed, so it
            rises together with the Introduction and keeps going at that speed.
            Sits above the video and below the texts (texts come later in the markup).
            mix-blend-difference: each color of the image is "subtracted" from the
            video behind it. White cards → the exact NEGATIVE of the video, blue text
            → a shifted negative, transparent gaps → the normal video. It follows the
            video live as it moves. (For a softer negative, try mix-blend-exclusion.) */}
        <motion.div
          role="img"
          aria-label="Notícias"
          className="pointer-events-none absolute my-10 top-full left-[-5%] flex w-[110%] flex-col gap-[10vw] overflow-hidden mix-blend-difference lg:left-[2.5%] lg:w-[95%]"
          style={{
            y: newsY,
            opacity: newsOpacity,
            height: `${NEWS_HEIGHT_VH}vh`,
          }}
        >
          {Array.from({ length: NEWS_COPIES }, (_, i) => (
            <img
              key={i}
              src={noticias}
              alt=""
              className="block w-full max-w-none shrink-0"
            />
          ))}
        </motion.div>

        {/* Text over the video, centered on screen.
            py-[calc(min(72px,10vw)+3.5rem)]: keeps the texts out of the logo area.
            The dots sit at the top: 24px padding + the logo row (min(72px,10vw)
            tall, see Introduction). This reserves that height + ~2rem of breathing
            room at the top (and the same at the bottom, so the text stays centered).
            Big words: text-[min(11vw,12vh)] — 11% of the screen width, but never
            more than 12% of the screen height, so tall stacks fit short screens. */}
        <motion.div
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 py-[calc(min(72px,10vw)+3.5rem)] mt-20 text-center text-white lg:mx-auto lg:max-w-6xl"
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
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 py-[calc(min(72px,10vw)+3.5rem)] mt-20 text-center text-white lg:mx-auto lg:max-w-6xl"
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

        <motion.div
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 py-[calc(min(72px,10vw)+3.5rem)] text-center text-white lg:mx-auto lg:max-w-6xl"
          style={{ opacity: text6Opacity }}
        >
          <h5 className="text-3xl font-light md:text-4xl">
            na <strong className="font-black">ORI:ORO</strong>, acreditamos que
            a tecnologia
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

      {/* Invisible scroll markers (see "Texts 5 and 6 work like slides"). */}
      <div
        data-scroll-free-end
        aria-hidden
        className="pointer-events-none absolute left-0 h-px w-px"
        style={atProgress(SCROLL_FREE_END)}
      />
      {SCROLL_STOPS.map((p) => (
        <div
          key={p}
          data-scroll-stop
          aria-hidden
          className="pointer-events-none absolute left-0 h-px w-px"
          style={atProgress(p)}
        />
      ))}
    </section>
  );
}
export default NegativeVideo;
