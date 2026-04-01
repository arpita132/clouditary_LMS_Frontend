
import React from 'react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

const CTABanner = () => {
  const { toast } = useToast();

  const handleNotImplemented = () => {
    toast({
      title: "Coming Soon",
      description: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  return (
    <section className="py-24 bg-gradient-to-r from-[#0EA5E9] to-[#10B981] text-white text-center">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to advance your cloud career?</h2>
          <p className="text-xl mb-10 text-white/90">Join thousands of professionals mastering cloud certifications and landing high-paying tech jobs.</p>
          <Button size="lg" onClick={handleNotImplemented} className="bg-white text-[#1E293B] hover:bg-gray-100 text-lg font-bold h-14 px-10 rounded-xl shadow-xl hover:scale-105 transition-transform">
            Get Started Now
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CTABanner;
