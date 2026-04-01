
import React from 'react';
import CourseCard from '@/components/CourseCard';

const CoursesSection = () => {
  const courses = [
    {
      name: 'AWS Solutions Architect',
      description: 'Master AWS cloud architecture and design scalable, reliable solutions. Learn EC2, S3, RDS, Lambda, and more to become a certified AWS Solutions Architect.',
      duration: '12 weeks',
      level: 'Intermediate',
    },
    {
      name: 'Azure Administrator',
      description: 'Become proficient in Microsoft Azure administration. Learn to manage Azure subscriptions, resources, storage, networking, and virtual machines.',
      duration: '10 weeks',
      level: 'Intermediate',
    },
    {
      name: 'Google Cloud Associate',
      description: 'Get certified in Google Cloud Platform fundamentals. Learn GCP services, compute engine, cloud storage, networking, and security essentials.',
      duration: '8 weeks',
      level: 'Beginner',
    },
    {
      name: 'Data Engineering with Python',
      description: 'Master data engineering using Python, pandas, NumPy, and cloud-based data warehouses. Build robust ETL pipelines and data processing systems.',
      duration: '14 weeks',
      level: 'Advanced',
    },
    {
      name: 'AI/ML Fundamentals',
      description: 'Explore artificial intelligence and machine learning concepts. Learn Python, TensorFlow, neural networks, and deploy ML models on cloud platforms.',
      duration: '16 weeks',
      level: 'Advanced',
    },
  ];

  return (
    <section id="courses" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Certification Courses
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Industry-recognized certifications designed to transform your career in cloud computing and IT
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <CourseCard key={index} course={course} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoursesSection;
