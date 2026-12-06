import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Emeka Builds — AI Automation & Custom Software Studio",
  description:
    "We design and build custom AI automations, internal tools, and production web software for modern businesses.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className="bg-white text-[#202020] font-sans antialiased selection:bg-[#202020] selection:text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
