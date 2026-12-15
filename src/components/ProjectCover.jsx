import { Fragment, useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import logoOriOroDots from "../assets/logos/orioro_logo_dots.svg";
import { useIsLg } from "../useIsLg";

// A project slide: the cover image on one half, the text on the other, with
// the ori:oro dots centered on the line between them.
//   image    → the cover image (imported from src/assets/images/covers)
//   tags     → text above the title, as a list: ["Meio ambiente", "Dados"]
//              (shown with a red "—" between the items)
//   title    → big title (also the image's alt text)
//   subtitle → bold uppercase line. Text, or JSX for a line break:
//              subtitle={<>First line<br />Second line</>}
//   text     → the description paragraph
//   link     → where the "Acessar" button goes (opens in a new tab)
//   reverse  → false (default): image first, white background, black text.
//              true: text first, black background, white text and button.
//              Desktop: image | text  →  text | image.
//              Phones:  image on top  →  text on top.
function ProjectCover({
  image,
  tags = [],
  title,
  subtitle,
  text,
  link,
  reverse = false,
}) {
  const sectionRef = useRef(null);

  const isLg = useIsLg();

  // 0 = the section starts entering the screen, 0.5 = it fills the screen,
  // 1 = it has left the screen.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Text: comes in from below, stops while the slide fills the screen,
  // then keeps going up while it leaves.
  const textY = useTransform(
    scrollYProgress,
    [0.15, 0.45, 0.5, 1],
    ["50vh", "0vh", "0vh", "-70vh"],
  );

  // Image zoom: grows from 100% to 115% while the section ENTERS (0 → 0.5),
  // then stays at 115% while it leaves (0.5 → 1): no change when exiting.
  const imageScale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [1, 1.15, 1.15],
  );

  // Image: fills its half. object-cover crops the photo (instead of
  // stretching it) so it covers the whole area, whatever the screen shape.
  // Phones: full width, half the height. lg and up: half the width, full height.
  // The frame (div) keeps the image's size and place; overflow-hidden cuts
  // off what grows outside it. So the photo zooms IN inside its half and
  // still ends exactly in the middle of the dots.
  const imageHalf = (
    <div className="h-1/2 w-full shrink-0 overflow-hidden lg:h-full lg:w-1/2">
      <motion.img
        src={image}
        alt={title}
        className="h-full w-full object-cover"
        style={isLg ? { scale: imageScale } : null}
      />
    </div>
  );

  // Text: the other half. justify-center centers it vertically.
  // shrink-0 (here and on the image frame): keeps both at exactly half.
  // Without it, when the text is taller than its half, flex "steals" space
  // from the image to make room for the text.
  // Phones: everything is sized from ONE font size on this div,
  // text-[min(3.7vw,2.1vh)]: it depends on the screen WIDTH (so lines don't
  // get too long) AND HEIGHT (so the whole block always fits in half the
  // screen). The children use "em" = "times this size", so they all grow
  // and shrink together. Spacing between them is in vh (grows with height).
  // pt-[min(7vw,7vh)]: room at the top for the sideways dots.
  // lg: brings back the desktop sizes.
  const textHalf = (
    <motion.div
      className={`flex h-1/2 shrink-0 flex-col justify-center px-8 pt-[min(7vw,7vh)] text-[min(3.7vw,2.1vh)] lg:h-full lg:w-1/2 lg:px-[8vw] lg:py-[10vh] lg:text-base ${reverse ? "text-white" : ""}`}
      style={isLg ? { y: textY } : null}
    >
      <p className="text-[1.1em] font-light italic lg:text-xl">
        {tags.map((tag, i) => (
          <Fragment key={tag}>
            {i > 0 && <span className="text-brand-red">—</span>}
            {tag}
          </Fragment>
        ))}
      </p>
      <h1 className="mt-[1.5vh] font-display text-[3.5em] leading-none lg:mt-[4vh] lg:text-[min(8vw,22vh)]">
        {title}
      </h1>
      <h2 className="mt-[1.5vh] text-[1.2em] leading-tight font-black uppercase lg:mt-[4vh] lg:text-3xl">
        {subtitle}
      </h2>
      <p className="mt-[1.5vh] text-[1em] leading-snug font-light lg:mt-[4vh] lg:max-w-xl lg:text-xl lg:leading-normal">
        {text}
      </p>
      {/* Button colours are the opposite of the background. */}
      <a
        href={link}
        target="_blank"
        className={`mt-[2.5vh] w-fit px-[2.5em] py-[0.3em] font-display text-[1.4em] lg:mt-[6vh] lg:px-16 lg:py-3 lg:text-2xl ${reverse ? "bg-white text-black" : "bg-black text-white"}`}
      >
        Acessar
      </a>
    </motion.div>
  );

  return (
    // lg and up: two halves side by side. Phones: one on top of the other.
    // Which half comes first depends on `reverse`.
    // data-slide: slide scrolling (src/useSlideScroll.js).
    // data-nav="dark" (reverse only): the navbar switches to light colours
    // over the black background.
    // z-[76]: above the fixed logo layer from the Introduction (z-75).
    <section
      data-slide
      data-nav={reverse ? "dark" : undefined}
      ref={sectionRef}
      className={`relative z-[76] flex h-screen flex-col overflow-hidden lg:flex-row ${reverse ? "bg-black" : "bg-white"}`}
    >
      {reverse ? textHalf : imageHalf}

      {/* Dots: exactly in the middle of the screen (left-1/2 top-1/2, then
          -translate-1/2 pulls them back by half their own size), which is where
          the two halves meet, so the image edge cuts through the middle of the dots.
          z-10 puts them on top of the image.
          hidden lg:block: only on lg and up; smaller screens show no dots. */}
      <img
        src={logoOriOroDots}
        alt=""
        className="pointer-events-none absolute top-1/2 left-1/2 z-10 hidden h-[min(30vh,30vw)] max-w-none -translate-x-1/2 -translate-y-1/2 lg:block"
      />

      {reverse ? imageHalf : textHalf}
    </section>
  );
}

export default ProjectCover;
