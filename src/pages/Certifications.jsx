import PageLayout from "../components/layout/PageLayout.jsx";
import CertificationsHero from "../components/certifications/CertificationsHero.jsx";
import CertificateGrid from "../components/certifications/CertificateGrid.jsx";
import CertificationsCta from "../components/certifications/CertificationsCta.jsx";

export default function Certifications() {
  return (
    <PageLayout>
      <div className="space-y-10">
        <CertificationsHero />
        <CertificateGrid />
        <CertificationsCta />
      </div>
    </PageLayout>
  );
}