import { Hero } from "@/components/sections/hero";
import { CredibilityBar } from "@/components/sections/credibility-bar";
import { Services } from "@/components/sections/services";
import { WhyCDN } from "@/components/sections/why-cdn";
import { Metrics } from "@/components/sections/metrics";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";

export default function Home() {
  return (
    <>
      <Hero />
      <CredibilityBar />
      <Services />
      <WhyCDN />
      <Metrics />
      <About />
      <Contact />
      <Footer />
    </>
  );
}
