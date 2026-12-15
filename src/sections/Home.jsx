import { motion, useScroll, useTransform } from "motion/react";
import logoOriOro from "../assets/logos/orioro_logo.svg";
import { HOME_FADE_OUT } from "../scroll";

function Home() {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, HOME_FADE_OUT, [1, 0]);

  return (
    <section id="home">
      {/* Fixed in the center of the screen: it never moves, only fades with scroll.
          z-[80]: above the Introduction's white layer (z-70).
          Scroll fade lives on the wrapper so it doesn't clash with the img's entrance animation */}
      <motion.div
        className="pointer-events-none fixed inset-0 z-[80] flex items-center justify-center"
        style={{ opacity }}
      >
        <motion.img
          src={logoOriOro}
          alt="OriOro"
          // Size comes from the screen width (85% of it, capped at 1280px),
          // so it fits on phones and desktops. The entrance keeps the same
          // 4→5 growth ratio as before (0.8 → 1).
          className="w-[85vw] max-w-[1280px]"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
      </motion.div>

      {/* First screen stays empty behind the logo */}
      <section className="h-screen" />
    </section>
  );
}
export default Home;
