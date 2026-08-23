import { About } from "@/components/About";
import { AntiCellulite } from "@/components/AntiCellulite";
import { Contact } from "@/components/Contact";
import { CuppingSection } from "@/components/CuppingSection";
import { EmpathySection } from "@/components/EmpathySection";
import { Hero } from "@/components/Hero";
import { HijamaSection } from "@/components/HijamaSection";
import { MassageSection } from "@/components/MassageSection";
import { RoyalTreatment } from "@/components/RoyalTreatment";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <MassageSection />
      <HijamaSection />
      <CuppingSection />
      <div id="tretmani" className="scroll-mt-24">
        <RoyalTreatment />
        <AntiCellulite />
      </div>
      <EmpathySection />
      <Contact />
    </>
  );
}
