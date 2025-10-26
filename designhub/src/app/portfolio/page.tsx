import Container from "@/components/Container";

export const metadata = {
  title: "Portfolio | DesignHub Studio",
  description: "Web design projects India, branding portfolio agency.",
};

export default function PortfolioPage() {
  return (
    <div>
      <Container className="py-20">
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-white">Our Portfolio</h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-300">
          Before/After comparisons and project results.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
              <div className="aspect-[4/3] w-full rounded-xl bg-[radial-gradient(circle_at_30%_20%,#7c3aed_0%,transparent_60%),radial-gradient(circle_at_70%_80%,#06b6d4_0%,transparent_60%)]" />
              <div className="mt-4">
                <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">Case Study #{i}</h3>
                <p className="mt-1 text-xs text-zinc-500">+240% traffic · +3× engagement</p>
                <a href="/contact#consult" className="mt-3 inline-block text-xs font-semibold text-zinc-900 underline dark:text-white">Want similar results? Let’s talk!</a>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
