"use client";

import { useEffect, useRef, useState } from "react";

const stats = [
  { 
    label: "Talent Placed", 
    value: 5000, 
    suffix: "+", 
    description: "Successful placements across diverse industries",
    gradient: "from-indigo-500 to-purple-500"
  },
  { 
    label: "Global Reach", 
    value: 80, 
    suffix: "+", 
    description: "Connecting talent and opportunities worldwide",
    gradient: "from-purple-500 to-violet-500"
  },
  { 
    label: "Client Satisfaction", 
    value: 99, 
    suffix: "%", 
    description: "Our commitment to excellence and successful partnerships",
    gradient: "from-violet-500 to-indigo-500"
  },
  { 
    label: "AI-Powered Matching", 
    value: 100, 
    suffix: "%", 
    description: "Precision and efficiency in every talent match",
    gradient: "from-indigo-600 to-purple-600"
  },
];

export default function Statistics() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative py-24 bg-black overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header - Minimalist */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="text-sm font-bold text-indigo-400 uppercase tracking-widest">Our Impact</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-4">
            Numbers That
            <br />
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-violet-400 bg-clip-text text-transparent">
              Speak Volumes
            </span>
          </h2>
        </div>

        {/* Stats Grid - Modern Card Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="group relative bg-gradient-to-br from-slate-900/50 to-slate-950/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-800 hover:border-indigo-500/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-indigo-500/20"
            >
              {/* Gradient overlay on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-500`}></div>
              
              <div className="relative z-10">
                {/* Number - Large and Bold */}
                <div className="mb-4">
                  <div className={`text-5xl sm:text-6xl font-black bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent`}>
                    {isVisible ? (
                      <CountUpAnimation targetValue={stat.value} suffix={stat.suffix} />
                    ) : (
                      `0${stat.suffix}`
                    )}
                  </div>
                </div>

                {/* Label */}
                <div className="mb-2">
                  <h3 className="text-lg font-bold text-white">{stat.label}</h3>
                </div>

                {/* Description */}
                <p className="text-sm text-gray-400 leading-relaxed">
                  {stat.description}
                </p>

                {/* Bottom accent line */}
                <div className={`mt-6 h-1 bg-gradient-to-r ${stat.gradient} rounded-full`}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CountUpAnimation({ targetValue, suffix }: { targetValue: number; suffix: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = targetValue / steps;
    const stepDuration = duration / steps;

    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      if (currentStep <= steps) {
        setCount(Math.min(Math.floor(increment * currentStep), targetValue));
      } else {
        setCount(targetValue);
        clearInterval(timer);
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, [targetValue]);

  return <>{count.toLocaleString()}{suffix}</>;
}
