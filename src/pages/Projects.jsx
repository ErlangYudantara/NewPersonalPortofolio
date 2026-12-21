import PageLayout from "../components/layout/PageLayout.jsx";
import ProjectsHero from "../components/projects/ProjectsHero.jsx";
import ProjectGrid from "../components/projects/ProjectGrid.jsx";
import ProjectsCta from "../components/projects/ProjectsCta.jsx";

export default function Projects() {
  return (
    <PageLayout>
      <div className="space-y-10">
        <ProjectsHero />
        <ProjectGrid />
        <ProjectsCta />
      </div>
    </PageLayout>
  );
}