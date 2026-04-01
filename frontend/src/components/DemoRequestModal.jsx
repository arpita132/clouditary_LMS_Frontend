
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/lib/customSupabaseClient';

const DemoRequestModal = ({ isOpen, onClose }) => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    course: '',
    requirements: ''
  });
  const [errors, setErrors] = useState({});

  const courses = [
    { value: 'aws', label: 'AWS Certification' },
    { value: 'azure', label: 'Microsoft Azure' },
    { value: 'gcp', label: 'Google Cloud Platform' },
    { value: 'data-engineering', label: 'Data Engineering' },
    { value: 'ai-ml', label: 'AI & Machine Learning' }
  ];

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full Name is required';
    
    if (!formData.phone.trim()) {
      newErrors.phone = 'Contact Number is required';
    } else if (!/^\d{10,}$/.test(formData.phone.replace(/[\s-]/g, ''))) {
      newErrors.phone = 'Please enter a valid phone number (min 10 digits)';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.course) newErrors.course = 'Please select a course';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleCourseChange = (value) => {
    setFormData(prev => ({ ...prev, course: value }));
    if (errors.course) setErrors(prev => ({ ...prev, course: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const { error } = await supabase.from('demo_requests').insert([{
        name: formData.fullName,
        contact_number: formData.phone,
        email: formData.email,
        course_interest: formData.course,
        requirements: formData.requirements
      }]);

      if (error) throw error;

      toast({
        title: "Demo request submitted successfully!",
        description: "Thank you! Our team will contact you shortly to schedule your demo.",
      });
      
      setFormData({ fullName: '', phone: '', email: '', course: '', requirements: '' });
      onClose();
    } catch (error) {
      console.error('Error submitting form:', error);
      toast({
        variant: "destructive",
        title: "Submission Failed",
        description: error.message || "There was an error submitting your request. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px] bg-white text-gray-900">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-gray-900">Request a Demo</DialogTitle>
          <DialogDescription className="text-gray-500">
            Fill out the form below and we'll schedule a personalized demo for you.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div>
            <Label htmlFor="fullName" className="text-gray-900 font-medium">Full Name <span className="text-red-500">*</span></Label>
            <Input
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              className={`mt-1.5 text-gray-900 bg-white border ${errors.fullName ? 'border-red-500 focus-visible:ring-red-500' : 'border-gray-300'}`}
              placeholder="John Doe"
            />
            {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
          </div>

          <div>
            <Label htmlFor="phone" className="text-gray-900 font-medium">Contact Number <span className="text-red-500">*</span></Label>
            <Input
              id="phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              className={`mt-1.5 text-gray-900 bg-white border ${errors.phone ? 'border-red-500 focus-visible:ring-red-500' : 'border-gray-300'}`}
              placeholder="8287791155"
            />
            {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
          </div>

          <div>
            <Label htmlFor="email" className="text-gray-900 font-medium">Email Address <span className="text-red-500">*</span></Label>
            <Input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              className={`mt-1.5 text-gray-900 bg-white border ${errors.email ? 'border-red-500 focus-visible:ring-red-500' : 'border-gray-300'}`}
              placeholder="info@clouditary.com"
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
          </div>

          <div>
            <Label htmlFor="course" className="text-gray-900 font-medium">Course Interest <span className="text-red-500">*</span></Label>
            <div className="mt-1.5">
              <Select value={formData.course} onValueChange={handleCourseChange}>
                <SelectTrigger className={`w-full bg-white text-gray-900 border ${errors.course ? 'border-red-500 focus:ring-red-500' : 'border-gray-300'}`}>
                  <SelectValue placeholder="Select a course" />
                </SelectTrigger>
                <SelectContent className="bg-white">
                  {courses.map((course) => (
                    <SelectItem key={course.value} value={course.value} className="text-gray-900 cursor-pointer">
                      {course.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            {errors.course && <p className="text-red-500 text-xs mt-1">{errors.course}</p>}
          </div>

          <div>
            <Label htmlFor="requirements" className="text-gray-900 font-medium">Specific Requirements</Label>
            <Textarea
              id="requirements"
              name="requirements"
              value={formData.requirements}
              onChange={handleChange}
              rows={3}
              className="mt-1.5 text-gray-900 bg-white border border-gray-300 resize-none"
              placeholder="Tell us what you're looking to learn..."
            />
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-[#0EA5E9] hover:bg-[#0284C7] text-white font-semibold py-2.5 rounded-lg mt-2"
          >
            {isSubmitting ? 'Submitting...' : 'Submit Request'}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default DemoRequestModal;
