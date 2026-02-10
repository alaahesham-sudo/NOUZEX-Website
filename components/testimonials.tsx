"use client";

import { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const testimonialCategories = [
  {
    id: "all",
    name: "All Reviews",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
      </svg>
    )
  },
  {
    id: "technology",
    name: "Technology",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    )
  },
  {
    id: "healthcare",
    name: "Healthcare",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    )
  },
  {
    id: "finance",
    name: "Finance",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    )
  },
  {
    id: "manufacturing",
    name: "Manufacturing",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    )
  },
  {
    id: "startups",
    name: "Startups",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    )
  }
];

const testimonials = [
  {
    id: 1,
    category: "technology",
    name: "Michael Chen",
    role: "CTO",
    company: "TechFlow Solutions",
    rating: 5,
    text: "NOUZEX's AI-powered screening found us the perfect senior developer in just 3 days. Their intelligent matching system understood our technical requirements and cultural needs. The candidate they placed has been exceptional.",
    highlight: "Perfect match in just 3 days"
  },
  {
    id: 2,
    category: "healthcare",
    name: "Dr. Sarah Martinez",
    role: "HR Director",
    company: "Metro Health Systems",
    rating: 5,
    text: "We needed 15 healthcare professionals across multiple specialties. NOUZEX delivered all positions within 6 weeks. Their global talent network and understanding of healthcare requirements made all the difference.",
    highlight: "15 positions filled in 6 weeks"
  },
  {
    id: 3,
    category: "finance",
    name: "James Thompson",
    role: "VP of Talent",
    company: "Global Finance Corp",
    rating: 5,
    text: "NOUZEX's executive search service found us a CFO who perfectly aligned with our company culture. Their strategic approach and attention to detail saved us months of searching. Outstanding service.",
    highlight: "Perfect cultural alignment"
  },
  {
    id: 4,
    category: "technology",
    name: "Jennifer Walsh",
    role: "Engineering Manager",
    company: "CloudScale Technologies",
    rating: 5,
    text: "Their AI screening system filtered through 500+ resumes and identified the top 5 candidates instantly. We hired 3 of them. The time and cost savings have been remarkable.",
    highlight: "500+ resumes filtered instantly"
  },
  {
    id: 5,
    category: "startups",
    name: "Robert Kim",
    role: "Founder & CEO",
    company: "InnovateLab",
    rating: 5,
    text: "As a startup, we needed rapid hiring without compromising quality. NOUZEX delivered exactly that. They understood our budget constraints and found amazing talent that fit our culture perfectly.",
    highlight: "Rapid hiring without compromise"
  },
  {
    id: 6,
    category: "manufacturing",
    name: "Patricia Williams",
    role: "Operations Director",
    company: "Advanced Manufacturing Inc",
    rating: 5,
    text: "NOUZEX helped us build an entire operations team across 3 countries. Their global reach and understanding of manufacturing roles made the process seamless. Highly professional and efficient.",
    highlight: "Global team building expertise"
  },
  {
    id: 7,
    category: "technology",
    name: "David Rodriguez",
    role: "VP of Engineering",
    company: "DataSync Software",
    rating: 5,
    text: "We needed specialized AI/ML engineers. NOUZEX's cross-industry expertise meant they could find talent from various backgrounds. The candidates they provided were top-tier and ready to contribute immediately.",
    highlight: "Top-tier specialized talent"
  },
  {
    id: 8,
    category: "healthcare",
    name: "Lisa Anderson",
    role: "Chief Medical Officer",
    company: "Regional Health Network",
    rating: 5,
    text: "NOUZEX's diversity and inclusion hiring program helped us build a more diverse medical team. Their commitment to finding the right minds, regardless of background, has strengthened our organization.",
    highlight: "Diverse, inclusive team building"
  },
  {
    id: 9,
    category: "finance",
    name: "Thomas Brown",
    role: "Head of HR",
    company: "Investment Partners Group",
    rating: 5,
    text: "Their strategic talent consulting provided insights we didn't even know we needed. The market analysis and hiring efficiency metrics helped us optimize our entire recruitment process.",
    highlight: "Strategic insights and optimization"
  },
  {
    id: 10,
    category: "startups",
    name: "Amanda Foster",
    role: "Co-Founder",
    company: "StartupVenture",
    rating: 5,
    text: "NOUZEX understood our startup needs perfectly. They found us contract and freelance talent when we needed flexibility, and full-time hires when we were ready to scale. Incredibly adaptable service.",
    highlight: "Flexible, adaptable solutions"
  },
  {
    id: 11,
    category: "manufacturing",
    name: "Maria Garcia",
    role: "Plant Manager",
    company: "Industrial Solutions Ltd",
    rating: 5,
    text: "We needed engineers and production managers urgently. NOUZEX's rapid placement service delivered qualified candidates in record time. Every hire has been a great fit for our operations.",
    highlight: "Urgent placements delivered"
  },
  {
    id: 12,
    category: "technology",
    name: "Kevin Johnson",
    role: "VP of Product",
    company: "SaaS Innovations",
    rating: 5,
    text: "NOUZEX's bulk recruitment solution helped us scale our product team from 10 to 50 in 4 months. Their systematic approach and quality control ensured every hire met our high standards.",
    highlight: "Scaled from 10 to 50 in 4 months"
  }
];

export default function Testimonials() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredTestimonials = activeCategory === "all" 
    ? testimonials 
    : testimonials.filter(t => t.category === activeCategory);

  useEffect(() => {
    // Delay to ensure DOM is fully loaded
    const timer = setTimeout(() => {
      AOS.init({
        once: true,
        disable: "phone",
        duration: 700,
        easing: "ease-out-cubic",
      });
      // Force refresh after initialization
      AOS.refresh();
      // Additional refresh after a short delay to catch any late-loading elements
      setTimeout(() => {
        AOS.refresh();
      }, 100);
    }, 50);

    // Also refresh on window load
    const handleLoad = () => {
      AOS.refresh();
    };
    window.addEventListener('load', handleLoad);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('load', handleLoad);
    };
  }, []);

  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-blue-950/40 via-indigo-950/30 to-slate-950"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_70%)]"></div>
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-12" data-aos="zoom-y-out">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-500/40 bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-violet-500/20 backdrop-blur-sm px-6 py-2.5 shadow-xl shadow-indigo-500/20">
            <svg className="w-4 h-4 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
            </svg>
            <span className="bg-gradient-to-r from-indigo-300 via-purple-300 to-violet-300 bg-clip-text text-transparent font-semibold">Client Testimonials</span>
          </div>
          <h2 className="mb-4 text-4xl font-bold md:text-5xl">
            <span className="bg-gradient-to-r from-indigo-300 via-purple-300 via-violet-300 to-indigo-400 bg-clip-text text-transparent">
              What Our Clients Say
            </span>
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto font-medium">
            Real feedback from companies across industries who found the perfect talent through NOUZEX
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12" data-aos="fade-up">
          {testimonialCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`group flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 hover-scale ${
                activeCategory === category.id
                  ? "bg-gradient-to-r from-indigo-600 via-purple-600 to-violet-600 text-white shadow-lg shadow-indigo-500/30 scale-105"
                  : "bg-slate-800/50 text-gray-300 border border-slate-700/50 hover:border-indigo-500/50 hover:text-indigo-400 hover:scale-105"
              }`}
            >
              <span className={activeCategory === category.id ? "text-white" : "text-indigo-400"}>{category.icon}</span>
              {category.name}
            </button>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredTestimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="group relative rounded-2xl bg-gradient-to-br from-slate-800/95 to-slate-900/95 backdrop-blur-xl p-6 border border-slate-700/50 shadow-xl hover:border-indigo-500/50 hover:shadow-indigo-500/20 transition-all duration-500 hover:scale-105 hover:-translate-y-2 hover-lift hover-glow animate-card-lift"
              data-aos="zoom-y-out"
              data-aos-delay={index * 50}
            >
              {/* Glow effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-500"></div>
              
              <div className="relative z-10">
                {/* Rating Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-5 h-5 text-indigo-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-gray-200 leading-relaxed mb-4 font-medium">
                  "{testimonial.text}"
                </p>

                {/* Highlight */}
                <div className="mb-4 p-3 rounded-lg bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-violet-500/10 border border-indigo-500/20">
                  <p className="text-sm font-bold text-indigo-400">
                    {testimonial.highlight}
                  </p>
                </div>

                {/* Author Info */}
                <div className="flex items-center gap-3 pt-4 border-t border-slate-700/50">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500/30 to-purple-500/30 border border-indigo-500/40 flex items-center justify-center text-indigo-400 font-bold text-lg">
                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-50 group-hover:text-indigo-400 transition-colors">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-gray-400 font-medium">
                      {testimonial.role}
                    </p>
                    <p className="text-xs text-gray-500 font-medium">
                      {testimonial.company}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center" data-aos="zoom-y-out" data-aos-delay={400}>
          <p className="text-gray-300 mb-6 font-medium text-lg">
            Join hundreds of companies who trust NOUZEX to find the right minds
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-violet-600 text-white font-bold shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/50 hover:scale-105 transition-all duration-300 hover-shine"
          >
            Get Started Today
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}