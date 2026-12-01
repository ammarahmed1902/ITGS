import Hero from '../components/home/Hero';
import {
  ClosingCta,
  FaqSection,
  InsightsSection,
  PrinciplesSection,
  ProcessSection,
  ServicesSection,
  SolutionsSection,
  WorkSection,
} from '../components/home/HomeSections';
import { ApprovedCaseStudies, ApprovedIndustries, ApprovedProofBar, ApprovedTestimonials } from '../components/home/ApprovedContentSections';
import type { BlogPost } from '../domain/entities/BlogPost';

type Props = {
  setActivePage: (page: string) => void;
  posts: BlogPost[];
  loading: boolean;
};

/** Section order is documented in design/HOMEPAGE-STRUCTURE.md. */
export default function HomePage({ setActivePage, posts, loading }: Props) {
  return (
    <>
      <Hero setActivePage={setActivePage} />
      <ApprovedProofBar />
      <ServicesSection setActivePage={setActivePage} />
      <SolutionsSection setActivePage={setActivePage} />
      <ProcessSection setActivePage={setActivePage} />
      <PrinciplesSection />
      <WorkSection setActivePage={setActivePage} />
      <ApprovedCaseStudies />
      <ApprovedIndustries />
      <ApprovedTestimonials />
      <InsightsSection posts={posts} loading={loading} setActivePage={setActivePage} />
      <FaqSection setActivePage={setActivePage} />
      <ClosingCta setActivePage={setActivePage} />
    </>
  );
}
