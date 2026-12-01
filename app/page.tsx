import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import BeforeAfterSection from "./components/BeforeAfterSection";
import CalculatorSection from "./components/CalculatorSection";
import Features from "./components/Features";
import Why from "./components/Why";
import ForWho from "./components/ForWho";
import HowItWorks from "./components/HowItWorks";
import Faq from "./components/Faq";
import FinalCta from "./components/FinalCta";
import Footer from "./components/Footer";
import MobileCta from "./components/MobileCta";
import RevealObserver from "./components/RevealObserver";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Marquee />
        <BeforeAfterSection />
        <CalculatorSection />
        <Features />
        <Why />
        <ForWho />
        <HowItWorks />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <MobileCta />
      <RevealObserver />
    </>
  );
}
