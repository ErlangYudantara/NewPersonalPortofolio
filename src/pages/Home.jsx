import Background from "../components/layout/Background.jsx";
import Navbar from "../components/layout/Navbar.jsx";
import BottomTabBar from "../components/layout/BottomTabBar.jsx";
import Footer from "../components/layout/Footer.jsx";
import Hero from "../components/home/Hero.jsx";
import ProfileCard from "../components/home/ProfileCard.jsx";
import FeaturedProjects from "../components/home/FeaturedProjects.jsx";
import ContactCta from "../components/home/ContactCta.jsx";
import SocialLinks from "../components/home/SocialLinks.jsx";

export default function Home() {
  return (
    <>
      <Background />
      <div id="home" className="mx-auto max-w-[1200px] px-4 pb-28 pt-4 sm:px-6 md:pb-0">
        <Navbar active="Home" />

        <main className="mt-4 space-y-16">
          <div className="grid gap-4 lg:grid-cols-[1fr_288px]">
            <Hero />
            <ProfileCard photo="/fotohome.jpg" />
          </div>

          <FeaturedProjects />

          <div className="grid gap-4 lg:grid-cols-[1fr_288px]">
            <ContactCta />
            <SocialLinks />
          </div>
        </main>

        <Footer />
      </div>

      <BottomTabBar active="Home" />
    </>
  );
}