"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function Logo() {
  const [imageError, setImageError] = useState(false);

  return (
    <Link href="/" className="inline-flex items-center gap-3 group" aria-label="NOUZEX">
      <div className="relative w-16 h-16 flex items-center justify-center">
        {!imageError ? (
          <Image
            src="/Full-Logo.png"
            alt="NOUZEX Logo"
            width={64}
            height={64}
            className="relative z-10 group-hover:scale-110 transition-transform duration-300 object-contain drop-shadow-lg"
            unoptimized
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="relative z-10 flex items-center justify-center w-full h-full">
            <svg className="w-8 h-8 text-white group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
        )}
      </div>
      <div className="hidden sm:block">
        <div className="text-lg font-bold bg-gradient-to-r from-indigo-300 via-purple-300 to-violet-300 bg-clip-text text-transparent group-hover:from-indigo-200 group-hover:via-purple-200 group-hover:to-violet-200 transition-all duration-300">
          NOUZEX
        </div>
        <div className="text-xs font-semibold -mt-0.5" style={{ color: '#8B6914' }}>
          Where Minds Meet Opportunity
        </div>
      </div>
    </Link>
  );
}