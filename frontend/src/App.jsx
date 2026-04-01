
import React from 'react';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import ScrollToTop from '@/components/ScrollToTop';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HomePage from '@/pages/HomePage';
import CoursesListingPage from '@/pages/CoursesListingPage';
import AWSCoursesPage from '@/pages/AWSCoursesPage';
import AzureCoursesPage from '@/pages/AzureCoursesPage';
import GCPCoursesPage from '@/pages/GCPCoursesPage';
import DynamicCoursePage from '@/pages/DynamicCoursePage';
import AboutPage from '@/pages/AboutPage';
import ContactPage from '@/pages/ContactPage';
import CertificationsPage from '@/pages/CertificationsPage';
import WhatsAppButton from '@/components/WhatsAppButton';
import { Toaster } from '@/components/ui/toaster';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col relative">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            
            {/* Listing Pages */}
            <Route path="/courses" element={<CoursesListingPage />} />
            <Route path="/courses/aws" element={<AWSCoursesPage />} />
            <Route path="/courses/azure" element={<AzureCoursesPage />} />
            <Route path="/courses/gcp" element={<GCPCoursesPage />} />
            
            {/* Certifications Page */}
            <Route path="/certifications" element={<CertificationsPage />} />

            {/* Info Pages */}
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />

            {/* Dynamic Course Detail Route - handles all 15 courses */}
            <Route path="/courses/:provider/:courseId" element={<DynamicCoursePage />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppButton />
        <Toaster />
      </div>
    </Router>
  );
}

export default App;
