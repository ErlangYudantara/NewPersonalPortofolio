import SectionHeading from "../ui/SectionHeading.jsx";
import SkillCard from "./SkillCard.jsx";
import GitHubContributions from "./GitHubContributions.jsx";
import { skillGroups } from "../../data/skills.js";

export default function SkillsSection() {
  return (
    <section>
      <SectionHeading eyebrow="WHAT I DO" title="Skills & Expertise" />
      <div className="mt-8 grid gap-4 lg:grid-cols-3">
        {skillGroups.map((group, i) => (
          <SkillCard
            key={group.id}
            group={group}
            delay={i * 0.12}
            className={i === 0 ? "lg:col-span-2" : ""}
          />
        ))}
      </div>
      <GitHubContributions />
    </section>
  );
}