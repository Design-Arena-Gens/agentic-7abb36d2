"use client";
import { PrimaryCTA, SecondaryCTA } from "@/components/CTAButtons";
import Container from "@/components/Container";
import React from "react";

export default function Home() {
  return (
    <div className="bg-gradient-to-b from-white to-zinc-50 dark:from-zinc-950 dark:to-black">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <Container className="py-20 sm:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs uppercase tracking-widest text-zinc-500">
              AI web design agency · digital marketing agency Warangal · AI-powered marketing company India
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-zinc-900 sm:text-5xl dark:text-white">
              Transform Your Business with AI-Powered Web Design & Digital Marketing
            </h1>
            <p className="mt-5 text-lg leading-8 text-zinc-600 dark:text-zinc-300">
              At DesignHub Studio, we combine creativity, data, and artificial intelligence to build websites and campaigns that convert 3× faster.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <PrimaryCTA href="/contact#consult">Get a Free Demo</PrimaryCTA>
              <SecondaryCTA href="/contact#audit">Request Your Free AI Marketing Audit</SecondaryCTA>
            </div>
            <p className="mt-6 text-sm text-zinc-500">Websites. Branding. Ads. All Powered by AI.</p>
          </div>
        </Container>
        <div className="pointer-events-none absolute inset-0 -z-10 opacity-30 [background:radial-gradient(900px_400px_at_50%_-50%,#7c3aed_30%,transparent)] dark:opacity-40" />
      </section>

      {/* Services */}
      <section>
        <Container className="py-16 sm:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-white">
              What We Do
            </h2>
            <p className="mt-3 text-zinc-600 dark:text-zinc-300">
              From intelligent website design to automated marketing — we help startups and businesses grow faster with our AI-first approach.
            </p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "AI Web Design & Development",
                seo: "ai website design india, responsive web design",
                desc:
                  "We create sleek, responsive, SEO-ready websites using AI tools that reduce delivery time by 40% and improve engagement.",
                emoji: "🖥️",
              },
              {
                title: "Branding & Visual Design",
                seo: "brand design warangal, logo design agency",
                desc:
                  "Build a powerful identity with our branding packages — logos, color systems, and social media creatives that tell your story.",
                emoji: "🎨",
              },
              {
                title: "AI Digital Marketing & SEO",
                seo: "digital marketing warangal, AI SEO agency",
                desc:
                  "Smarter ads, stronger visibility. We use AI-driven analytics to optimize campaigns and content for higher ROI.",
                emoji: "📈",
              },
              {
                title: "Automation & CRM Setup",
                seo: "marketing automation for small business",
                desc:
                  "Integrate AI tools, chatbots, and CRM to automate leads, follow-ups, and conversions.",
                emoji: "⚙️",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
              >
                <div className="text-3xl" aria-hidden>
                  {card.emoji}
                </div>
                <h3 className="mt-3 text-lg font-semibold text-zinc-900 dark:text-white">{card.title}</h3>
                <p className="sr-only">{card.seo}</p>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">{card.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Why Choose */}
      <section className="bg-zinc-50 dark:bg-zinc-950">
        <Container className="py-16 sm:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-white">
              Why Businesses Trust Us
            </h2>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {[
              "🚀 AI-Powered Efficiency: Faster delivery, smarter insights.",
              "🎯 Data-Driven Marketing: Every campaign is backed by analytics.",
              "💻 Modern, Responsive Design: Perfect across all devices.",
              "🤝 Transparent Communication: Real humans + AI systems working together.",
              "💰 Affordable Global Quality: Agency-level quality, Warangal pricing.",
            ].map((b) => (
              <div
                key={b}
                className="rounded-xl border border-zinc-200 bg-white p-5 text-sm text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
              >
                {b}
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Portfolio */}
      <section>
        <Container className="py-16 sm:py-20">
          <div className="flex items-end justify-between">
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-white">
              Our Work Speaks for Itself
            </h2>
            <SecondaryCTA href="/portfolio">See All Projects</SecondaryCTA>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              "AI Website for Real Estate Company",
              "Brand Identity for Tech Startup",
              "Digital Ad Campaign for E-Commerce Growth",
            ].map((title, idx) => (
              <div
                key={title}
                className="group relative overflow-hidden rounded-2xl border border-zinc-200 bg-gradient-to-br from-zinc-100 to-white p-6 dark:border-zinc-800 dark:from-zinc-900 dark:to-zinc-950"
              >
                <div className="aspect-[4/3] w-full rounded-xl bg-[radial-gradient(circle_at_30%_20%,#7c3aed_0%,transparent_60%),radial-gradient(circle_at_70%_80%,#06b6d4_0%,transparent_60%)] opacity-70 transition group-hover:opacity-100" />
                <div className="mt-4 flex items-center justify-between">
                  <p className="text-sm font-medium text-zinc-900 dark:text-white">{title}</p>
                  <span className="text-xs text-zinc-500">Demo {idx + 1}</span>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Testimonials */}
      <section className="bg-zinc-50 dark:bg-zinc-950">
        <Container className="py-16 sm:py-20">
          <div className="grid gap-6 sm:grid-cols-2">
            <blockquote className="rounded-2xl border border-zinc-200 bg-white p-6 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
              <div className="text-yellow-500">★★★★★</div>
              <p className="mt-2 text-sm">
                “They built our entire website using AI design tools — fast, affordable, and visually stunning!”
              </p>
              <footer className="mt-2 text-xs text-zinc-500">— Client from Dubai</footer>
            </blockquote>
            <blockquote className="rounded-2xl border border-zinc-200 bg-white p-6 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
              <div className="text-yellow-500">★★★★★</div>
              <p className="mt-2 text-sm">
                “Our Google Ads CTR increased by 2.8× within a month. Highly professional team.”
              </p>
              <footer className="mt-2 text-xs text-zinc-500">— Marketing Director, USA</footer>
            </blockquote>
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section>
        <Container className="py-20 text-center">
          <h3 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-white">
            Ready to Build Your AI-Powered Digital Presence?
          </h3>
          <p className="mt-3 text-zinc-600 dark:text-zinc-300">
            Let’s design your success — starting today.
          </p>
          <div className="mt-6 flex items-center justify-center gap-3">
            <PrimaryCTA href="/contact#consult">Schedule a Free Consultation</PrimaryCTA>
            <SecondaryCTA href="/contact#audit">Get My Free Audit Report</SecondaryCTA>
          </div>
        </Container>
      </section>
    </div>
  );
}
