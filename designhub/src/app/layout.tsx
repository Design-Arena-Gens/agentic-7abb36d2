import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { LocalBusinessSchema, OrganizationSchema } from "@/components/Schema";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DesignHub Studio | AI Web Design & Digital Marketing",
  description:
    "We help startups and businesses build AI-driven websites and digital marketing campaigns that convert 3× faster. Based in Warangal, serving clients globally.",
  metadataBase: new URL("https://agentic-7abb36d2.vercel.app"),
  openGraph: {
    title: "DesignHub Studio | AI Web Design & Digital Marketing",
    description:
      "We help startups and businesses build AI-driven websites and digital marketing campaigns that convert 3× faster. Based in Warangal, serving clients globally.",
    url: "https://agentic-7abb36d2.vercel.app",
    siteName: "DesignHub Studio",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DesignHub Studio | AI Web Design & Digital Marketing",
    description:
      "We help startups and businesses build AI-driven websites and digital marketing campaigns that convert 3× faster.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Header />
        <main>{children}</main>
        <Footer />
        <OrganizationSchema />
        <LocalBusinessSchema />
      </body>
    </html>
  );
}
