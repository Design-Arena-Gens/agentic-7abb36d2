import Container from "@/components/Container";

export const metadata = {
  title: "About | DesignHub Studio",
  description:
    "About digital marketing company India and AI marketing team Warangal. Learn how DesignHub Studio blends AI, design, and strategy.",
};

export default function AboutPage() {
  return (
    <div>
      <Container className="py-20">
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-white">
          We’re a New-Gen Digital Studio Blending AI, Design, and Strategy
        </h1>
        <div className="prose prose-zinc mt-6 max-w-3xl dark:prose-invert">
          <p>
            Founded in Warangal, DesignHub Studio helps businesses grow using creative design and artificial intelligence.
          </p>
          <p>
            Our team of designers, developers, and marketers work together to deliver intelligent, high-performing websites and campaigns that turn clicks into customers.
          </p>
          <p>
            We believe in blending human creativity with machine intelligence to create measurable, scalable growth for our clients.
          </p>
          <div className="mt-8 flex gap-3">
            <a href="/contact#consult" className="rounded-full bg-zinc-900 px-5 py-3 text-sm font-semibold text-white dark:bg-white dark:text-zinc-900">Work With Us</a>
            <a href="/contact" className="rounded-full border border-zinc-300 px-5 py-3 text-sm font-semibold text-zinc-900 dark:border-zinc-700 dark:text-white">Meet Our Team</a>
          </div>
        </div>
      </Container>
    </div>
  );
}
