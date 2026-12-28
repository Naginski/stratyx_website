import { ERP } from "@/components/sections/ERP";
import { Helmet } from "react-helmet-async";
import { useReveal } from "@/hooks/useReveal";
import { Header } from "@/components/Header";
import { FloatingCTA } from "@/components/FloatingCTA";
import { OrbBackground } from "@/components/OrbBackground";
import { Hero } from "@/components/sections/Hero";

import { Team } from "@/components/sections/Team";
import { Method } from "@/components/sections/Method";
import { Systems } from "@/components/sections/Systems";
import { Programs } from "@/components/sections/Programs";
import { Results } from "@/components/sections/Results";
import { Plans } from "@/components/sections/Plans";
import { FAQ } from "@/components/sections/FAQ";
import { CTA } from "@/components/sections/CTA";
import { Footer } from "@/components/sections/Footer";

export default function Index() {
  useReveal();
  return (
    <>
      <Helmet>
        <title>STRATYX — ERP, automação, dados e inteligência artificial</title>
        <meta
          name="description"
          content="Personalizamos telas de ERP, conectamos sistemas e criamos painéis e automações. Experimente uma central de baixas e conheça os projetos técnicos da STRATYX."
        />
        <meta
          property="og:title"
          content="STRATYX — ERP, automação, dados e inteligência artificial"
        />
        <meta
          property="og:description"
          content="Personalizamos telas de ERP, conectamos sistemas e criamos painéis e automações. Experimente uma central de baixas e conheça os projetos técnicos da STRATYX."
        />
        <meta property="og:type" content="website" />
      </Helmet>
      <OrbBackground />
      <Header />
      <main>
        <Hero />
        <ERP />
        <Systems />
        <Team />
        <Method />
        <Results />
        <Programs />
        <Plans />
        <FAQ />
        <CTA />
      </main>
      <Footer />
      <FloatingCTA />
    </>
  );
}
