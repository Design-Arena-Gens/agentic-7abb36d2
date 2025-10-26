import Container from "@/components/Container";

export const metadata = {
  title: "Services | DesignHub Studio",
  description: "AI web design, digital marketing, branding, SEO, automation services.",
};

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="py-10 first:pt-0">
    <h2 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-white">{title}</h2>
    <div className="prose prose-zinc mt-3 dark:prose-invert">{children}</div>
  </section>
);

export default function ServicesPage() {
  return (
    <div>
      <Container className="py-20">
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-white">
          Services
        </h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-300">
          AI web design, digital marketing, branding, SEO, automation
        </p>

        <Section title="🖥️ AI Website Design & Development">
          <p>
            We build fast, responsive, and SEO-optimized websites using modern frameworks and AI-assisted workflows.
          </p>
          <p><strong>Tools:</strong> Framer, Webflow, WordPress, Figma + AI.</p>
          <p><strong>Deliverables:</strong> Landing pages, portfolios, business sites, and e-commerce.</p>
        </Section>

        <Section title="🎨 Branding & Visual Identity">
          <p>
            We craft meaningful visual brands — from logos to complete identity systems.
          </p>
          <p><strong>Includes:</strong> Logo, brand color palette, typography, brand guide, social templates.</p>
        </Section>

        <Section title="📈 AI Digital Marketing & SEO">
          <p>
            Grow your traffic and revenue with AI-driven campaign analysis, keyword automation, and smart retargeting.
          </p>
          <p><strong>Platforms:</strong> Google Ads, Meta Ads, LinkedIn Campaigns.</p>
        </Section>

        <Section title="⚙️ Automation & CRM">
          <p>
            Automate lead management, follow-ups, and analytics using Chatbots + CRM systems (HubSpot, Notion, or custom AI tools).
          </p>
        </Section>
      </Container>
    </div>
  );
}
