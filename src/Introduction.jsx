import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import logoOriOroDots from './assets/orioro_logo_dots.svg'
import logoOriOroName from './assets/orioro_logo_name.svg'
import { INTRO_FADE_IN, INTRO_NAME_FADE_IN, INTRO_TEXT_FADE_IN } from './scroll'

function Introduction() {
  const { scrollY } = useScroll()
  const dotsOpacity = useTransform(scrollY, INTRO_FADE_IN, [0, 1])
  const nameOpacity = useTransform(scrollY, INTRO_NAME_FADE_IN, [0, 1])
  const textOpacity = useTransform(scrollY, INTRO_TEXT_FADE_IN, [0, 1])

  // Slide up at the end: progress 0 when the bottom of this section reaches the
  // bottom of the screen, 1 when it reaches the top (one screen of scrolling).
  // NegativeVideo is pinned underneath during exactly this screen.
  const sectionRef = useRef(null)
  const { scrollYProgress: exitProgress } = useScroll({
    target: sectionRef,
    offset: ['end end', 'end start'],
  })
  const y = useTransform(exitProgress, [0, 1], ['0vh', '-100vh'])

  return (
    <>
      {/* Fixed full screen: logo, then the intro text below it.
          bg-white + z-[70]: an opaque layer ON TOP of NegativeVideo (z-60), so the
          video is hidden underneath until this layer slides up (y) and away. */}
      <motion.div
        className="pointer-events-none fixed inset-0 z-[70] flex flex-col items-center bg-white px-6 pt-6 text-center"
        style={{ y }}
      >
        {/* Both images share the same grid cell, so they are superimposed; the
            name (later in the markup) sits on top of the dots.
            The name is centered on screen; the wrapper takes the name's size, and the
            dots are absolutely positioned inside it. The gap between "ori" and "oro"
            is centered at x≈222 of 508 in the name SVG (43.76%), so the dots' center
            goes at left: 43.76% of the name's width. Works at any name size. */}
        <div className="relative">
          <motion.img
            src={logoOriOroName}
            alt="OriOro"
            className="h-18"
            style={{ opacity: nameOpacity }}
          />
          <motion.img
            src={logoOriOroDots}
            alt=""
            className="absolute top-1/2 left-[43.76%] h-12 -translate-x-1/2 -translate-y-1/2"
            style={{ opacity: dotsOpacity }}
          />
        </div>

        {/* flex-1 fills all the space below the logo; justify-center centers the text in it */}
        <motion.div
          className="flex flex-1 flex-col justify-center pb-6"
          style={{ opacity: textOpacity }}
        >
          <h5 className="text-3xl font-light md:text-5xl mb-5">tecnologia para o</h5>
          <h1 className="mt-6 font-display text-[11vw] leading-none uppercase mt-10 mb-8">
            Interesse Público
          </h1>
          <p className="mx-auto mt-12 max-w-3xl text-lg md:text-2xl">
            Apoiamos governos e organizações da sociedade civil no
            desenvolvimento de tecnologias de interesse público.
          </p>
        </motion.div>
      </motion.div>

      {/* Scroll room for the intro sequence (its last screen is the slide-up) */}
      <section ref={sectionRef} className="h-[200vh]" />
    </>
  )
}
export default Introduction
