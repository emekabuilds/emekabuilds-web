import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { MotionProvider } from "@/components/MotionProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
});

const SITE_URL = "https://emekabuilds-web.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Emeka Builds — AI Automation & Software Studio",
    template: "%s | Emeka Builds",
  },
  description:
    "Building intelligent systems. Automating business operations. Engineering digital products. Emeka Builds is an AI Automation & Software Studio serving Nigeria and international clients.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Emeka Builds",
    title: "Emeka Builds — AI Automation & Software Studio",
    description:
      "Emeka Builds helps businesses automate operations, build custom digital platforms, and turn practical AI ideas into powerful products.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Emeka Builds — AI Automation & Software Studio",
    description:
      "Intelligent Automation. Powerful Software. Real Business Impact.",
  },
  alternates: {
    canonical: "/",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Emeka Builds",
  url: SITE_URL,
  email: "emekabuilds3@gmail.com",
  description:
    "AI Automation & Software Studio helping businesses automate operations, engineer custom software, and develop AI-powered products.",
  sameAs: ["https://github.com/emekabuilds"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className="bg-white text-[#202020] font-sans antialiased selection:bg-[#202020] selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-[#202020] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>
        <MotionProvider>
          <Navbar />
          <div id="main-content">{children}</div>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
