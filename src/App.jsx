import { BrowserRouter, Routes, Route } from "react-router-dom";
import { MotionConfig } from "motion/react";
import { MusicProvider } from "./context/MusicProvider.jsx";
import RippleCursor from "./components/animation/RippleCursor.jsx";
import IntroScreen from "./components/animation/IntroScreen.jsx";
import SmoothScroll from "./components/animation/SmoothScroll.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Projects from "./pages/Projects.jsx";
import Certifications from "./pages/Certifications.jsx";
import Contact from "./pages/Contact.jsx";
import ComingSoon from "./pages/ComingSoon.jsx";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <RippleCursor />
      <MusicProvider>
        <IntroScreen>
          <BrowserRouter>
            <SmoothScroll>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/certifications" element={<Certifications />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<ComingSoon />} />
              </Routes>
            </SmoothScroll>
          </BrowserRouter>
        </IntroScreen>
      </MusicProvider>
    </MotionConfig>
  );
}