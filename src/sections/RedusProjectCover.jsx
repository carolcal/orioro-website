import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import logoOriOroDots from "../assets/logos/orioro_logo_dots.svg";
import redusCover from "../assets/images/covers/redus_cover.png";

function RedusProjectCover() {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const redusDescription = useTransform(
    scrollYProgress,
    [0.15, 0.45, 0.5, 1],
    ["50vh", "0vh", "0vh", "-70vh"],
  );

  // Image zoom: grows from 100% to 115% while the section ENTERS (0 → 0.5),
  // then stays at 115% while it leaves (0.5 → 1): no change when exiting.
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.15, 1.15]);

  return (
    // md and up: two halves side by side (image | text).
    // Phones: image on top, text below.
    <section
      ref={sectionRef}
      className="relative z-[76] flex h-screen flex-col overflow-hidden bg-white md:flex-row"
    >
      {/* Image: fills its half. object-cover crops the photo (instead of
          stretching it) so it covers the whole area, whatever the screen shape.
          Phones: full width, top half. md and up: left half, full height. */}
      {/* The frame (div) keeps the image's size and place; overflow-hidden cuts
          off what grows outside it. So the photo zooms IN inside its half and
          still ends exactly in the middle of the dots. */}
      <div className="h-1/2 w-full overflow-hidden md:h-full md:w-1/2">
        <motion.img
          src={redusCover}
          alt="ReDUS"
          className="h-full w-full object-cover"
          style={{ scale: imageScale }}
        />
      </div>

      {/* Dots: exactly in the middle of the screen (left-1/2 top-1/2, then
          -translate-1/2 pulls them back by half their own size), which is where
          the image ends, so the image edge cuts through the middle of the dots.
          z-10 puts them on top of the image.
          Phones: rotate-90 lays them sideways, on the line between image and text. */}
      <img
        src={logoOriOroDots}
        alt=""
        className="pointer-events-none absolute top-1/2 left-1/2 z-10 h-[min(30vh,30vw)] max-w-none -translate-x-1/2 -translate-y-1/2 rotate-90 md:rotate-0"
      />

      {/* Text: the other half. justify-center centers it vertically. */}
      <motion.div className="flex h-1/2 flex-col justify-center px-8 md:h-full md:w-1/2 md:px-[8vw]" style={{ y: redusDescription }}>
        <p className="text-lg font-light italic md:text-2xl">
          Desenvolvimento urbano
          <span className="text-brand-red">—</span>
          Sustentabilidade
        </p>
        <h1 className="mt-[4vh] font-display text-[min(20vw,12vh)] leading-none md:text-[min(10vw,22vh)]">
          ReDUS
        </h1>
        <h2 className="mt-[4vh] text-xl font-black uppercase md:text-3xl">
          Rede de Desenvolvimento
          <br />
          Urbano Sustentável.
        </h2>
        <p className="mt-[4vh] max-w-xl text-base font-light md:text-xl">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
          tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
          veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
          commodo consequat.
        </p>
        <a
          href="#"
          className="mt-[6vh] w-fit bg-black px-16 py-3 font-display text-2xl text-white"
        >
          Ver mais
        </a>
      </motion.div>
    </section>
  );
}

export default RedusProjectCover;
