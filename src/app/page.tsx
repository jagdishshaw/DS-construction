import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CompanyStats from "@/components/CompanyStats";
import About from "@/components/About";
import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyChooseUs";
import WorkProcess from "@/components/WorkProcess";
import Projects from "@/components/Projects";
import SafetyTeam from "@/components/SafetyTeam";
import CostCalculator from "@/components/CostCalculator";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="w-full min-w-0 flex-1">
        <Hero />
        <CompanyStats />
        <About />
        <Services />
        <WhyChooseUs />
        <WorkProcess />
        <Projects />
        <SafetyTeam />
        <CostCalculator />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

