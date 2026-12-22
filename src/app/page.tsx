import SiteShell from "@/components/site/SiteShell";
import Hero from "@/components/landing/Hero";
import TrustBand from "@/components/landing/TrustBand";
import Impact from "@/components/landing/Impact";
import SafetyDemo from "@/components/landing/SafetyDemo";
import Platform from "@/components/landing/Platform";
import Values from "@/components/landing/Values";
import Audiences from "@/components/landing/Audiences";
import Testimonial from "@/components/landing/Testimonial";
import Pricing from "@/components/landing/Pricing";

export default function Home() {
  return (
    <SiteShell>
      <Hero />
      <TrustBand />
      <Impact />
      <SafetyDemo />
      <Platform />
      <Values />
      <Audiences />
      <Testimonial />
      <Pricing />
    </SiteShell>
  );
}
