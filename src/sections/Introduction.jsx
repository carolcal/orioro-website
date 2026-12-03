import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import logoOriOroDots from '../assets/logos/orioro_logo_dots.svg'
import logoOri from '../assets/logos/logo_ori.svg'
import logoOro from '../assets/logos/logo_oro.svg'
import { INTRO_FADE_IN, INTRO_NAME_FADE_IN, INTRO_TEXT_FADE_IN } from '../scroll'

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
        data-nav="light"
        className="pointer-events-none fixed inset-0 z-[70] flex flex-col items-center bg-white px-6 pt-6 text-center"
        style={{ y }}
      >
        {/* Empty space with the logo row's height: the logo itself lives in its
            own layer below (so the dots can stay put), this keeps the text in place. */}
        <div className="h-[1em] text-[min(72px,10vw)]" />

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

      {/* Logo layer, separate from the white layer above and on top of everything
          (z-[75], above NegativeVideo too). Same padding as the white layer, so the
          logo sits in exactly the same spot.
          "ori" and "oro" slide up with the Introduction (same y), but the DOTS have
          no y: they stay fixed in the same place on screen during NegativeVideo. */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-[75] flex flex-col items-center px-6 pt-6 mt-15">
        {/* Three columns: [ ori | dots | oro ].
            The two side columns are equal (1fr each), so the dots always sit
            exactly at the center of the screen, whatever the widths of the words.
            "ori" hugs the dots from the left (justify-self-end), "oro" from the
            right (justify-self-start).
            Same scale everywhere: ALL sizes are in "em" of one font size,
            text-[min(72px,10vw)] (72px on big screens, 10% of the screen width on
            phones). So the whole logo shrinks as one piece and ori/oro always keep
            the same height. max-w-none stops the browser from squeezing one word
            more than the other when space is tight.
            Proportions (from the desktop design): words 72px, dots 32px, gap 32px. */}
        <div className="grid w-full grid-cols-[1fr_auto_1fr] items-center gap-[0.444em] text-[min(72px,10vw)]">
          <motion.img
            src={logoOri}
            alt="Ori"
            className="h-[1em] max-w-none justify-self-end"
            style={{ opacity: nameOpacity, y }}
          />
          <motion.img
            src={logoOriOroDots}
            alt=""
            className="h-[0.5em] max-w-none"
            style={{ opacity: dotsOpacity }}
          />
          <motion.img
            src={logoOro}
            alt="Oro"
            className="h-[1em] max-w-none justify-self-start"
            style={{ opacity: nameOpacity, y }}
          />
        </div>
      </div>

      {/* Scroll room for the intro sequence (its last screen is the slide-up) */}
      <section ref={sectionRef} className="h-[200vh]" />
    </>
  )
}
export default Introduction
