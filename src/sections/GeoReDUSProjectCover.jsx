import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import logoOriOroDots from "../assets/logos/orioro_logo_dots.svg";
import georedusCover from "../assets/images/covers/georedus_cover.png";

function GeoReDUSProjectCover() {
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
  const imageScale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [1, 1.15, 1.15],
  );

  return (
    // lg and up: two halves side by side (image | text).
    // Phones: image on top, text below.
    <section
      data-nav="dark"
      ref={sectionRef}
      className="relative z-[76] flex h-screen flex-col overflow-hidden bg-black lg:flex-row"
    >
      {/* Text: the other half. justify-center centers it vertically.
          shrink-0 (here and on the image frame): keeps both at exactly half.
          Without it, when the text is taller than its half, flex "steals" space
          from the image to make room for the text.
          Phones: everything is sized from ONE font size on this div,
          text-[min(3.7vw,2.1vh)]: it depends on the screen WIDTH (so lines don't
          get too long) AND HEIGHT (so the whole block always fits in half the
          screen). The children use "em" = "times this size", so they all grow
          and shrink together. Spacing between them is in vh (grows with height).
          pt-[min(7vw,7vh)]: room at the top for the sideways dots.
          lg: brings back the desktop sizes. */}
      <motion.div
        className="flex h-1/2 shrink-0 flex-col justify-center px-8 pt-[min(7vw,7vh)] text-[min(3.7vw,2.1vh)] lg:h-full lg:w-1/2 lg:px-[8vw] lg:py-[10vh] lg:text-base text-white"
        style={{ y: redusDescription }}
      >
        <p className="text-[1.1em] font-light italic lg:text-xl">
          Dados Públicos
          <span className="text-brand-red">—</span>
          Políticas Públicas
          <span className="text-brand-red">—</span>
          Open source
        </p>
        <h1 className="mt-[1.5vh] font-display text-[3.5em] leading-none lg:mt-[4vh] lg:text-[min(8vw,22vh)]">
          GeoReDUS
        </h1>
        <h2 className="mt-[1.5vh] text-[1.2em] leading-tight font-black uppercase lg:mt-[4vh] lg:text-3xl">
          Dados georeferenciados para os 5.760 municipios brasileiros!
        </h2>
        <p className="mt-[1.5vh] text-[1em] leading-snug font-light lg:mt-[4vh] lg:max-w-xl lg:text-xl lg:leading-normal">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud exercitation ullamco laboris nisi ut
          aliquip ex ea commodo consequat.
        </p>
        <a
          href="https://www.redus.org.br/georedus?v=v0"
          target="_blank"
          className="mt-[2.5vh] w-fit bg-white px-[2.5em] py-[0.3em] font-display text-[1.4em] text-black lg:mt-[6vh] lg:px-16 lg:py-3 lg:text-2xl"
        >
          Acessar
        </a>
      </motion.div>

      {/* Dots: exactly in the middle of the screen (left-1/2 top-1/2, then
          -translate-1/2 pulls them back by half their own size), which is where
          the image ends, so the image edge cuts through the middle of the dots.
          z-10 puts them on top of the image.
          Phones: rotate-90 lays them sideways, on the line between image and text. */}
      <img
        src={logoOriOroDots}
        alt=""
        className="pointer-events-none absolute top-1/2 left-1/2 z-10 h-[min(30vh,30vw)] max-w-none -translate-x-1/2 -translate-y-1/2 rotate-90 lg:rotate-0"
      />

      {/* Image: fills its half. object-cover crops the photo (instead of
          stretching it) so it covers the whole area, whatever the screen shape.
          Phones: full width, top half. lg and up: left half, full height. */}
      {/* The frame (div) keeps the image's size and place; overflow-hidden cuts
          off what grows outside it. So the photo zooms IN inside its half and
          still ends exactly in the middle of the dots. */}
      <div className="h-1/2 w-full shrink-0 overflow-hidden lg:h-full lg:w-1/2">
        <motion.img
          src={georedusCover}
          alt="ReDUS"
          className="h-full w-full object-cover"
          style={{ scale: imageScale }}
        />
      </div>
    </section>
  );
}

export default GeoReDUSProjectCover;
