
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Cloud, Server, Database, Shield, LayoutGrid, Terminal, Cpu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { coursesData } from '@/data/coursesData';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { toast } = useToast();

  const handleNotImplemented = () => {
    toast({
      title: "Coming Soon",
      description: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  const closeMenu = () => setIsMenuOpen(false);

  const awsCourses = coursesData.filter(c => c.provider === 'AWS');
  const azureCourses = coursesData.filter(c => c.provider === 'Azure');
  const gcpCourses = coursesData.filter(c => c.provider === 'GCP');

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b shadow-sm">
      <div className="container mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center">
          <img 
            src="https://horizons-cdn.hostinger.com/af239f46-9306-46fa-8afa-8c2095d6535e/66495a843ba10e96700a74ef2edc4e73.jpg" 
            alt="Clouditary - Grow in the Cloud" 
            className="h-10 w-auto object-contain"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          <Link to="/" className="text-gray-600 hover:text-[#0EA5E9] font-medium transition-colors">Home</Link>
          
          <div className="group relative">
            <Link to="/courses" className="text-gray-600 hover:text-[#0EA5E9] font-medium transition-colors py-8 inline-block">Courses</Link>
            <div className="absolute top-full left-1/2 -translate-x-1/2 w-[850px] bg-white border shadow-xl rounded-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 p-6 grid grid-cols-3 gap-8">
              <div>
                <Link to="/courses/aws" className="font-bold text-[#1E293B] mb-4 flex items-center gap-2 hover:text-[#0EA5E9]">
                  <Server className="h-5 w-5 text-[#0EA5E9]" /> Amazon AWS
                </Link>
                <ul className="space-y-3">
                  {awsCourses.map((c) => (
                    <li key={c.id}>
                      <Link to={c.slug} className="text-sm text-gray-600 hover:text-[#0EA5E9] hover:underline line-clamp-1" title={c.title}>
                        {c.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <Link to="/courses/azure" className="font-bold text-[#1E293B] mb-4 flex items-center gap-2 hover:text-[#10B981]">
                  <Database className="h-5 w-5 text-[#10B981]" /> Microsoft Azure
                </Link>
                <ul className="space-y-3">
                  {azureCourses.map((c) => (
                    <li key={c.id}>
                      <Link to={c.slug} className="text-sm text-gray-600 hover:text-[#10B981] hover:underline line-clamp-1" title={c.title}>
                        {c.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <Link to="/courses/gcp" className="font-bold text-[#1E293B] mb-4 flex items-center gap-2 hover:text-blue-500">
                  <Cloud className="h-5 w-5 text-blue-500" /> Google Cloud
                </Link>
                <ul className="space-y-3">
                  {gcpCourses.map((c) => (
                    <li key={c.id}>
                      <Link to={c.slug} className="text-sm text-gray-600 hover:text-blue-500 hover:underline line-clamp-1" title={c.title}>
                        {c.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="col-span-3 pt-6 border-t mt-2">
                <div className="flex flex-wrap gap-4 justify-center">
                  {[
                    { i: Terminal, n: "Hands-on Labs" }, { i: Cpu, n: "ML & AI" }, { i: Shield, n: "Cyber Security" }, { i: LayoutGrid, n: "DevOps" }
                  ].map((c, i) => (
                    <button key={i} onClick={handleNotImplemented} className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-[#0EA5E9] bg-gray-50 px-3 py-2 rounded-lg hover:bg-gray-100">
                      <c.i className="h-4 w-4" /> {c.n}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          <Link to="/certifications" className="text-gray-600 hover:text-[#0EA5E9] font-medium transition-colors">Certifications</Link>
          <button onClick={handleNotImplemented} className="text-gray-600 hover:text-[#0EA5E9] font-medium transition-colors">Resources</button>
          <Link to="/about" className="text-gray-600 hover:text-[#0EA5E9] font-medium transition-colors">About</Link>
          <Link to="/contact" className="text-gray-600 hover:text-[#0EA5E9] font-medium transition-colors">Contact</Link>
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <Button variant="outline" onClick={handleNotImplemented} className="border-[#0EA5E9] text-[#0EA5E9] hover:bg-[#0EA5E9] hover:text-white min-h-[48px]">Log In</Button>
          <Button onClick={handleNotImplemented} className="bg-[#10B981] hover:bg-[#059669] text-white min-h-[48px]">Get Started</Button>
        </div>

        <button className="lg:hidden text-gray-600 touch-target flex items-center justify-center" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t p-4 absolute top-full left-0 right-0 shadow-lg max-h-[85vh] overflow-y-auto">
          <nav className="flex flex-col gap-2">
            <Link to="/" className="text-lg font-medium text-gray-800 border-b py-3" onClick={closeMenu}>Home</Link>
            <Link to="/courses" className="text-lg font-medium text-gray-800 border-b py-3" onClick={closeMenu}>All Courses</Link>
            
            <div className="pl-4 space-y-1 py-2">
              <p className="font-bold text-[#0EA5E9] py-2">AWS</p>
              {awsCourses.map(c => <Link key={c.id} to={c.slug} onClick={closeMenu} className="block text-gray-600 text-sm py-2">{c.title}</Link>)}
              
              <p className="font-bold text-[#10B981] mt-2 py-2">Azure</p>
              {azureCourses.map(c => <Link key={c.id} to={c.slug} onClick={closeMenu} className="block text-gray-600 text-sm py-2">{c.title}</Link>)}
              
              <p className="font-bold text-blue-500 mt-2 py-2">GCP</p>
              {gcpCourses.map(c => <Link key={c.id} to={c.slug} onClick={closeMenu} className="block text-gray-600 text-sm py-2">{c.title}</Link>)}
            </div>

            <Link to="/certifications" className="text-left text-lg font-medium text-gray-800 border-b py-3 mt-2" onClick={closeMenu}>Certifications</Link>
            <Link to="/about" className="text-left text-lg font-medium text-gray-800 border-b py-3" onClick={closeMenu}>About</Link>
            <Link to="/contact" className="text-left text-lg font-medium text-gray-800 border-b py-3" onClick={closeMenu}>Contact</Link>
            <div className="flex flex-col gap-3 mt-4 pt-4 border-t">
              <Button variant="outline" onClick={handleNotImplemented} className="w-full min-h-[48px]">Log In</Button>
              <Button onClick={handleNotImplemented} className="w-full bg-[#10B981] text-white min-h-[48px]">Get Started</Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
