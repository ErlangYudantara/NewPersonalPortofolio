import Background from "./Background.jsx";
import Navbar from "./Navbar.jsx";
import BottomTabBar from "./BottomTabBar.jsx";
import Footer from "./Footer.jsx";

export default function PageLayout({ children }) {
  return (
    <>
      <Background />
      <div className="overflow-x-clip">
        <div className="mx-auto max-w-[1200px] px-4 pb-28 pt-4 sm:px-6 md:pb-0">
          <Navbar />
          <main className="mt-4">{children}</main>
          <Footer />
        </div>
      </div>
      <BottomTabBar />
    </>
  );
}