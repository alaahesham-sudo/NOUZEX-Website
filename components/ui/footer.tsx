"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import EgyptFlag from "./egypt-flag";
import USAFlag from "./usa-flag";

export default function Footer({ border = false }: { border?: boolean }) {
  const [imageError, setImageError] = useState(false);

  return (
    <footer className="relative bg-black border-t border-gray-800">
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className={`grid gap-10 py-12 sm:grid-cols-12 md:py-16 ${border ? "border-t border-slate-800" : ""}`}>
          <div className="space-y-4 sm:col-span-12 lg:col-span-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-16 h-16 flex items-center justify-center">
                {!imageError ? (
                  <Image
                    src="/Full-Logo.png"
                    alt="NOUZEX Logo"
                    width={64}
                    height={64}
                    className="relative z-10 object-contain drop-shadow-lg"
                    unoptimized
                    onError={() => setImageError(true)}
                  />
                ) : (
                  <div className="relative z-10 flex items-center justify-center w-full h-full">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  </div>
                )}
              </div>
              <h3 className="text-xl font-bold bg-gradient-to-r from-indigo-300 via-purple-300 to-violet-300 bg-clip-text text-transparent">NOUZEX</h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-gray-400 font-medium">
                <div className="w-6 h-6 flex-shrink-0 flex items-center justify-center">
                  <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <p>Cairo, Egypt</p>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-400 font-medium">
                <div className="w-6 h-6 flex-shrink-0 flex items-center justify-center">
                  <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <p>USA, FL</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-400 font-medium">
              <svg className="w-5 h-5 text-indigo-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <a href="tel:+201007711574" className="text-indigo-400 hover:text-purple-400 transition-colors font-semibold">
                +201007711574
              </a>
            </div>
          </div>
          <div className="space-y-4 sm:col-span-6 md:col-span-3 lg:col-span-2">
            <h3 className="text-sm font-semibold text-gray-300">Company</h3>
            <ul className="space-y-3 text-sm">
              <li><Link className="text-gray-400 hover:text-indigo-400 transition-colors font-medium" href="/about-1">About</Link></li>
              <li><Link className="text-gray-400 hover:text-indigo-400 transition-colors font-medium" href="/services">Services</Link></li>
              <li><Link className="text-gray-400 hover:text-indigo-400 transition-colors font-medium" href="/careers">Careers</Link></li>
              <li><Link className="text-gray-400 hover:text-indigo-400 transition-colors font-medium" href="/contact">Contact</Link></li>
            </ul>
          </div>
          <div className="space-y-4 sm:col-span-6 md:col-span-3 lg:col-span-2">
            <h3 className="text-sm font-semibold text-gray-300">Connect With Us</h3>
            <div className="flex gap-3">
              <a href="https://www.facebook.com/profile.php?id=61587916951629" target="_blank" rel="noopener noreferrer" className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 bg-slate-800/50 text-gray-400 transition-all hover:border-indigo-500 hover:text-indigo-400 hover:bg-indigo-500/10 hover:scale-110" aria-label="Facebook">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12.061C22 6.505 17.523 2 12 2S2 6.505 2 12.061c0 5.022 3.657 9.184 8.438 9.939v-7.03h-2.54v-2.91h2.54V9.845c0-2.522 1.492-3.915 3.777-3.915 1.094 0 2.238.197 2.238.197v2.476h-1.26c-1.243 0-1.63.775-1.63 1.57v1.888h2.773l-.443 2.908h-2.33V22c4.78-.755 8.437-4.917 8.437-9.939z"></path></svg>
              </a>
              <a href="https://www.linkedin.com/company/nouzex4" target="_blank" rel="noopener noreferrer" className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 bg-slate-800/50 text-gray-400 transition-all hover:border-[#0077B5] hover:text-[#0077B5] hover:bg-[#0077B5]/10 hover:scale-110" aria-label="LinkedIn Company">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a href="https://www.instagram.com/nouzex4/" target="_blank" rel="noopener noreferrer" className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 bg-slate-800/50 text-gray-400 transition-all hover:border-[#E4405F] hover:text-[#E4405F] hover:bg-[#E4405F]/10 hover:scale-110" aria-label="Instagram">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a href="https://www.tiktok.com/@nouzex0?lang=en" target="_blank" rel="noopener noreferrer" className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 bg-slate-800/50 text-gray-400 transition-all hover:border-[#000000] hover:text-[#000000] hover:bg-[#000000]/10 hover:scale-110" aria-label="TikTok">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-800 pt-8 pb-8 text-center text-sm text-gray-500 font-medium">
          <p>Copyright © 2026 NOUZEX - All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}