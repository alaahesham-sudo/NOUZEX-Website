"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Header from "@/components/ui/header";
import Footer from "@/components/ui/footer";
import AOS from "aos";
import "aos/dist/aos.css";

const aboutSections = [
  {
    id: 1,
    title: "NOUZEX AT A GLANCE",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    content: "NOUZEX—derived from the Latin word for 'mind'—is a premier AI-powered talent acquisition company dedicated exclusively to connecting exceptional minds with transformative opportunities. We operate as a specialized recruitment platform that leverages cutting-edge artificial intelligence to revolutionize how organizations discover and engage top-tier talent. Our global presence spans Egypt, USA, UK, Canada, Philippines, Pakistan, and beyond, enabling us to serve clients across diverse industries with precision, speed, and unparalleled expertise. Through our advanced AI-driven matching algorithms, we transcend traditional hiring methodologies, ensuring rapid, precise talent placement that aligns perfectly with organizational needs and candidate aspirations."
  },
  {
    id: 2,
    title: "Our Approach to Talent Acquisition",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    content: "At NOUZEX, we recognize that every hire represents a strategic investment in organizational success. Our sophisticated AI-powered systems conduct comprehensive analysis across multiple dimensions: technical competencies, professional experience, cultural alignment, career trajectory, and long-term potential. We maintain an extensive, continuously updated global database of pre-vetted professionals ready for immediate placement consideration. Beyond surface-level qualifications, our proprietary algorithms assess organizational fit, growth potential, and strategic alignment, ensuring placements that deliver sustained value for both employers and employees. Our approach combines machine learning precision with human expertise, creating a seamless recruitment experience that accelerates time-to-hire while maintaining exceptional quality standards."
  },
  {
    id: 3,
    title: "What Sets Us Apart",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
    content: "NOUZEX distinguishes itself through our singular focus on intelligent talent acquisition and our mastery of cross-industry recruitment. Our platform represents the convergence of advanced AI technology, deep market intelligence, and strategic talent consulting. We excel across diverse sectors—from technology and finance to healthcare, manufacturing, and beyond—adapting our methodologies to meet unique organizational requirements. Our comprehensive approach includes data-driven candidate insights, predictive analytics for placement success, and strategic workforce planning support. We provide organizations with actionable intelligence that informs smarter hiring decisions, significantly reducing time-to-hire while dramatically improving placement success rates and long-term retention."
  },
  {
    id: 4,
    title: "Why NOUZEX?",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    content: "Choosing NOUZEX means partnering with a talent acquisition leader that understands the strategic impact of exceptional hiring. We recognize that unfilled positions represent significant opportunity costs, while the right hire delivers exponential value to organizational growth and innovation. Our commitment extends beyond transactional placements—we build enduring partnerships between exceptional talent and forward-thinking organizations, ensuring mutual success and long-term alignment. Our motto, \"Where Minds Meet Opportunity,\" reflects our core belief that every professional connection has the potential to transform careers and drive organizational excellence. We deliver rapid, intelligent recruitment solutions characterized by excellence, precision, and measurable performance outcomes."
  }
];

const coreValues = [
  {
    title: "Our Mission",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    description: "To revolutionize global talent acquisition by connecting exceptional minds with transformative opportunities through AI-powered intelligence. We are dedicated to empowering organizations with rapid access to world-class talent while enabling professionals to discover roles that align perfectly with their expertise, values, and career aspirations. Our mission is to make exceptional hiring accessible, efficient, and strategically impactful."
  },
  {
    title: "Our Vision",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
      </svg>
    ),
    description: "To become the world's most trusted AI-powered talent acquisition platform, recognized globally for our precision, innovation, and unwavering commitment to building meaningful, long-term connections between organizations and exceptional professionals. We envision a future where talent acquisition is intelligent, efficient, and strategically focused on creating sustained value for both employers and employees."
  },
  {
    title: "Our Goal",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
    description: "To consistently exceed expectations by delivering rapid, intelligent talent placement across all industries and geographic regions. We aim to revolutionize hiring efficiency by reducing time-to-hire, elevating placement success rates, and providing strategic insights that enable organizations to make data-driven workforce decisions. Our goal is to be the trusted partner that organizations rely upon to discover and secure perfect talent, every single time."
  }
];

const principles = [
  {
    title: "AI-Powered Intelligence",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    description: "We leverage cutting-edge artificial intelligence and machine learning technologies to analyze skills, experience, and potential far beyond traditional resume screening. Our intelligent systems employ advanced algorithms to ensure precise candidate-role matching, dramatically reducing time-to-hire while significantly improving placement success rates and long-term retention."
  },
  {
    title: "Global Reach, Local Precision",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    description: "Our global network spans multiple continents, serving clients from Egypt, USA, UK, Canada, Philippines, Pakistan, and beyond. We combine deep local market intelligence with international best practices, ensuring that the right talent is identified and placed regardless of geographic boundaries, while respecting cultural nuances and regional requirements."
  },
  {
    title: "Cross-Industry Expertise",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    description: "Our expertise transcends industry boundaries, enabling us to source exceptional talent for technology, finance, healthcare, manufacturing, and countless other sectors. We adapt our recruitment strategies to meet unique organizational needs, understanding industry-specific requirements and finding the perfect talent match regardless of sector complexity."
  },
  {
    title: "Commitment to Excellence",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    description: "Precision, professionalism, and performance excellence guide every placement we facilitate. We build enduring relationships between exceptional talent and forward-thinking organizations, ensuring long-term success, mutual growth, and strategic alignment. Our commitment extends beyond the placement—we partner with organizations to optimize their talent acquisition strategies and maximize hiring outcomes."
  }
];

const countries = [
  { name: "Egypt", code: "EG" },
  { name: "USA", code: "US" },
  { name: "UK", code: "GB" },
  { name: "Canada", code: "CA" },
  { name: "Philippines", code: "PH" },
  { name: "Pakistan", code: "PK" },
  { name: "UAE", code: "AE" },
  { name: "India", code: "IN" },
  { name: "Germany", code: "DE" },
  { name: "Australia", code: "AU" },
];

export default function About() {
  const [openSection, setOpenSection] = useState<number | null>(1);

  const toggleSection = (id: number) => {
    setOpenSection(openSection === id ? null : id);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      AOS.init({
        once: true,
        disable: "phone",
        duration: 700,
        easing: "ease-out-cubic",
      });
      AOS.refresh();
      setTimeout(() => {
        AOS.refresh();
      }, 100);
    }, 50);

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
                  About NOUZEX
                </span>
              </h1>
              <p className="mx-auto max-w-3xl text-lg text-gray-300 font-medium leading-relaxed">
                Pioneering the future of talent acquisition through intelligent AI-powered matching. We transcend traditional hiring methodologies by connecting exceptional minds with transformative opportunities—globally, rapidly, and with unprecedented precision.
              </p>
            </div>
          </div>
        </section>

        {/* About Sections - Modern Accordion Style */}
        <section className="relative py-20 bg-black">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="space-y-4">
              {aboutSections.map((section, index) => (
                <div
                  key={section.id}
                  className="group relative bg-slate-900/50 border border-gray-800 rounded-xl overflow-hidden transition-all duration-500 hover:border-indigo-500/50 hover:shadow-2xl hover:shadow-indigo-500/10"
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  {/* Accent line on hover */}
                  <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-indigo-500 via-purple-500 to-violet-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  <button
                    onClick={() => toggleSection(section.id)}
                    className="w-full p-6 md:p-8 flex items-center justify-between text-left hover:bg-slate-800/30 transition-colors relative"
                  >
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 shadow-lg group-hover:scale-110 group-hover:bg-indigo-500/30 transition-all duration-300">
                        {section.icon}
                      </div>
                      <h2 className="text-xl md:text-2xl font-bold text-white group-hover:text-indigo-400 transition-colors">
                        {section.title}
                      </h2>
                    </div>
                    <div className="ml-4 flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center transition-all duration-300 ${openSection === section.id ? 'bg-indigo-500/20 border-indigo-500/40' : ''}`}>
                        <svg
                          className={`w-5 h-5 text-indigo-400 transition-transform duration-300 ${openSection === section.id ? 'rotate-180' : ''}`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                  </button>

                  <div
                    className={`overflow-hidden transition-all duration-500 ${
                      openSection === section.id ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="px-6 md:px-8 pb-6 md:pb-8 pt-0 border-t border-gray-800">
                      <p className="text-base leading-relaxed text-gray-300 font-medium pt-4">
                        {section.content}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Core Values Section */}
        <section className="relative py-20 bg-black">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="text-center mb-12" data-aos="zoom-y-out">
              <h2 className="mb-4 text-4xl font-bold md:text-5xl">
                <span className="bg-gradient-to-r from-indigo-300 via-purple-300 to-violet-300 bg-clip-text text-transparent">
                  Who We Are
                </span>
              </h2>
              <p className="text-gray-400 font-medium">Our mission, vision, and goals</p>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
              {coreValues.map((value, index) => (
                <div
                  key={index}
                  className="group p-8 rounded-2xl bg-gradient-to-br from-slate-800/95 to-slate-900/95 backdrop-blur-xl border border-slate-700/50 shadow-xl hover:border-indigo-500/50 hover:shadow-indigo-500/20 transition-all duration-300 hover:scale-105"
                  data-aos="zoom-y-out"
                  data-aos-delay={index * 100}
                >
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-indigo-500/25 to-purple-500/25 border border-indigo-500/30 flex items-center justify-center text-indigo-400 mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                    {value.icon}
                  </div>
                  <h3 className="mb-4 text-xl font-bold text-indigo-400 group-hover:text-indigo-300 transition-colors">
                    {value.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-gray-300 font-medium">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Principles Section */}
        <section className="relative py-20 bg-black">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="text-center mb-12" data-aos="zoom-y-out">
              <h2 className="mb-4 text-4xl font-bold md:text-5xl">
                <span className="bg-gradient-to-r from-indigo-300 via-purple-300 to-violet-300 bg-clip-text text-transparent">
                  Our Principles
                </span>
              </h2>
              <p className="text-gray-400 font-medium">The values that guide everything we do</p>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {principles.map((principle, index) => (
                <div
                  key={index}
                  className="group p-6 rounded-xl bg-gradient-to-br from-slate-800/95 to-slate-900/95 backdrop-blur-xl border border-slate-700/50 shadow-xl hover:border-indigo-500/50 hover:shadow-indigo-500/20 transition-all duration-300 hover:scale-105"
                  data-aos="fade-up"
                  data-aos-delay={index * 50}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-indigo-500/25 to-purple-500/25 border border-indigo-500/30 flex items-center justify-center text-indigo-400 flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300">
                      {principle.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="mb-3 text-lg font-bold text-indigo-400 group-hover:text-indigo-300 transition-colors">
                        {principle.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-gray-300 font-medium">
                        {principle.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Global Presence Section with Flags */}
        <section className="relative py-20 bg-black">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="text-center mb-12" data-aos="zoom-y-out">
              <h2 className="mb-4 text-4xl font-bold md:text-5xl">
                <span className="bg-gradient-to-r from-indigo-300 via-purple-300 to-violet-300 bg-clip-text text-transparent">
                  Global Talent Network
                </span>
              </h2>
              <p className="text-lg text-gray-400 font-medium">
                Serving clients and connecting exceptional talent across the globe
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
              {countries.map((country, index) => (
                <div
                  key={index}
                  className="group relative p-6 rounded-xl bg-gradient-to-br from-slate-800/95 to-slate-900/95 backdrop-blur-xl border border-slate-700/50 shadow-xl hover:border-indigo-500/50 hover:shadow-indigo-500/20 transition-all duration-300 hover:scale-105 text-center overflow-hidden"
                  data-aos="zoom-y-out"
                  data-aos-delay={index * 50}
                >
                  {/* Gradient overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-purple-500/5 to-violet-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  <div className="relative z-10">
                    {/* Simple Location Icon */}
                    <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:bg-indigo-500/30 transition-all duration-300">
                      <svg className="w-8 h-8 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    
                    {/* Country Name */}
                    <h3 className="text-xl font-bold text-gray-50 group-hover:text-indigo-400 transition-colors mb-1">
                      {country.name}
                    </h3>
                    
                    {/* Country Code */}
                    <p className="text-xs text-indigo-400/70 font-semibold uppercase tracking-widest">
                      {country.code}
                    </p>
                  </div>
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
                  Partner With Us Today
                </span>
              </h2>
              <p className="mb-8 text-lg text-gray-300 font-medium leading-relaxed">
                Experience the transformative difference that AI-powered intelligence and global reach can make for your talent acquisition strategy
              </p>
              <a
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/50 hover:scale-105 transition-all duration-300"
              >
                Get In Touch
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
