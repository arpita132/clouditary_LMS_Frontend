
import React from 'react';
import { Star } from 'lucide-react';

const TestimonialsSection = () => {
  const testimonials = [
    { name: "Sarah Jenkins", role: "Cloud Architect", company: "TechNova", text: "Clouditary's AWS Solutions Architect course was exactly what I needed. The hands-on labs made complex concepts easy to understand. I passed my exam on the first try!" },
    { name: "Michael Chen", role: "DevOps Engineer", company: "DataFlow", text: "The Azure Administrator path is incredibly well-structured. The instructors clearly have real-world experience. Highly recommended for anyone looking to upskill." },
    { name: "David O'Connor", role: "Systems Admin", company: "GlobalRetail", text: "I tried other platforms, but Clouditary's practice exams are by far the most accurate representation of the real GCP tests. Worth every penny." },
    { name: "Emily Rodriguez", role: "Security Analyst", company: "SecureNet", text: "The Cyber Security fundamentals course gave me the exact foundation I needed to pivot my career into cloud security. The community support is fantastic." }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1E293B] mb-4">What Our Students Say</h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">Join thousands of successful professionals who advanced their careers with Clouditary.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl shadow-md border border-gray-100 hover:shadow-xl transition-shadow">
              <div className="flex gap-1 mb-4 text-yellow-400">
                {[1,2,3,4,5].map(star => <Star key={star} className="h-5 w-5 fill-current" />)}
              </div>
              <p className="text-gray-700 text-lg mb-6 italic">"{t.text}"</p>
              <div className="flex items-center gap-4 mt-auto">
                <div className="w-12 h-12 rounded-full bg-gray-200 overflow-hidden">
                  <img src={`https://i.pravatar.cc/150?img=${i+30}`} alt={t.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-bold text-[#1E293B]">{t.name}</h4>
                  <p className="text-sm text-gray-500">{t.role} at {t.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
