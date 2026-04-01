
import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, Star, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Link } from 'react-router-dom';

const PopularCoursesCarousel = () => {
  const { toast } = useToast();
  const scrollRef = useRef(null);

  const handleNotImplemented = () => {
    toast({
      title: "Coming Soon",
      description: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      if (direction === 'left') {
        current.scrollBy({ left: -400, behavior: 'smooth' });
      } else {
        current.scrollBy({ left: 400, behavior: 'smooth' });
      }
    }
  };

  const courses = [
    { title: "AWS Certified Cloud Practitioner", provider: "AWS", rating: "4.8", learners: "15.2k", price: "$99", isLink: true },
    { title: "Azure Administrator Associate", provider: "Azure", rating: "4.7", learners: "12.5k", price: "$129" },
    { title: "GCP Associate Cloud Engineer", provider: "GCP", rating: "4.6", learners: "9.8k", price: "$109" },
    { title: "AWS Solutions Architect", provider: "AWS", rating: "4.9", learners: "22.1k", price: "$149" },
    { title: "Azure Security Engineer", provider: "Azure", rating: "4.8", learners: "8.4k", price: "$139" },
    { title: "GCP Cloud Architect Professional", provider: "GCP", rating: "4.7", learners: "6.2k", price: "$159" },
    { title: "AWS Developer Associate", provider: "AWS", rating: "4.7", learners: "14.3k", price: "$129" },
    { title: "Azure Data Engineer", provider: "Azure", rating: "4.6", learners: "11.1k", price: "$149" }
  ];

  return (
    <section className="py-20 bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1E293B] mb-2">Popular Courses</h2>
            <p className="text-gray-600">Explore our most highly-rated cloud certification courses</p>
          </div>
          <div className="hidden md:flex gap-2">
            <Button variant="outline" size="icon" onClick={() => scroll('left')} className="rounded-full bg-white hover:bg-gray-100">
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <Button variant="outline" size="icon" onClick={() => scroll('right')} className="rounded-full bg-white hover:bg-gray-100">
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>

        <div 
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-8 snap-x scrollbar-hide"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {courses.map((course, i) => (
            <div key={i} className="min-w-[300px] md:min-w-[350px] bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 snap-start flex flex-col border border-gray-100">
              <div className="p-6 flex-grow">
                <div className="flex justify-between items-start mb-4">
                  <span className={`px-3 py-1 text-xs font-bold rounded-full ${
                    course.provider === 'AWS' ? 'bg-orange-100 text-orange-700' :
                    course.provider === 'Azure' ? 'bg-blue-100 text-blue-700' :
                    'bg-green-100 text-green-700'
                  }`}>
                    {course.provider}
                  </span>
                  <span className="font-bold text-[#1E293B]">{course.price}</span>
                </div>
                <h3 className="font-bold text-xl text-[#1E293B] mb-4 line-clamp-2 min-h-[56px]">{course.title}</h3>
                <div className="flex items-center gap-4 text-sm text-gray-600 mb-6">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="font-semibold text-gray-800">{course.rating}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4 text-gray-400" />
                    <span>{course.learners}</span>
                  </div>
                </div>
              </div>
              <div className="p-4 border-t border-gray-100">
                {course.isLink ? (
                  <Link to="/courses/aws/aws-certified-cloud-practitioner" className="w-full flex">
                    <Button className="w-full bg-[#1E293B] hover:bg-[#0EA5E9] text-white transition-colors">View Course</Button>
                  </Link>
                ) : (
                  <Button onClick={handleNotImplemented} className="w-full bg-[#1E293B] hover:bg-[#0EA5E9] text-white transition-colors">View Course</Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularCoursesCarousel;
