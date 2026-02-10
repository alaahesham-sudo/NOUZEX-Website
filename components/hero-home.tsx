import Image from "next/image";

export default function HeroHome() {
  return (
    <section className="relative min-h-[95vh] flex items-center overflow-hidden bg-black">
      {/* Modern geometric background */}
      <div className="absolute inset-0">
        {/* Large gradient orbs */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-br from-indigo-600/20 via-purple-600/20 to-violet-600/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-violet-600/15 via-purple-600/15 to-indigo-600/15 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2"></div>
        
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
        
        {/* Animated lines */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent"></div>
          <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500/20 to-transparent"></div>
          <div className="absolute top-3/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-violet-500/20 to-transparent"></div>
        </div>
      </div>

      {/* Content - Split Layout */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-[85vh] py-20">
          
          {/* Left Column - Content */}
          <div className="space-y-8 lg:space-y-10">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 backdrop-blur-sm">
              <div className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse"></div>
              <span className="text-xs font-semibold text-indigo-300 uppercase tracking-wider">AI-Powered Talent Acquisition</span>
            </div>

            {/* Main Heading - Large and Bold */}
            <div className="space-y-4">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black leading-[0.95] tracking-tight">
                <span className="block text-white">Where</span>
                <span className="block bg-gradient-to-r from-indigo-400 via-purple-400 to-violet-400 bg-clip-text text-transparent">
                  Minds Meet
                </span>
                <span className="block text-white">Opportunity</span>
              </h1>
            </div>

            {/* Description */}
            <p className="text-lg sm:text-xl text-gray-400 leading-relaxed max-w-xl font-light">
              Intelligent talent acquisition powered by AI. We connect exceptional minds with transformative opportunities—globally, rapidly, and with precision.
            </p>

            {/* CTA Buttons - Horizontal Stack */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a 
                href="/contact" 
                className="group relative px-8 py-4 bg-white text-black font-bold rounded-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-indigo-500/50"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Find Your Talent
                  <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </a>
              <a 
                href="/about-1" 
                className="px-8 py-4 border-2 border-gray-700 text-white font-bold rounded-lg hover:border-indigo-500 hover:text-indigo-400 transition-all duration-300 hover:scale-105"
              >
                Learn More
              </a>
            </div>

            {/* Stats Row - Inline */}
            <div className="flex items-center gap-8 pt-8 border-t border-gray-800">
              <div>
                <div className="text-3xl font-black text-white">5,000+</div>
                <div className="text-sm text-gray-500 font-medium">Talent Placed</div>
              </div>
              <div>
                <div className="text-3xl font-black text-white">80+</div>
                <div className="text-sm text-gray-500 font-medium">Countries</div>
              </div>
              <div>
                <div className="text-3xl font-black text-white">99%</div>
                <div className="text-sm text-gray-500 font-medium">Satisfaction</div>
              </div>
            </div>
          </div>

          {/* Right Column - Visual Element */}
          <div className="relative hidden lg:block">
            {/* Large floating card */}
            <div className="relative">
              {/* Main card */}
              <div className="relative bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-3xl p-8 border border-gray-800 shadow-2xl">
                {/* Glow effect */}
                <div className="absolute -inset-1 bg-gradient-to-r from-indigo-600 via-purple-600 to-violet-600 rounded-3xl opacity-20 blur-xl"></div>
                
                {/* Content inside card */}
                <div className="relative z-10 space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-white font-bold text-lg">AI Matching Engine</div>
                      <div className="text-gray-400 text-sm">Real-time talent analysis</div>
                    </div>
                  </div>
                  
                  {/* Progress bars */}
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-400">Match Accuracy</span>
                        <span className="text-indigo-400 font-semibold">98%</span>
                      </div>
                      <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full" style={{ width: '98%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-400">Response Time</span>
                        <span className="text-purple-400 font-semibold">2.4s</span>
                      </div>
                      <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-purple-500 to-violet-500 rounded-full" style={{ width: '85%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-400">Global Coverage</span>
                        <span className="text-violet-400 font-semibold">80+</span>
                      </div>
                      <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-violet-500 to-indigo-500 rounded-full" style={{ width: '100%' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-2xl border border-indigo-500/30 backdrop-blur-sm rotate-12 animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-gradient-to-br from-purple-500/20 to-violet-500/20 rounded-2xl border border-purple-500/30 backdrop-blur-sm -rotate-12 animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent pointer-events-none"></div>
    </section>
  );
}
