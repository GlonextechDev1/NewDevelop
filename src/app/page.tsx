import Features from "@/components/Features";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import TrustSection from "@/components/TrustSection";
import { DemoPanel } from "@/features/demo";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <TrustSection />
        <DemoPanel />
      </main>
      <Footer />
    </div>
  );
}
