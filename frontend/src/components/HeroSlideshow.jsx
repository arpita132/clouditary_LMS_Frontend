
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CertificationSlide from './CertificationSlide';
import SlideshowControls from './SlideshowControls';

const slides = [
  {
    headline: "Microsoft Certified: Azure Administrator Associate",
    description: "Demonstrate key skills to configure, manage, secure, and administer key professional functions in Microsoft Azure.",
    logoUrl: "https://horizons-cdn.hostinger.com/af239f46-9306-46fa-8afa-8c2095d6535e/24fc8ae2ccc5b5a8faef6ddf6ed7115e.png",
    bgClass: "bg-gradient-to-br from-amber-50 to-orange-50/70"
  },
  {
    headline: "Microsoft Certified: Security Operations Analyst Associate",
    description: "Investigate, search for, and mitigate threats using Microsoft Sentinel, Microsoft Defender for Cloud, and Microsoft 365 Defender.",
    logoUrl: "https://horizons-cdn.hostinger.com/af239f46-9306-46fa-8afa-8c2095d6535e/665a279dac834c02e3504a01f75575a6.png",
    bgClass: "bg-gradient-to-br from-amber-50 to-orange-50/70"
  },
  {
    headline: "AWS Certified Cloud Practitioner",
    description: "The AWS Certified Cloud Practitioner validates foundational, high-level understanding of AWS Cloud, services, and terminology. This is a good starting point on the AWS Certification journey.",
    logoUrl: "https://horizons-cdn.hostinger.com/af239f46-9306-46fa-8afa-8c2095d6535e/6fd538229029d821bb2c7e6b371c5b79.png",
    bgClass: "bg-gradient-to-br from-gray-50 to-slate-100"
  },
  {
    headline: "AWS Certified Data Engineer - Associate",
    description: "AWS Certified Data Engineer - Associate validates skills and knowledge in core data-related AWS services, ability to ingest and transform data, orchestrate data pipelines while applying programming concepts.",
    logoUrl: "https://horizons-cdn.hostinger.com/af239f46-9306-46fa-8afa-8c2095d6535e/9b5a18fb32a88199bd5cc769024e9d31.png",
    bgClass: "bg-gradient-to-br from-gray-50 to-slate-100"
  },
  {
    headline: "AWS Certified Security - Specialty",
    description: "AWS Certified Security - Specialty validates your expertise in creating and implementing security solutions in the AWS Cloud. This certification also validates your understanding of specialized data classifications and AWS data protection mechanisms.",
    logoUrl: "https://horizons-cdn.hostinger.com/af239f46-9306-46fa-8afa-8c2095d6535e/e519540559349ad06664603b79615ca0.png",
    bgClass: "bg-gradient-to-br from-gray-50 to-slate-100"
  }
];

const HeroSlideshow = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 4500);

    return () => clearInterval(timer);
  }, [isPaused]);

  const handlePrevious = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const handleDotClick = (index) => {
    setCurrentSlide(index);
  };

  return (
    <section className="pt-[80px] bg-white">
      <div 
        className="relative w-full h-[620px] md:h-[600px] overflow-hidden group border-b border-gray-100"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <AnimatePresence mode="wait">
          {slides.map((slide, index) => (
            currentSlide === index && (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                className="absolute inset-0 w-full h-full"
              >
                <CertificationSlide {...slide} />
              </motion.div>
            )
          ))}
        </AnimatePresence>

        <SlideshowControls 
          currentSlide={currentSlide}
          totalSlides={slides.length}
          onPrevious={handlePrevious}
          onNext={handleNext}
          onDotClick={handleDotClick}
        />
      </div>
    </section>
  );
};

export default HeroSlideshow;
