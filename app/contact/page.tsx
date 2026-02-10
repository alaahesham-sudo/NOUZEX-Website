"use client";

import { useEffect, useState } from "react";
import Header from "@/components/ui/header";
import Footer from "@/components/ui/footer";
import EgyptFlag from "@/components/ui/egypt-flag";
import USAFlag from "@/components/ui/usa-flag";
import AOS from "aos";
import "aos/dist/aos.css";

const contactMethods = [
  {
    title: "Locations",
    value: "Cairo, Egypt",
    value2: "USA, FL",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    link: "#",
    isFlag: true,
    isDualLocation: true
  },
  {
    title: "Email",
    value: "Info@nouzex.com",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    link: "mailto:Info@nouzex.com"
  },
  {
    title: "Phone",
    value: "+201007711574",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    link: "tel:+201007711574"
  },
  {
    title: "Business Hours",
    value: "09:00 am – 05:00 pm",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    link: "#"
  }
];

const serviceOptions = [
  "AI-Powered Candidate Screening",
  "Rapid Talent Placement",
  "Cross-Industry Talent Acquisition",
  "Global Talent Network",
  "Strategic Talent Consulting",
  "Specialized Recruitment Programs",
  "Executive & C-Level Search",
  "Diversity & Inclusion Hiring",
  "General Inquiry",
  "Other"
];

export default function Contact() {
  const [submitStatus, setSubmitStatus] = useState<{ type: 'success' | 'error' | null; message: string }>({ type: null, message: '' });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    AOS.init({
      once: true,
      disable: "phone",
      duration: 700,
      easing: "ease-out-cubic",
    });
    AOS.refresh();
  }, []);

  const validateForm = (formData: FormData): { [key: string]: string } => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.get('name') || (formData.get('name') as string).trim() === '') {
      newErrors.name = 'Name is required';
    }

    const email = formData.get('email') as string;
    if (!email || email.trim() === '') {
      newErrors.email = 'Email is required';
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        newErrors.email = 'Please enter a valid email address';
      }
    }

    if (!formData.get('company') || (formData.get('company') as string).trim() === '') {
      newErrors.company = 'Company is required';
    }

    const phone = formData.get('phone') as string;
    if (!phone || phone.trim() === '') {
      newErrors.phone = 'Phone is required';
    } else {
      const phoneDigits = phone.replace(/\D/g, '');
      if (phoneDigits.length < 10) {
        newErrors.phone = 'Please enter a valid phone number (at least 10 digits)';
      }
    }

    if (!formData.get('country') || (formData.get('country') as string).trim() === '') {
      newErrors.country = 'Country is required';
    }

    if (!formData.get('hearAboutUs') || formData.get('hearAboutUs') === '') {
      newErrors.hearAboutUs = 'Please select how you heard about us';
    }

    if (!formData.get('serviceReason') || formData.get('serviceReason') === '') {
      newErrors.serviceReason = 'Service/Reason is required';
    }

    if (!formData.get('message') || (formData.get('message') as string).trim() === '') {
      newErrors.message = 'Message is required';
    }

    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (isSubmitting) {
      return;
    }
    
    setSubmitStatus({ type: null, message: '' });
    setErrors({});
    
    const form = e.currentTarget;
    const formData = new FormData(form);
    
    // Validate form
    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitStatus({ type: 'error', message: 'Please fill in all required fields correctly.' });
      setTimeout(() => {
        const firstErrorName = Object.keys(validationErrors)[0];
        const firstErrorField = form.querySelector(`[name="${firstErrorName}"]`) as HTMLElement;
        if (firstErrorField) {
          firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' });
          firstErrorField.focus();
        }
      }, 100);
      return;
    }

    setIsSubmitting(true);
    const submitButton = form.querySelector('button[type="submit"]') as HTMLButtonElement;
    const originalText = submitButton?.textContent || 'Send Message';

    try {
      const attachmentLink = formData.get('attachmentLink') as string;
      
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.get('name'),
          email: formData.get('email'),
          company: formData.get('company'),
          phone: formData.get('phone'),
          country: formData.get('country'),
          hearAboutUs: formData.get('hearAboutUs'),
          department: formData.get('department') || '',
          serviceReason: formData.get('serviceReason'),
          message: formData.get('message'),
        }),
      });
      
      const result = await response.json();
      
      if (result.success) {
        setSubmitStatus({ type: 'success', message: 'Message sent successfully! We will get back to you soon.' });
        form.reset();
        setErrors({});
        setTimeout(() => {
          const successElement = document.getElementById('submit-status');
          if (successElement) {
            successElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }, 100);
      } else {
        if (result.errors) {
          setErrors(result.errors);
          setSubmitStatus({ type: 'error', message: result.message || 'Please fix the errors below.' });
          setTimeout(() => {
            const firstErrorName = Object.keys(result.errors)[0];
            const firstErrorField = form.querySelector(`[name="${firstErrorName}"]`) as HTMLElement;
            if (firstErrorField) {
              firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' });
              firstErrorField.focus();
            }
          }, 100);
        } else {
          setSubmitStatus({ type: 'error', message: result.message || 'Failed to send message. Please try again.' });
        }
      }
    } catch (error) {
      setSubmitStatus({ type: 'error', message: 'An error occurred. Please check your connection and try again.' });
    } finally {
      setIsSubmitting(false);
      if (submitButton) {
        submitButton.textContent = originalText;
      }
    }
  };

  return (
    <>
      <Header />
      <main className="grow">
        {/* Hero Section */}
        <section className="relative min-h-[60vh] flex items-center pt-32 pb-20 overflow-hidden bg-black">
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl"></div>
          </div>
          <div className="relative mx-auto max-w-6xl px-4 sm:px-6 w-full">
            <div className="text-center" data-aos="zoom-y-out">
              <h1 className="mb-6 text-5xl font-bold md:text-6xl">
                <span className="bg-gradient-to-r from-indigo-300 via-purple-300 via-violet-300 to-indigo-400 bg-clip-text text-transparent">
                  Connect With Us
                </span>
              </h1>
              <p className="mb-4 text-2xl font-medium text-gray-100">
                "Connect with Us and Let's Find the Right Minds for Your Organization!"
              </p>
              <p className="text-lg font-semibold italic" style={{ color: '#8B6914' }}>
                "Where Minds Meet Opportunity"
              </p>
            </div>
          </div>
        </section>

        {/* Contact Info & Form Section */}
        <section className="relative py-20 bg-black">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-10 lg:grid-cols-2">
              {/* Contact Information Card */}
              <div 
                className="space-y-8 rounded-2xl bg-gradient-to-br from-slate-800/95 to-slate-900/95 backdrop-blur-xl border border-slate-700/50 shadow-2xl p-8 hover:border-[#8B6914]/50 hover:shadow-[#8B6914]/20 transition-all duration-500"
                data-aos="fade-right"
              >
                <div>
                  <h2 className="mb-2 text-3xl font-bold text-gray-50">NOUZEX</h2>
                  <p className="text-gray-400 font-medium">Get in touch with us</p>
                </div>
                
                <div className="space-y-6">
                  {contactMethods.map((method, index) => (
                    <div
                      key={index}
                      className="group flex items-start gap-4 p-4 rounded-xl bg-slate-900/50 border border-slate-700/30 hover:border-[#8B6914]/30 hover:bg-slate-800/50 transition-all duration-300"
                    >
                      <div className={`${method.isFlag && method.isDualLocation ? 'w-auto px-3 py-2' : 'w-12 h-12'} rounded-lg bg-gradient-to-br from-[#8B6914]/25 to-[#7A5A0F]/25 border border-[#8B6914]/30 flex items-center justify-center text-[#8B6914] flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                        {method.isFlag ? (
                          method.isDualLocation ? (
                            <div className="flex flex-row gap-2 items-center justify-center">
                              <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                              </svg>
                            </div>
                          ) : (
                            <svg width="24" height="16" viewBox="0 0 20 14" className="flex-shrink-0">
                              <rect width="20" height="14" fill="#ce1126"/>
                              <rect y="5.33" width="20" height="3.33" fill="#fff"/>
                              <rect y="10.67" width="20" height="3.33" fill="#000"/>
                              <path d="M6.67 7l-2-2-2 2h4z" fill="#fff"/>
                              <circle cx="10" cy="7" r="1.33" fill="#fff"/>
                            </svg>
                          )
                        ) : (
                          method.icon
                        )}
                      </div>
                      <div className="flex-1">
                        <h3 className="mb-1 text-sm font-bold text-gray-400 uppercase tracking-wider">
                          {method.title}
                        </h3>
                        {method.isDualLocation ? (
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <svg className="w-4 h-4 text-indigo-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                              </svg>
                              <p className="text-base text-gray-300 font-medium">
                                {method.value}
                              </p>
                            </div>
                            <div className="flex items-center gap-2">
                              <svg className="w-4 h-4 text-indigo-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                              </svg>
                              <p className="text-base text-gray-300 font-medium">
                                {method.value2}
                              </p>
                            </div>
                          </div>
                        ) : method.link && method.link !== "#" ? (
                          <a 
                            href={method.link}
                            className="text-base text-[#8B6914] hover:text-[#8B6914] transition-colors font-semibold block"
                          >
                            {method.value}
                          </a>
                        ) : (
                          <p className="text-base text-gray-300 font-medium">
                            {method.value}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <a 
                  href="https://www.google.com/maps/place/Cairo,+Egypt" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn w-full border border-slate-700 bg-slate-800/50 text-gray-100 shadow-xl hover:bg-slate-700/50 hover:border-[#8B6914]/50 hover:text-[#8B6914] hover:scale-105 transition-all duration-300 mt-6 px-6 py-3 rounded-xl font-semibold"
                >
                  Get Directions
                </a>
              </div>
              
              {/* Contact Form Card */}
              <div 
                className="rounded-2xl bg-gradient-to-br from-slate-800/95 to-slate-900/95 backdrop-blur-xl border border-slate-700/50 shadow-2xl p-8 hover:border-[#8B6914]/50 hover:shadow-[#8B6914]/20 transition-all duration-500"
                data-aos="fade-left"
              >
                <h3 className="mb-6 text-2xl font-bold text-gray-50">Drop us a line!</h3>
                
                {/* Success/Error Message */}
                {submitStatus.type && (
                  <div 
                    id="submit-status"
                    className={`mb-6 rounded-xl p-5 border-2 shadow-lg ${
                      submitStatus.type === 'success' 
                        ? 'bg-gradient-to-r from-green-500/20 to-emerald-500/20 border-green-500/70 text-green-300' 
                        : 'bg-gradient-to-r from-red-500/20 to-rose-500/20 border-red-500/70 text-red-300'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      {submitStatus.type === 'success' ? (
                        <svg className="w-7 h-7 flex-shrink-0 text-green-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      ) : (
                        <svg className="w-7 h-7 flex-shrink-0 text-red-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      )}
                      <div className="flex-1">
                        <p className="font-bold text-base leading-relaxed">{submitStatus.message}</p>
                      </div>
                    </div>
                  </div>
                )}
                
                <form className="space-y-5" onSubmit={handleSubmit}>
                  <div className="space-y-2">
                    <label className="block text-sm font-bold text-gray-100">
                      Name <span className="text-[#8B6914]">*</span>
                    </label>
                    <input 
                      type="text" 
                      name="name"
                      placeholder="Enter your full name" 
                      className={`w-full rounded-xl border px-4 py-3 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 text-base font-medium transition-all duration-300 ${
                        errors.name 
                          ? 'border-red-500 bg-red-500/10 focus:ring-red-500/50' 
                          : 'border-slate-700 bg-slate-900/50 focus:border-[#8B6914] focus:ring-[#8B6914]/50'
                      }`}
                      required
                    />
                    {errors.name && (
                      <p className="text-sm text-red-400 font-medium">{errors.name}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-bold text-gray-100">
                      Email <span className="text-[#8B6914]">*</span>
                    </label>
                    <input 
                      type="email" 
                      name="email"
                      placeholder="Enter your email" 
                      className={`w-full rounded-xl border px-4 py-3 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 text-base font-medium transition-all duration-300 ${
                        errors.email 
                          ? 'border-red-500 bg-red-500/10 focus:ring-red-500/50' 
                          : 'border-slate-700 bg-slate-900/50 focus:border-[#8B6914] focus:ring-[#8B6914]/50'
                      }`}
                      required
                    />
                    {errors.email && (
                      <p className="text-sm text-red-400 font-medium">{errors.email}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-bold text-gray-100">
                      Company <span className="text-[#8B6914]">*</span>
                    </label>
                    <input 
                      type="text" 
                      name="company"
                      placeholder="Enter company name" 
                      className={`w-full rounded-xl border px-4 py-3 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 text-base font-medium transition-all duration-300 ${
                        errors.company 
                          ? 'border-red-500 bg-red-500/10 focus:ring-red-500/50' 
                          : 'border-slate-700 bg-slate-900/50 focus:border-[#8B6914] focus:ring-[#8B6914]/50'
                      }`}
                      required
                    />
                    {errors.company && (
                      <p className="text-sm text-red-400 font-medium">{errors.company}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-bold text-gray-100">
                      Phone <span className="text-[#8B6914]">*</span>
                    </label>
                    <input 
                      type="tel" 
                      name="phone"
                      placeholder="Enter contact number" 
                      className={`w-full rounded-xl border px-4 py-3 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 text-base font-medium transition-all duration-300 ${
                        errors.phone 
                          ? 'border-red-500 bg-red-500/10 focus:ring-red-500/50' 
                          : 'border-slate-700 bg-slate-900/50 focus:border-[#8B6914] focus:ring-[#8B6914]/50'
                      }`}
                      required
                    />
                    {errors.phone && (
                      <p className="text-sm text-red-400 font-medium">{errors.phone}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-bold text-gray-100">
                      Country <span className="text-[#8B6914]">*</span>
                    </label>
                    <input 
                      type="text" 
                      name="country"
                      placeholder="Enter your country" 
                      className={`w-full rounded-xl border px-4 py-3 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 text-base font-medium transition-all duration-300 ${
                        errors.country 
                          ? 'border-red-500 bg-red-500/10 focus:ring-red-500/50' 
                          : 'border-slate-700 bg-slate-900/50 focus:border-[#8B6914] focus:ring-[#8B6914]/50'
                      }`}
                      required
                    />
                    {errors.country && (
                      <p className="text-sm text-red-400 font-medium">{errors.country}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-bold text-gray-100">
                      How did you hear about us? <span className="text-[#8B6914]">*</span>
                    </label>
                    <select 
                      name="hearAboutUs"
                      className={`w-full rounded-xl border px-4 py-3 text-gray-100 focus:outline-none focus:ring-2 text-base font-medium transition-all duration-300 ${
                        errors.hearAboutUs 
                          ? 'border-red-500 bg-red-500/10 focus:ring-red-500/50' 
                          : 'border-slate-700 bg-slate-900/50 focus:border-[#8B6914] focus:ring-[#8B6914]/50'
                      }`}
                      required
                    >
                      <option value="">Select an option</option>
                      <option value="Google Search">Google Search</option>
                      <option value="LinkedIn">LinkedIn</option>
                      <option value="Facebook">Facebook</option>
                      <option value="Referral">Referral</option>
                      <option value="Other">Other</option>
                    </select>
                    {errors.hearAboutUs && (
                      <p className="text-sm text-red-400 font-medium">{errors.hearAboutUs}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-bold text-gray-100">
                      Department
                    </label>
                    <input 
                      type="text" 
                      name="department"
                      placeholder="Enter department (optional)" 
                      className={`w-full rounded-xl border px-4 py-3 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 text-base font-medium transition-all duration-300 ${
                        errors.department 
                          ? 'border-red-500 bg-red-500/10 focus:ring-red-500/50' 
                          : 'border-slate-700 bg-slate-900/50 focus:border-[#8B6914] focus:ring-[#8B6914]/50'
                      }`}
                    />
                    {errors.department && (
                      <p className="text-sm text-red-400 font-medium">{errors.department}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-bold text-gray-100">
                      Service/Reason <span className="text-[#8B6914]">*</span>
                    </label>
                    <select 
                      name="serviceReason"
                      className={`w-full rounded-xl border px-4 py-3 text-gray-100 focus:outline-none focus:ring-2 text-base font-medium transition-all duration-300 ${
                        errors.serviceReason 
                          ? 'border-red-500 bg-red-500/10 focus:ring-red-500/50' 
                          : 'border-slate-700 bg-slate-900/50 focus:border-[#8B6914] focus:ring-[#8B6914]/50'
                      }`}
                      required
                    >
                      <option value="">Select a service or inquiry type</option>
                      {serviceOptions.map((service, index) => (
                        <option key={index} value={service}>{service}</option>
                      ))}
                    </select>
                    {errors.serviceReason && (
                      <p className="text-sm text-red-400 font-medium">{errors.serviceReason}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-bold text-gray-100">
                      Message <span className="text-[#8B6914]">*</span>
                    </label>
                    <textarea 
                      name="message"
                      placeholder="Tell us how we can help" 
                      rows={6} 
                      className={`w-full rounded-xl border px-4 py-3 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 text-base font-medium transition-all duration-300 resize-none ${
                        errors.message 
                          ? 'border-red-500 bg-red-500/10 focus:ring-red-500/50' 
                          : 'border-slate-700 bg-slate-900/50 focus:border-[#8B6914] focus:ring-[#8B6914]/50'
                      }`}
                      required
                    ></textarea>
                    {errors.message && (
                      <p className="text-sm text-red-400 font-medium">{errors.message}</p>
                    )}
                  </div>


                  <div className="pt-4 border-t border-slate-700/50">
                    <p className="text-xs text-gray-500 font-medium mb-6">
                      This site is protected by reCAPTCHA and the Google Privacy Policy and Terms of Service apply.
                    </p>
                    <div className="flex gap-4">
                      <button 
                        type="submit" 
                        disabled={isSubmitting}
                        className="btn flex-1 bg-gradient-to-r from-[#7A5A0F] via-[#8B6914] to-[#7A5A0F] text-white shadow-xl shadow-[#8B6914]/30 hover:shadow-[#8B6914]/50 hover:scale-105 transition-all duration-300 py-4 rounded-xl font-bold disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                      >
                        {isSubmitting ? 'Sending...' : 'Send Message'}
                      </button>
                      <button 
                        type="button" 
                        onClick={() => {
                          const form = document.querySelector('form') as HTMLFormElement;
                          form?.reset();
                          setErrors({});
                          setSubmitStatus({ type: null, message: '' });
                        }}
                        className="btn border border-slate-700 bg-slate-800/50 text-gray-100 shadow-xl hover:bg-slate-700/50 hover:border-[#8B6914]/50 hover:text-[#8B6914] hover:scale-105 transition-all duration-300 py-4 px-6 rounded-xl font-semibold"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}