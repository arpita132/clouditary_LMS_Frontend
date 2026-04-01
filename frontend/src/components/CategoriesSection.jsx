
import React from 'react';
import { Cloud, Brain, Shield, Cog, Terminal, Lock, Server, Database, Monitor, Network } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const CategoriesSection = () => {
  const { toast } = useToast();

  const handleNotImplemented = () => {
    toast({
      title: "Coming Soon",
      description: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  const categories = [
    { name: 'Cloud Fundamentals', icon: Cloud, color: 'text-[#0EA5E9]' },
    { name: 'AI & ML', icon: Brain, color: 'text-[#10B981]' },
    { name: 'Security', icon: Shield, color: 'text-[#0EA5E9]' },
    { name: 'DevOps', icon: Cog, color: 'text-[#10B981]' },
    { name: 'Hands-on Labs', icon: Terminal, color: 'text-[#0EA5E9]' },
    { name: 'Cyber Security', icon: Lock, color: 'text-[#10B981]' },
    { name: 'Linux', icon: Server, color: 'text-[#0EA5E9]' },
    { name: 'Big Data', icon: Database, color: 'text-[#10B981]' },
    { name: 'IT Ops', icon: Monitor, color: 'text-[#0EA5E9]' },
    { name: 'Cloud Architecture', icon: Network, color: 'text-[#10B981]' },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-[#1E293B] mb-12 text-center">Top Categories</h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {categories.map((c, i) => (
            <button key={i} onClick={handleNotImplemented} className="flex flex-col items-center justify-center p-6 rounded-xl border border-gray-100 bg-gray-50 hover:bg-white hover:shadow-lg hover:border-[#0EA5E9]/30 transition-all duration-300 group">
              <div className="w-16 h-16 rounded-full bg-white shadow-sm flex items-center justify-center mb-4 group-hover:bg-[#1E293B] transition-colors">
                <c.icon className={`h-8 w-8 ${c.color} group-hover:text-white transition-colors`} />
              </div>
              <span className="font-semibold text-gray-800 text-center">{c.name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;
