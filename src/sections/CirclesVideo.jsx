import circlesVideo from "../assets/videos/orioro-circulos_v3.webm";

function CirclesVideo() {
  return (
    // h-screen: exactly one screen, like a slide.
    // data-slide: one scroll glides the page to this slide (or away from it)
    // and frames it on the whole screen. See src/useSlideScroll.js.
    // overflow-hidden crops the oversized ("cover") video to the screen.
    <section
      data-slide
      data-nav="dark"
      className="relative z-[60] h-screen overflow-hidden bg-black"
    >
      {/* Background video: autoplay only works when muted; playsInline keeps
          iPhones from forcing fullscreen. object-cover crops it to fill the screen. */}
      <video
        src={circlesVideo}
        autoPlay
        muted
        playsInline
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />
    </section>
  );
}

export default CirclesVideo;
