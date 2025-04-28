import Hero from "@/components/landing/Hero";
import Features from "@/components/landing/Features";
import HowToPlay from "@/components/landing/HowToPlay";
import CTASection from "@/components/landing/CTASection";
import Footer from "@/components/landing/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <main>
        <Hero />
        <Features />
        <HowToPlay />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
