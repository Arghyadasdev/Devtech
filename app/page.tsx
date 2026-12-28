import Navbar from "@/components/Navbar";
import Chatbot from "@/components/Chatbot";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import MarqueeHero from "@/components/MarqueeHero";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Process from "@/components/Process";
import GlobalReach from "@/components/GlobalReach";
import About from "@/components/About";
import WhyUs from "@/components/WhyUs";
import TechStack from "@/components/TechStack";
import Pricing from "@/components/Pricing";
import CTA from "@/components/CTA";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        {/* What we do, and proof */}
        <Hero />
        <Stats />
        <MarqueeHero />
        <Services />
        <Projects />
        {/* How we work, and who we are */}
        <Process />
        <GlobalReach />
        <About />
        <WhyUs />
        <TechStack />
        {/* What it costs, and how to start */}
        <Pricing />
        <CTA />
        <Contact />
      </main>
      <Footer />
      <Chatbot />
    </>
  );
}
