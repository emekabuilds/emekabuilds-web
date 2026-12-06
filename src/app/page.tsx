import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Process } from "@/components/Process";
import { Portfolio } from "@/components/Portfolio";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-[#202020]">
      <Navbar />
      <Hero />
      <Services />
      <Process />
      <Portfolio />
    </main>
  );
}
