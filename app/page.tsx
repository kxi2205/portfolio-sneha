import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutInterests from "@/components/AboutInterests";
import TechStack from "@/components/TechStack";
import Approach from "@/components/Approach";
import Projects from "@/components/Projects";
import Achievements from "@/components/Achievements";
import Footer from "@/components/Footer";
import EasterEggs from "@/components/EasterEggs";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#061B16] selection:bg-[#C2A96A] selection:text-[#061B16]">
      <Navbar />

      <div className="relative z-10 mx-auto max-w-[1500px] px-3 pt-20 md:px-6 lg:px-8">
        <div className="relative overflow-hidden border border-[#C2A96A]/35 bg-[#061B16]/95 shadow-[0_0_100px_rgba(0,0,0,0.75)]">
          <Hero />

          <div className="border-b border-[#C2A96A]/30">
            <AboutInterests />
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-5 border-b border-[#C2A96A]/30">
            <div id="skills" className="xl:col-span-2">
              <TechStack />
            </div>

            <div id="approach" className="xl:col-span-3">
              <Approach />
            </div>
          </div>

          <Projects />

          <div id="achievements">
            <Achievements />
          </div>

          <Footer />
        </div>

        <div className="py-8 text-center">
          <p className="text-[10px] uppercase tracking-[0.65em] text-[#C2A96A]/25">
            Architected by Logic • Inspired by Discovery
          </p>
        </div>
      </div>

      <EasterEggs />
    </main>
  );
}