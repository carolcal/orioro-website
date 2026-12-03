import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import logoOriOroDots from "../assets/logos/orioro_logo_dots.svg";
import { useIsLg } from "../useIsLg";

function ProjectsCover() {
  const sectionRef = useRef(null);

  // ONE progress for the whole life of this section on screen.
  // offset: [when progress is 0, when progress is 1], each one written as
  // "<point of the section> <point of the screen>":
  //   "start end" → the section's TOP touches the screen's BOTTOM (starts entering)
  //   "end start" → the section's BOTTOM touches the screen's TOP (fully gone)
  // So: 0 = starts entering, 0.5 = fills the whole screen,
  //     1 = gone (RedusProjectCover fills the screen).
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  // lg and up the items are in a row → they move vertically (y, in vh).
  // Phones: they are stacked → they move horizontally (x, in vw).
  const isLg = useIsLg();

  // Same idea as textOpacity in NegativeVideo: come in → reach the center (0)
  // → stay → keep going the same way while leaving.
  // Numbers only: "vh" (lg and up) or "vw" (phones) is added below.
  // First word: comes from above (phones: from the left), continues down (right).
  const firstWord = useTransform(
    scrollYProgress,
    [0.05, 0.4, 0.5, 1],
    [-30, 0, 0, 30],
  );
  // Dots: come from below (phones: from the right), continue up (left).
  const dots = useTransform(
    scrollYProgress,
    [0.05, 0.35, 0.5, 1],
    [30, 0, 0, -20],
  );
  // Second word: comes from below (phones: from the right), continues up (left).
  const secondWord = useTransform(
    scrollYProgress,
    [0.15, 0.45, 0.5, 1],
    [50, 0, 0, -70],
  );

  // Add the unit: vh for moving vertically, vw for moving horizontally.
  const firstWordY = useTransform(firstWord, (v) => `${v}vh`);
  const firstWordX = useTransform(firstWord, (v) => `${v}vw`);
  const dotsY = useTransform(dots, (v) => `${v}vh`);
  const dotsX = useTransform(dots, (v) => `${v}vw`);
  const secondWordY = useTransform(secondWord, (v) => `${v}vh`);
  const secondWordX = useTransform(secondWord, (v) => `${v}vw`);

  return (
    // z-[76]: above the fixed logo layer from the Introduction (z-75).
    // bg-white makes this an opaque sheet, so as it scrolls up over the screen
    // it covers the little dots at the top: they "disappear" behind it.
    // flex items-center: centers the title vertically in the screen.
    // overflow-hidden: while the words are still far up/down, the parts outside
    // this white section are cut off (so NOSSOS doesn't show over the video).
    <section
      id="projetos"
      ref={sectionRef}
      className="relative z-[76] flex h-screen items-center overflow-hidden bg-white px-6"
    >
      {/* Phones (below lg): flex-col stacks NOSSOS / dots / PROJETOS on top of
          each other, centered. Each word has the whole width, so the font is
          bigger: text-[min(20vw,12vh)] (12vh cap so the 3 items fit short screens).
          lg and up: lg:flex-row puts them in one row. lg:flex-1 makes both words
          take the same space, so the dots stay exactly in the middle of the
          screen; text-right / text-left make the words hug the dots.
          All sizes are in "em" of the font size, so everything scales together. */}
      <div className="flex w-full flex-col items-center gap-[0.4em] font-display text-[min(20vw,12vh)] leading-none text-black uppercase lg:flex-row lg:gap-[0.6em] lg:text-[min(10vw,18vh)]">
        <motion.h1
          className="lg:flex-1 lg:text-right"
          style={isLg ? { y: firstWordY } : { x: firstWordX }}
        >
          Nossos
        </motion.h1>
        <motion.img
          src={logoOriOroDots}
          alt=""
          // Phones: rotate-90 turns the dots sideways (":" becomes "··").
          // Rotating doesn't change the space the image takes in the layout
          // (still 1.3em tall), so -my-[0.38em] removes the extra empty space
          // above and below. lg and up: no rotation, no negative margin.
          className="h-[1.3em] max-w-none -my-[0.38em] rotate-90 lg:my-0 lg:rotate-0"
          style={isLg ? { y: dotsY } : { x: dotsX }}
        />
        <motion.h1
          className="lg:flex-1 lg:text-left"
          style={isLg ? { y: secondWordY } : { x: secondWordX }}
        >
          Projetos
        </motion.h1>
      </div>
    </section>
  );
}

export default ProjectsCover;
