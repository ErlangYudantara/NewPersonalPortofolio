import PageLayout from "../components/layout/PageLayout.jsx";
import Button from "../components/ui/Button.jsx";

export default function ComingSoon() {
  return (
    <PageLayout>
      <div className="flex min-h-[50vh] flex-col items-center justify-center rounded-[32px] border border-line bg-card/95 p-10 text-center">
        <h1 className="text-3xl font-bold tracking-tight">This page isn't ready yet</h1>
        <p className="mt-3 text-muted">I'm still building it. Check back soon.</p>
        <Button to="/" className="mt-6">Back to home</Button>
      </div>
    </PageLayout>
  );
}