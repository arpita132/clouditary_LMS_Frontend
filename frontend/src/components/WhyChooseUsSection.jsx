
import React from 'react';
import { GraduationCap, Laptop, Infinity, Users } from 'lucide-react';

const WhyChooseUsSection = () => {
  const benefits = [
    { icon: GraduationCap, title: "Expert-led Training", desc: "Learn from industry professionals with real-world cloud experience." },
    { icon: Laptop, title: "Hands-on Labs", desc: "Practice in real cloud environments, not just simulations." },
    { icon: Infinity, title: "Lifetime Access", desc: "Get unlimited access to course materials and future updates." },
    { icon: Users, title: "Community Support", desc: "Join thousands of learners in our active student community." }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1E293B] mb-4">Why Choose Clouditary?</h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">We provide everything you need to successfully pass your certification exams and advance your career.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {benefits.map((b, i) => (
            <div key={i} className="flex gap-6 p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:shadow-lg transition-all duration-300">
              <div className="w-16 h-16 rounded-xl bg-white shadow-sm flex items-center justify-center shrink-0">
                <b.icon className="h-8 w-8 text-[#0EA5E9]" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#1E293B] mb-2">{b.title}</h3>
                <p className="text-gray-600">{b.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
