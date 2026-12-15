import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

// The menu items. id = the id of the section each one scrolls to
// (set on the <section> of each file in src/sections).
const ITEMS = [
  { label: "Início", id: "home" },
  { label: "Projetos", id: "projetos" },
  { label: "Atuação", id: "atuacao" },
  { label: "Parceiros", id: "parceiros" },
  { label: "Contato", id: "contato" },
];

// The z-index that decides who is on top: the element's own, or the one of the
// nearest parent that has one (e.g. the sticky video screen → its section, z-60).
function layer(el) {
  for (let node = el; node && node !== document.body; node = node.parentElement) {
    const z = parseInt(getComputedStyle(node).zIndex, 10);
    if (!Number.isNaN(z)) return z;
  }
  return 0;
}

// Is the part of the page behind this point dark?
// The dark parts of the page are marked with data-nav="dark" (the videos,
// GeoReDUS, Contato). data-nav="light" marks light layers that cover dark ones
// (the Introduction's white layer, which sits over the first video).
// Of all the marked areas under the point, the one on top (highest z-index)
// wins. Not over any marked area → light (the page is white/red there).
function isDarkAt(x, y) {
  let top = null;
  let topLayer = -Infinity;
  for (const el of document.querySelectorAll("[data-nav]")) {
    const r = el.getBoundingClientRect();
    if (x < r.left || x > r.right || y < r.top || y > r.bottom) continue;
    const z = layer(el);
    // >=: on a tie, the one later in the page wins (it's painted on top).
    if (z >= topLayer) {
      top = el;
      topLayer = z;
    }
  }
  return top?.dataset.nav === "dark";
}

function Navbar() {
  // Phones: is the full-screen menu open?
  const [open, setOpen] = useState(false);

  // The menu's words (and the hamburger, last). Each one gets its own color:
  // black by default, white only when what is behind IT is dark.
  const itemRefs = useRef([]);
  const [dark, setDark] = useState([]);

  useEffect(() => {
    // Check the center of each word; runs on every scroll and resize.
    const update = () => {
      const next = itemRefs.current.map((el) => {
        if (!el) return false;
        const r = el.getBoundingClientRect();
        return isDarkAt(r.left + r.width / 2, r.top + r.height / 2);
      });
      // Only re-render when a color actually changed.
      setDark((prev) => (prev.join() === next.join() ? prev : next));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  // black / white, with a short fade between them.
  const colorOf = (i) =>
    `transition-colors duration-300 ${dark[i] ? "text-white" : "text-black"}`;
  const HAMBURGER = ITEMS.length; // index of the hamburger in itemRefs

  // While the phone menu is open, the page behind it can't scroll.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Fixed at the top, above everything (z-[90]: the Home logo is z-80).
          No background: only the words show over the page.
          Color: each word is black, and turns white over the dark parts of the
          page (see isDarkAt above).
          pointer-events-none: the empty parts of this strip don't block clicks
          on the page; only the links/button (pointer-events-auto) are clickable. */}
      <nav className="pointer-events-none fixed inset-x-0 top-0 z-[90] px-6 pt-6 lg:px-[4.5vw] lg:pt-8">
        {/* lg and up: the 4 words in one row. justify-between spreads them:
            first at the left edge, last at the right edge, equal space between. */}
        <ul className="hidden justify-between text-sm lg:flex">
          {ITEMS.map((item, i) => (
            <li key={item.id}>
              {/* href="#id": the browser scrolls to the section with that id
                  (smoothly, see scroll-behavior in index.css). */}
              <a
                ref={(el) => (itemRefs.current[i] = el)}
                href={`#${item.id}`}
                className={`pointer-events-auto hover:underline ${colorOf(i)}`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Phones: hamburger button (3 lines) at the top right. */}
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Abrir menu"
          aria-expanded={open}
          ref={(el) => (itemRefs.current[HAMBURGER] = el)}
          className={`pointer-events-auto ml-auto flex h-8 w-8 flex-col justify-center gap-[6px] lg:hidden ${colorOf(HAMBURGER)}`}
        >
          {/* bg-current: the lines take the button's text color (black/white). */}
          <span className="h-[2px] w-full bg-current" />
          <span className="h-[2px] w-full bg-current" />
          <span className="h-[2px] w-full bg-current" />
        </button>
      </nav>

      {/* Phones: the full-screen menu. AnimatePresence lets it fade OUT too
          (without it, it would just disappear when closed).
          z-[95]: above the hamburger. Always black with white text. */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[95] flex flex-col items-center justify-center bg-black text-white lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Close button: same place as the hamburger. */}
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fechar menu"
              className="absolute top-6 right-6 h-8 w-8 text-4xl leading-none"
            >
              ×
            </button>

            <ul className="flex flex-col items-center gap-8 font-display text-[min(14vw,4rem)] leading-none uppercase">
              {ITEMS.map((item) => (
                <li key={item.id}>
                  {/* Clicking closes the menu; the href does the scrolling. */}
                  <a href={`#${item.id}`} onClick={() => setOpen(false)}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;
