import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { LogoStrip } from '@/components/LogoStrip';
import { ProblemSection } from '@/components/ProblemSection';
import { FeatureSection } from '@/components/FeatureSection';
import { DecisionMakers } from '@/components/DecisionMakers';
import { ProcessSection } from '@/components/ProcessSection';
import { ComparisonTable } from '@/components/ComparisonTable';
import { FinalCTA } from '@/components/FinalCTA';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <LogoStrip />
      <ProblemSection />
      <FeatureSection />
      <DecisionMakers />
      <ProcessSection />
      <ComparisonTable />
      <FinalCTA />
      <Footer />
    </div>
  );
}
