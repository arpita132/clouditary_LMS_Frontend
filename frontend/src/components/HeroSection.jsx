
import React from 'react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Link } from 'react-router-dom';

const HeroSection = () => {
  const { toast } = useToast();

  const handleNotImplemented = () => {
    toast({
      title: "Coming Soon",
      description: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  return (
    <section className="relative min-h-[90vh] flex items-center pt-24 pb-16 md:py-20 overflow-hidden bg-[#1E293B]">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1699941150314-90a62569ef3a" 
          alt="Cloud computing network background" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1E293B] via-[#1E293B]/90 to-transparent"></div>
      </div>
      
      <div className="container mx-auto px-4 md:px-8 z-10 relative">
        <div className="max-w-3xl mx-auto md:mx-0 text-center md:text-left flex flex-col items-center md:items-start">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-6 md:mb-8">
            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse"></span>
            <span className="text-xs md:text-sm font-medium text-white">New AWS & Azure Courses Available</span>
          </div>
          
          <h1 className="text-clamp-h1 font-bold text-white leading-tight mb-4 md:mb-6">
            Master Cloud Certifications with <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0EA5E9] to-[#10B981] block md:inline">Clouditary</span>
          </h1>
          
          <p className="text-clamp-p text-gray-300 mb-8 md:mb-10 max-w-2xl leading-relaxed">
            Industry-leading training for AWS, Azure, and Google Cloud. Accelerate your career with expert-led courses and hands-on labs.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto px-2 sm:px-0">
            <Link to="/courses/aws/aws-certified-cloud-practitioner" className="w-full sm:w-auto">
              <Button className="w-full min-h-[48px] h-12 md:h-14 px-8 text-base md:text-lg font-bold bg-[#0EA5E9] hover:bg-[#0284C7] text-white rounded-xl">
                Explore Courses
              </Button>
            </Link>
            <Button variant="outline" onClick={handleNotImplemented} className="w-full sm:w-auto min-h-[48px] h-12 md:h-14 px-8 text-base md:text-lg font-bold bg-white/10 hover:bg-white/20 text-white border-white/20 rounded-xl backdrop-blur-sm">
              Free Trial
            </Button>
          </div>
          
          <div className="mt-10 md:mt-12 flex flex-col sm:flex-row items-center gap-4 md:gap-6 text-sm text-gray-400">
            <div className="flex -space-x-3">
              {[1,2,3,4].map(i => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-[#1E293B] bg-gray-300 flex items-center justify-center overflow-hidden">
                  <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt={`Student ${i}`} />
                </div>
              ))}
            </div>
            <div className="text-center sm:text-left">
              <div className="flex justify-center sm:justify-start text-yellow-400 text-sm mb-1">★★★★★</div>
              <p>Trusted by 10,000+ students</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
