import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useIsLg } from "../useIsLg";

// The 4 areas of work. "\n" marks where the title breaks into two lines.
// The texts are placeholders: replace them with the real descriptions.
const PLACEHOLDER =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip";

const AREAS = [
  { title: "Articulação\ninstitucional", text: PLACEHOLDER },
  { title: "Pesquisa e\ndesenvolvimento", text: PLACEHOLDER },
  { title: "Design\nde serviços", text: PLACEHOLDER },
  { title: "Desenvolvimento\nde software", text: PLACEHOLDER },
];

// The two scroll effects, same idea as ProjectsCover: come in → reach the
// center (0) → stay → keep going the same way while leaving.
// input: moments of the scroll progress. output: how far the element is moved
// at those moments, in numbers only: "vh" (lg and up) or "vw" (phones) is added
// in Slide.
// fromStart: comes from above (phones: from the left), continues down (right).
const FROM_START = { input: [0.05, 0.4, 0.5, 1], output: [-10, 0, 0, 10] };
// fromEnd: comes from below (phones: from the right), continues up (left).
const FROM_END = { input: [0.15, 0.45, 0.5, 1], output: [50, 0, 0, -70] };
// Phones only: move ONLY while entering, then stay still (no exit movement).
// They take just the first two points of FROM_START ("come in → reach the
// center"); after the last point, useTransform keeps the last value (0), so
// the element stays in place until it leaves the screen.
// From the left (same distance as FROM_START):
const PHONE_FROM_LEFT = {
  input: FROM_START.input.slice(0, 2),
  output: FROM_START.output.slice(0, 2),
};
// From the right (its mirror):
const PHONE_FROM_RIGHT = {
  input: PHONE_FROM_LEFT.input,
  output: PHONE_FROM_LEFT.output.map((v) => -v),
};

// An element that moves with the scroll.
// - lg and up: everything in this section is on screen at the same time, so
//   all elements follow the SECTION's progress (sectionProgress) and move
//   vertically (y). That way a whole grid column moves together.
// - Phones: the section is several screens tall and the items appear one by
//   one, so each element follows ITS OWN progress (from when its top enters
//   the screen until its bottom leaves it) and moves horizontally (x).
// flipY: for elements turned upside down (rotate-180), whose movement is also
//   upside down; -v turns it back.
function Slide({ as: Component, lgEffect, phoneEffect, sectionProgress, flipY = false, ...props }) {
  const ref = useRef(null);
  const isLg = useIsLg();

  const { scrollYProgress: ownProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Hooks can't be called conditionally, so both versions are created and the
  // right one is picked below.
  const lgMove = useTransform(sectionProgress, lgEffect.input, lgEffect.output);
  const phoneMove = useTransform(ownProgress, phoneEffect.input, phoneEffect.output);

  // Add the unit: vh for moving vertically, vw for moving horizontally.
  const y = useTransform(lgMove, (v) => `${flipY ? -v : v}vh`);
  const x = useTransform(phoneMove, (v) => `${v}vw`);

  return <Component ref={ref} style={isLg ? { y } : { x }} {...props} />;
}

function Operation() {
  const sectionRef = useRef(null);

  // Progress of the whole section, used on lg and up (see Slide).
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  return (
    // z-[76]: above the fixed logo layer from the Introduction (z-75), like the
    // project sections. min-h-screen: at least one screen tall; on phones it
    // grows taller if the content needs more room.
    // Phones: flex-col stacks the title on top of the areas.
    // lg and up: lg:flex-row puts the vertical title on the left, areas on the right.
    // ref={sectionRef}: tells useScroll which element to measure. Without it,
    // scrollYProgress never changes and the title never moves.
    <section
      data-slide
      id="atuacao"
      ref={sectionRef}
      className="relative z-[76] flex min-h-screen flex-col gap-10 overflow-hidden bg-brand-red px-8 py-16 text-black lg:flex-row lg:items-center lg:gap-[8vw] lg:py-[2.5vh] lg:pr-[8vw] lg:pl-[6vw]"
    >
      {/* Phones: normal horizontal word.
          lg and up: [writing-mode:vertical-rl] turns the word sideways (reading
          top → bottom), and rotate-180 flips it so it reads bottom → top.
          text-[25vh]: font size tied to the screen height, so the word fills
          (almost) the whole height. */}

      {/* lg: same effect as the right grid column (from below). Phones: from the left. */}
      <Slide
        as={motion.h1}
        lgEffect={FROM_END}
        phoneEffect={PHONE_FROM_LEFT}
        sectionProgress={scrollYProgress}
        flipY
        className="font-display text-[min(22vw,16vh)] leading-none uppercase lg:rotate-180 lg:text-[26vh] lg:leading-[0.85] lg:[writing-mode:vertical-rl]"
      >
        Atuação
      </Slide>

      {/* Phones: one column. lg and up: 2 × 2 grid. */}
      <div className="grid flex-1 grid-cols-1 gap-x-[4vw] gap-y-12 lg:grid-cols-2 lg:gap-y-[10vh]">
        {/* index 0, 2 = left column on lg (from above) / items 1, 3 on phones
            (from the right). index 1, 3 = right column on lg (from below, like
            ATUAÇÃO) / items 2, 4 on phones (from the left). */}
        {AREAS.map((area, index) => (
          <Slide
            key={area.title}
            as={motion.div}
            lgEffect={index % 2 === 0 ? FROM_START : FROM_END}
            phoneEffect={index % 2 === 0 ? PHONE_FROM_RIGHT : PHONE_FROM_LEFT}
            sectionProgress={scrollYProgress}
          >
            {/* whitespace-pre-line: makes the "\n" in the title a line break. */}
            <h2 className="font-display text-[min(12vw,3.5rem)] leading-[0.95] whitespace-pre-line uppercase lg:text-[min(4vw,7vh)]">
              {area.title}
            </h2>
            <p className="mt-6 max-w-[24em] text-lg leading-relaxed font-light lg:mt-[4vh] lg:text-[min(1.3vw,2.4vh)]">
              {area.text}
            </p>
          </Slide>
        ))}
      </div>
    </section>
  );
}

export default Operation;
