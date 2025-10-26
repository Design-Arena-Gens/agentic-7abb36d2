import Container from "@/components/Container";
import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Contact | DesignHub Studio",
  description: "Contact web design agency Warangal, digital marketing contact.",
};

export default function ContactPage() {
  return (
    <div>
      <Container className="py-20">
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-white">Let’s Talk About Your Next Project</h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-300">We’ll respond within 24 hours — with ideas, not templates.</p>
        <ContactForm />

        <div className="mt-10 text-sm text-zinc-600 dark:text-zinc-300">
          <div className="flex flex-wrap items-center gap-3">
            <a href="https://wa.me/0000000000" className="rounded-full border border-zinc-300 px-4 py-2 dark:border-zinc-700">WhatsApp</a>
            <a href="mailto:hello@designhubstudio.in" className="rounded-full border border-zinc-300 px-4 py-2 dark:border-zinc-700">hello@designhubstudio.in</a>
            <a href="https://www.linkedin.com" className="rounded-full border border-zinc-300 px-4 py-2 dark:border-zinc-700">LinkedIn</a>
            <a href="https://www.instagram.com" className="rounded-full border border-zinc-300 px-4 py-2 dark:border-zinc-700">Instagram</a>
          </div>
        </div>
      </Container>
    </div>
  );
}
