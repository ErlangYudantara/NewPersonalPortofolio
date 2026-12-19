import Button from "../ui/Button.jsx";

export default function ContactCta() {
  return (
    <div
      id="contact"
      className="scroll-mt-28 flex flex-col justify-center rounded-[32px] border border-line bg-gradient-to-r from-indigo-900/80 via-indigo-950 to-indigo-950 p-8 md:p-11 light:from-indigo-200 light:via-indigo-100 light:to-indigo-50"
    >
      <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
        Let's build something great together
      </h2>
      <p className="mt-4 text-muted light:text-indigo-950/80">
        Have a project in mind or just want to say hi? My inbox is always open.
      </p>
      <Button href="mailto:email@kamu.com" className="mt-6 w-fit">Get in touch</Button>
    </div>
  );
}