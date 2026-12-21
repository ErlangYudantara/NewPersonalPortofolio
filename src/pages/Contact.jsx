import { useRef } from "react";
import PageLayout from "../components/layout/PageLayout.jsx";
import ContactHero from "../components/contact/ContactHero.jsx";
import ConversationCard from "../components/contact/ConversationCard.jsx";
import SocialLinks from "../components/home/SocialLinks.jsx";
import ProfileCard from "../components/home/ProfileCard.jsx";
import { profile } from "../data/profile.js";

export default function Contact() {
  const formRef = useRef(null);

  const writeMessage = () => {
    const field = formRef.current?.querySelector("[data-first-field]");
    if (!field) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    field.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
    field.focus({ preventScroll: true });
  };

  return (
    <PageLayout>
      <div className="space-y-10">
        <ContactHero onWrite={writeMessage} />

        <div className="grid items-start gap-4 lg:grid-cols-[1fr_288px]">
          <ConversationCard formRef={formRef} />
          <div className="space-y-4">
            <SocialLinks />
            <ProfileCard
              photo="/fotoabout.jpg"
              title={profile.email}
              subtitle="Open to work · Web"
              className="min-h-[380px]"
            />
          </div>
        </div>
      </div>
    </PageLayout>
  );
}