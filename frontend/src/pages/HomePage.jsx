
import React from 'react';
import { Helmet } from 'react-helmet';
import HeroSlideshow from '@/components/HeroSlideshow';
import HeroSection from '@/components/HeroSection';
import FeaturedCertifications from '@/components/FeaturedCertifications';
import CategoriesSection from '@/components/CategoriesSection';
import PopularCoursesCarousel from '@/components/PopularCoursesCarousel';
import WhyChooseUsSection from '@/components/WhyChooseUsSection';
import StudentBenefitsSection from '@/components/StudentBenefitsSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import CTABanner from '@/components/CTABanner';

const HomePage = () => {
  return (
    <div className="min-h-screen flex flex-col gap-8 md:gap-16 lg:gap-20 pb-16 md:pb-0">
      <Helmet>
        <title>Clouditary - Master Cloud Certifications</title>
        <meta name="description" content="Industry-leading training for AWS, Azure, and Google Cloud certifications. Expert-led courses, hands-on labs, and practice exams." />
      </Helmet>

      <div>
        <HeroSlideshow />
      </div>
      <div>
        <HeroSection />
      </div>
      <div className="px-4 md:px-0">
        <FeaturedCertifications />
      </div>
      <div className="px-4 md:px-0">
        <CategoriesSection />
      </div>
      <div className="px-4 md:px-0 overflow-hidden">
        <PopularCoursesCarousel />
      </div>
      <div className="px-4 md:px-0">
        <WhyChooseUsSection />
      </div>
      <div className="px-4 md:px-0">
        <StudentBenefitsSection />
      </div>
      <div className="px-4 md:px-0">
        <TestimonialsSection />
      </div>
      <div className="px-4 md:px-0">
        <CTABanner />
      </div>
    </div>
  );
};

export default HomePage;
