import { Header, Footer } from '@/components/layout';
import { HeroSection, HowItWorks, BenefitsSection } from '@/components/landing';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <HowItWorks />
        <BenefitsSection />
      </main>
      <Footer />
    </div>
  );
}
