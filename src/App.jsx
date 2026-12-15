import Navbar from "./components/Navbar";
import Home from "./sections/Home";
import Introduction from "./sections/Introduction";
import NegativeVideo from "./sections/NegativeVideo";
import CirclesVideo from "./sections/CirclesVideo";
import ProjectsCover from "./sections/ProjectsCover";
import ReDUSProjectCover from "./sections/ReDUSProjectCover";
import GeoReDUSProjectCover from "./sections/GeoReDUSProjectCover";
import CNPSAProjectCover from "./sections/CNPSAProjectCover";
import Operation from "./sections/Operation";
import Partners from "./sections/Partners"
import Contact from "./sections/Contact"
import { useSlideScroll } from "./useSlideScroll";

function App() {
  // CirclesVideo → Contact: one scroll glides to the next slide (see useSlideScroll.js).
  useSlideScroll();

  return (
    <>
      <Navbar />
      <Home />
      <Introduction />
      <NegativeVideo />
      <CirclesVideo />
      <ProjectsCover />
      <ReDUSProjectCover />
      <GeoReDUSProjectCover />
      <CNPSAProjectCover />
      <Operation />
      <Partners />
      <Contact />
    </>
  );
}
export default App;
