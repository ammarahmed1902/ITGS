import Hero from '../components/home/Hero';
import {
  CaseStudiesSection,
  FaqSection,
  FinalCta,
  IndustriesSection,
  InsightsSection,
  ProcessSection,
  ServicesSection,
  StatsBar,
  TestimonialsSection,
  WhySection,
} from '../components/home/HomeSections';

/**
 * Section order is documented in design/HOMEPAGE-STRUCTURE.md.
 * The homepage header, footer and mobile sticky bar are rendered by App for the Home route.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsBar />
      <ServicesSection />
      <CaseStudiesSection />
      <IndustriesSection />
      <ProcessSection />
      <WhySection />
      <TestimonialsSection />
      <InsightsSection />
      <FaqSection />
      <FinalCta />
    </>
  );
}
