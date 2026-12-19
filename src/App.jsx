import { MotionConfig } from "motion/react";
import SmoothScroll from "./components/animation/SmoothScroll.jsx";
import Home from "./pages/Home.jsx";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <Home />
      </SmoothScroll>
    </MotionConfig>
  );
}