import PageLayout from "../components/layout/PageLayout.jsx";
import AboutHero from "../components/about/AboutHero.jsx";
import ProfileCard from "../components/home/ProfileCard.jsx";
import SkillsSection from "../components/about/SkillsSection.jsx";
import JourneySection from "../components/about/JourneySection.jsx";

import { profile } from "../data/profile.js";

export default function About() {
  return (
    <PageLayout>
      <div className="space-y-16">
        <div className="grid gap-4 lg:grid-cols-[1fr_288px]">
          <AboutHero />
          {/* Ganti dengan foto barumu, misalnya "/foto-about.jpg" di folder public */}
          <ProfileCard photo="/fotoabout.jpg" title={profile.email} subtitle="Open to work · Web" />
        </div>
        <SkillsSection />
        <JourneySection />
      </div>
    </PageLayout>
  );
}