import { HeroSection } from '@/components/HeroSection';
import { PackagesSection } from '@/components/PackagesSection';
import { SampleCallsSection } from '@/components/SampleCallsSection';
import { AboutSection } from '@/components/AboutSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <PackagesSection />
      <SampleCallsSection />
      <AboutSection />
    </>
  );
}
