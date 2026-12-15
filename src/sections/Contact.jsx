import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useIsLg } from "../useIsLg";
import logoOriOroDots from "../assets/logos/orioro_logo_dots.svg";
// Brand icons (Font Awesome set from react-icons): only these 3 end up in the build.
import { FaInstagram, FaFacebookSquare, FaLinkedin} from "react-icons/fa";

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

// Social profiles shown under the email. TODO: replace "#" with the real URLs.
const SOCIAL_LINKS = [
  { name: "Instagram", href: "https://www.instagram.com/orioro.design/", Icon: FaInstagram },
  { name: "LinkedIn", href: "https://br.linkedin.com/company/orioro", Icon: FaLinkedin },
  { name: "Facebook", href: "https://www.facebook.com/orioro.design/", Icon: FaFacebookSquare },
];

// An element that moves with the scroll.
// - lg and up: everything in this section is on screen at the same time, so
//   all elements follow the SECTION's progress (sectionProgress) and move
//   vertically (y). That way a whole grid column moves together.
// - Phones: the section is several screens tall and the items appear one by
//   one, so each element follows ITS OWN progress (from when its top enters
//   the screen until its bottom leaves it) and moves horizontally (x).
// flipY: for elements turned upside down (rotate-180), whose movement is also
//   upside down; -v turns it back.
function Slide({
  as: Component,
  lgEffect,
  phoneEffect,
  sectionProgress,
  flipY = false,
  ...props
}) {
  const ref = useRef(null);
  const isLg = useIsLg();

  // Hooks can't be called conditionally, so both versions are created and the
  // right one is picked below.
  const lgMove = useTransform(sectionProgress, lgEffect.input, lgEffect.output);

  // Add the unit: vh for moving vertically, vw for moving horizontally.
  const y = useTransform(lgMove, (v) => `${flipY ? -v : v}vh`);

  return <Component ref={ref} style={isLg ? { y } : null} {...props} />;
}

function Contact() {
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
    // Phones: flex-col stacks the title on top of the text.
    // lg and up: lg:flex-row puts the vertical title on the left, text on the right.
    // ref={sectionRef}: tells useScroll which element to measure. Without it,
    // scrollYProgress never changes and the title never moves.
    <section
      data-slide
      id="contato"
      data-nav="dark"
      ref={sectionRef}
      className="relative z-[76] flex min-h-screen flex-col gap-10 overflow-hidden bg-black px-8 py-16 text-white lg:flex-row lg:items-center lg:gap-[8vw] lg:py-[2.5vh] lg:pr-[8vw] lg:pl-[6vw]"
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
        Contato
      </Slide>

      {/* The text block. flex-1 takes all the space to the right of CONTATO;
          lg:justify-end pushes the block to the right edge of that space
          (the section's lg:pr-[8vw] keeps a margin), like the mockup. Vertical
          centering comes from the section's lg:items-center. */}
      <div className="flex flex-1 lg:justify-end lg:mr-[10vw]">
        <Slide
          as={motion.div}
          lgEffect={FROM_END}
          phoneEffect={PHONE_FROM_RIGHT}
          sectionProgress={scrollYProgress}
        >
          <h4 className="font-display mt-12 text-[min(12vw,2.5rem)] leading-[0.95] lg:text-[min(3vw,5vh)] lg:mt-0">
            Fale com a gente
            {/* The dots work as a colon right after the text, on the same line:
                inline-block keeps them in the line of text; h-[0.55em] sizes
                them with the font (about the height of the lowercase letters);
                an image's bottom sits on the text's baseline, so they line up
                with the bottom of the letters. ml-[0.1em]: small gap. */}
            <img
              src={logoOriOroDots}
              alt=""
              className="ml-[0.1em] inline-block h-[0.55em] w-auto"
            />
          </h4>
          {/* mailto: clicking the address opens the visitor's email app. */}
          <a
            href="mailto:contato@orioro.design"
            className="mt-4 block text-lg leading-relaxed font-light hover:underline lg:mt-[3vh] lg:text-[min(1.3vw,2.4vh)]"
          >
            contato@orioro.design
          </a>
          {/* Social icons, in a row under the email (they slide in with it).
              The icons are drawn in currentColor: white like the section's
              text, brand red on hover. aria-label: the links have no visible
              text, so screen readers read the network's name.
              lg: sized with min(vw, vh) like the email, so the row scales
              with the slide. */}
          <div className="mt-6 flex gap-6 lg:mt-[4vh] lg:gap-[1.5vw]">
            {SOCIAL_LINKS.map(({ name, href, Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                className="transition-colors hover:text-brand-red"
              >
                <Icon className="h-7 w-7 lg:h-[min(2vw,3.6vh)] lg:w-[min(2vw,3.6vh)]" />
              </a>
            ))}
          </div>
        </Slide>
      </div>
    </section>
  );
}

export default Contact;
