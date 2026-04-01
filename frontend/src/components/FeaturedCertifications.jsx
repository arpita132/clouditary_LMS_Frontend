
import React from 'react';
import { Cloud, Server, Database, ArrowRight } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const FeaturedCertifications = () => {
  const { toast } = useToast();

  const handleNotImplemented = () => {
    toast({
      title: "Coming Soon",
      description: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  const providers = [
    { name: 'Amazon AWS', icon: Server, color: 'text-orange-500', bg: 'bg-orange-50', count: '12 Certifications', desc: 'Master AWS architecture, development, and operations.' },
    { name: 'Microsoft Azure', icon: Database, color: 'text-blue-600', bg: 'bg-blue-50', count: '10 Certifications', desc: 'Expert training for Azure administration and security.' },
    { name: 'Google Cloud', icon: Cloud, color: 'text-green-600', bg: 'bg-green-50', count: '8 Certifications', desc: 'Comprehensive GCP cloud engineer and architect paths.' }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1E293B] mb-4">Featured Certification Paths</h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">Choose your preferred cloud provider and start your journey towards becoming a certified expert.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {providers.map((p, i) => (
            <div key={i} className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 group cursor-pointer" onClick={handleNotImplemented}>
              <div className={`w-16 h-16 rounded-2xl ${p.bg} flex items-center justify-center mb-6`}>
                <p.icon className={`h-8 w-8 ${p.color}`} />
              </div>
              <h3 className="text-2xl font-bold text-[#1E293B] mb-2">{p.name}</h3>
              <p className="text-[#0EA5E9] font-medium mb-4">{p.count}</p>
              <p className="text-gray-600 mb-6">{p.desc}</p>
              <div className="flex items-center text-[#10B981] font-bold group-hover:text-[#059669] transition-colors">
                Explore Paths <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCertifications;
