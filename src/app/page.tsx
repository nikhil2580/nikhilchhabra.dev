import { About } from "@/components/About";
import { BeyondWork } from "@/components/BeyondWork";
import { CaseDrawer } from "@/components/CaseDrawer";
import { CaseStudies } from "@/components/CaseStudies";
import { ContactDrawer, Footer } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Notes } from "@/components/Notes";
import { PortfolioProvider } from "@/components/PortfolioProvider";
import { Skills } from "@/components/Skills";
import { TradeOffs } from "@/components/TradeOffs";
import { portfolio } from "@/data/portfolio";
import { withoutPlaceholders } from "@/lib/placeholders";

const data = process.env.NODE_ENV === "production" ? withoutPlaceholders(portfolio) : portfolio;

export default function Page() {
  return (
    <PortfolioProvider data={data}>
      <a href="#main" className="btn absolute left-4 -top-20 z-20 focus:top-2">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <CaseStudies />
        <TradeOffs />
        <Skills />
        <Experience />
        <Notes />
        <BeyondWork />
      </main>
      <Footer />
      <CaseDrawer />
      <ContactDrawer />
    </PortfolioProvider>
  );
}
