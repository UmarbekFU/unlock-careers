import HeroSection from '@/components/sections/HeroSection';
import StorySection from '@/components/sections/StorySection';
import WhyJoinSection from '@/components/sections/WhyJoinSection';
import JobListings from '@/components/sections/JobListings';
import RequirementsSection from '@/components/sections/RequirementsSection';
import FAQSection from '@/components/sections/FAQSection';
import CTAFooter from '@/components/sections/CTAFooter';

export default function CareersPage() {
  return (
    <div className="careers-page">
      <HeroSection />
      <StorySection />
      <WhyJoinSection />
      <JobListings />
      <RequirementsSection />
      <FAQSection />
      <CTAFooter />
    </div>
  );
}
