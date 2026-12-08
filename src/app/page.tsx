import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Process } from "@/components/Process";
import { Portfolio } from "@/components/Portfolio";
import { WhyEmekaBuilds } from "@/components/WhyEmekaBuilds";
import { CtaBand } from "@/components/CtaBand";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-[#202020]">
      <Hero />
      <Services />
      <Process />
      <Portfolio />
      <WhyEmekaBuilds />
      <CtaBand />
    </main>
  );
}
