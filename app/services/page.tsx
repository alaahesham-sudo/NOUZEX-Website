"use client";

import { useState, useEffect } from "react";
import Header from "@/components/ui/header";
import Footer from "@/components/ui/footer";
import AOS from "aos";
import "aos/dist/aos.css";

const serviceCategories = [
  {
    id: 1,
    title: "AI-Powered Candidate Screening",
    description: "Intelligent talent matching that goes beyond traditional resume screening.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    services: [
      {
        title: "Intelligent Skill Matching",
        description: "AI analyzes skills, experience, and qualifications to identify the perfect candidates for your roles."
      },
      {
        title: "Cultural Fit Assessment",
        description: "Beyond qualifications, we assess organizational alignment and long-term potential for successful placements."
      },
      {
        title: "Automated Resume Screening",
        description: "Rapid analysis of thousands of resumes to surface top candidates in minutes, not days."
      },
      {
        title: "Predictive Performance Analytics",
        description: "Data-driven insights on candidate potential and success probability based on historical patterns."
      },
      {
        title: "Multi-Criteria Candidate Ranking",
        description: "Comprehensive scoring system that evaluates technical skills, soft skills, and cultural compatibility."
      }
    ]
  },
  {
    id: 2,
    title: "Rapid Talent Placement",
    description: "Fast, efficient hiring solutions that reduce time-to-fill and improve placement success.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    services: [
      {
        title: "Express Hiring Services",
        description: "Urgent placement solutions for critical roles with reduced time-to-hire without compromising quality."
      },
      {
        title: "Pre-Screened Candidate Database",
        description: "Access to a massive, continuously updated database of pre-qualified professionals ready for immediate placement."
      },
      {
        title: "Bulk Recruitment Solutions",
        description: "Efficient hiring for multiple positions simultaneously, perfect for scaling teams or opening new locations."
      },
      {
        title: "Executive & C-Level Search",
        description: "Specialized recruitment for senior leadership positions with discreet, high-touch service."
      }
    ]
  },
  {
    id: 3,
    title: "Cross-Industry Talent Acquisition",
    description: "Expert recruitment across all industries, from tech to healthcare to finance and beyond.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    services: [
      {
        title: "Technology & Software",
        description: "Developers, engineers, product managers, and tech leaders across all stacks and platforms."
      },
      {
        title: "Healthcare & Medical",
        description: "Healthcare professionals, medical staff, administrators, and specialized medical roles."
      },
      {
        title: "Finance & Banking",
        description: "Financial analysts, accountants, bankers, and finance executives for all levels."
      },
      {
        title: "Manufacturing & Engineering",
        description: "Engineers, production managers, quality control specialists, and operations leaders."
      },
      {
        title: "Sales & Marketing",
        description: "Sales professionals, marketing specialists, business development, and customer success roles."
      },
      {
        title: "Operations & Management",
        description: "Operations managers, project managers, consultants, and business analysts."
      }
    ]
  },
  {
    id: 4,
    title: "Global Talent Network",
    description: "Access to talent worldwide, with expertise in multiple countries and regions.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    services: [
      {
        title: "Multi-Country Recruitment",
        description: "Serving clients in Egypt, USA, UK, Canada, Philippines, Pakistan, UAE, and beyond."
      },
      {
        title: "Remote & Hybrid Talent",
        description: "Specialized sourcing for remote, hybrid, and distributed team positions."
      },
      {
        title: "International Relocation Support",
        description: "Assistance with visa processing, relocation, and onboarding for international hires."
      },
      {
        title: "Time Zone Optimization",
        description: "Finding talent in optimal time zones for seamless collaboration with your team."
      }
    ]
  },
  {
    id: 5,
    title: "Strategic Talent Consulting",
    description: "Data-driven insights and strategic guidance for smarter workforce decisions.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    services: [
      {
        title: "Talent Market Analysis",
        description: "Comprehensive reports on skill availability, salary trends, and market conditions in your industry."
      },
      {
        title: "Hiring Efficiency Metrics",
        description: "Actionable analytics on time-to-hire, cost-per-hire, and placement success rates."
      },
      {
        title: "Workforce Planning Support",
        description: "Strategic guidance on building teams, scaling operations, and optimizing organizational structure."
      },
      {
        title: "Competitive Intelligence",
        description: "Insights on competitor hiring strategies and talent acquisition best practices."
      }
    ]
  },
  {
    id: 6,
    title: "Specialized Recruitment Programs",
    description: "Tailored solutions for unique hiring needs and specialized roles.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
    services: [
      {
        title: "Diversity & Inclusion Hiring",
        description: "Dedicated programs to build diverse, inclusive teams that drive innovation and performance."
      },
      {
        title: "Graduate & Entry-Level Programs",
        description: "Recruitment solutions for fresh talent, internships, and entry-level positions."
      },
      {
        title: "Contract & Freelance Talent",
        description: "Sourcing specialized contractors, freelancers, and project-based professionals."
      },
      {
        title: "Retained Search Services",
        description: "Exclusive, dedicated search for critical positions with guaranteed focus and attention."
      }
    ]
  }
];

const industries = [
  { name: "Technology & Software", icon: "💻" },
  { name: "Healthcare & Medical", icon: "🏥" },
  { name: "Finance & Banking", icon: "💼" },
  { name: "Manufacturing & Engineering", icon: "⚙️" },
  { name: "Sales & Marketing", icon: "📈" },
  { name: "Operations & Management", icon: "🎯" },
  { name: "E-commerce & Retail", icon: "🛒" },
  { name: "Legal & Professional Services", icon: "⚖️" }
];

export default function Services() {
  const [openCategory, setOpenCategory] = useState<number | null>(1);

  useEffect(() => {
    AOS.init({
      once: true,
      disable: "phone",
      duration: 700,
      easing: "ease-out-cubic",
    });
    AOS.refresh();
  }, []);

  const toggleCategory = (id: number) => {
    setOpenCategory(openCategory === id ? null : id);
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
                  Intelligent Talent Solutions
                </span>
              </h1>
              <p className="mx-auto max-w-3xl text-lg text-gray-300 font-medium leading-relaxed">
                Comprehensive AI-powered talent acquisition solutions that revolutionize how organizations discover, evaluate, and connect with exceptional talent. From rapid placement to strategic consulting, we deliver intelligent recruitment across every industry and geography.
              </p>
            </div>
          </div>
        </section>

        {/* Services Categories - Modern Accordion */}
        <section className="relative py-20 bg-black">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="space-y-4">
              {serviceCategories.map((category, index) => (
                <div
                  key={category.id}
                  className="group relative bg-slate-900/50 border border-gray-800 rounded-xl overflow-hidden transition-all duration-500 hover:border-indigo-500/50 hover:shadow-2xl hover:shadow-indigo-500/10"
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  {/* Accent line */}
                  <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-indigo-500 via-purple-500 to-violet-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  {/* Category Header */}
                  <button
                    onClick={() => toggleCategory(category.id)}
                    className="w-full p-6 md:p-8 flex items-center justify-between text-left hover:bg-slate-800/30 transition-colors relative"
                  >
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 shadow-lg group-hover:scale-110 group-hover:bg-indigo-500/30 transition-all duration-300">
                        {category.icon}
                      </div>
                      <div className="flex-1">
                        <h2 className="text-xl md:text-2xl font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors">
                          {category.title}
                        </h2>
                        <p className="text-sm text-gray-400 font-medium">{category.description}</p>
                      </div>
                    </div>
                    <div className="ml-4 flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center transition-all duration-300 ${openCategory === category.id ? 'bg-indigo-500/20 border-indigo-500/40' : ''}`}>
                        <svg
                          className={`w-5 h-5 text-indigo-400 transition-transform duration-300 ${openCategory === category.id ? 'rotate-180' : ''}`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                  </button>

                  {/* Services List - Accordion */}
                  <div
                    className={`overflow-hidden transition-all duration-500 ${
                      openCategory === category.id ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="px-6 md:px-8 pb-6 md:pb-8 pt-0 border-t border-gray-800">
                      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 pt-4">
                        {category.services.map((service, serviceIndex) => (
                          <div
                            key={serviceIndex}
                            className="p-5 rounded-lg bg-slate-950/50 border border-gray-800 hover:border-indigo-500/30 hover:bg-slate-900/50 transition-all duration-300 group/item"
                            data-aos="fade-up"
                            data-aos-delay={serviceIndex * 50}
                          >
                            <h3 className="text-lg font-bold text-indigo-400 mb-2 group-hover/item:text-indigo-300 transition-colors">
                              {service.title}
                            </h3>
                            <p className="text-sm text-gray-400 leading-relaxed font-medium">
                              {service.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Industries Section */}
        <section className="relative py-20 bg-black">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="text-center mb-12" data-aos="zoom-y-out">
              <h2 className="mb-4 text-4xl font-bold md:text-5xl">
                <span className="bg-gradient-to-r from-indigo-300 via-purple-300 to-violet-300 bg-clip-text text-transparent">
                  Industries We Serve
                </span>
              </h2>
              <p className="text-gray-400 font-medium">Expert solutions tailored to your industry</p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {industries.map((industry, index) => (
                <div
                  key={index}
                  className="group p-6 rounded-xl bg-gradient-to-br from-slate-800/95 to-slate-900/95 backdrop-blur-xl border border-slate-700/50 shadow-xl hover:border-indigo-500/50 hover:shadow-indigo-500/20 transition-all duration-300 hover:scale-105 hover-lift hover-glow"
                  data-aos="zoom-y-out"
                  data-aos-delay={index * 50}
                >
                  <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300 animate-bounce-subtle">
                    {industry.icon}
                  </div>
                  <h3 className="text-lg font-bold text-gray-50 group-hover:text-indigo-400 transition-colors">
                    {industry.name}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative py-20 bg-black">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center">
            <div data-aos="zoom-y-out">
              <h2 className="mb-6 text-4xl font-bold md:text-5xl">
                <span className="bg-gradient-to-r from-indigo-300 via-purple-300 to-violet-300 bg-clip-text text-transparent">
                  Ready to Find Your Perfect Talent?
                </span>
              </h2>
              <p className="mb-8 text-lg text-gray-300 font-medium leading-relaxed">
                Connect with us and let's find the right minds for your organization
              </p>
              <a
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/50 hover:scale-105 transition-all duration-300 hover-shine"
              >
                Get Started Today
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}