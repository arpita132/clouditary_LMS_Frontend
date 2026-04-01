
import React from 'react';
import { Award, TrendingUp, Briefcase } from 'lucide-react';

const StudentBenefitsSection = () => {
  const benefits = [
    { icon: Award, title: "Industry Certifications", desc: "Our curriculum is directly aligned with official exam guides to ensure you pass on your first attempt." },
    { icon: TrendingUp, title: "Career Growth", desc: "Cloud professionals earn significantly more. Advance your career with high-demand skills." },
    { icon: Briefcase, title: "Job Placement Support", desc: "Get resume reviews, interview prep, and access to our exclusive employer network." }
  ];

  return (
    <section className="py-20 bg-[#1E293B] text-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {benefits.map((b, i) => (
            <div key={i} className="text-center group">
              <div className="w-20 h-20 mx-auto rounded-full bg-white/10 flex items-center justify-center mb-6 group-hover:bg-[#10B981] transition-colors duration-300">
                <b.icon className="h-10 w-10 text-[#0EA5E9] group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-2xl font-bold mb-4">{b.title}</h3>
              <p className="text-gray-300 leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StudentBenefitsSection;
