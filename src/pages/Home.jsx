import PageLayout from "../components/layout/PageLayout.jsx";
import Hero from "../components/home/Hero.jsx";
import ProfileCard from "../components/home/ProfileCard.jsx";
import FeaturedProjects from "../components/home/FeaturedProjects.jsx";
import ContactCta from "../components/home/ContactCta.jsx";
import MusicPlayer from "../components/home/MusicPlayer.jsx";
import SocialLinks from "../components/home/SocialLinks.jsx";

export default function Home() {
  return (
    <PageLayout>
      <div className="space-y-16">
        <div className="grid gap-4 lg:grid-cols-[1fr_288px]">
          <Hero />
          <ProfileCard photo="/fotohome.jpg" />
        </div>

        <FeaturedProjects />

        <div className="grid gap-4 lg:grid-cols-[1fr_288px]">
          <div className="flex flex-col gap-4">
            <ContactCta />
            <MusicPlayer />
          </div>
          <SocialLinks />
        </div>
      </div>
    </PageLayout>
  );
}