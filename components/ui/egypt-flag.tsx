"use client";

export default function EgyptFlag({ className = "w-6 h-4" }: { className?: string }) {
  return (
    <div 
      className={`relative ${className} overflow-hidden rounded-sm`} 
      style={{
        animation: 'flag-wave 3s ease-in-out infinite',
        transformOrigin: 'left center',
        boxShadow: '0 2px 4px rgba(0,0,0,0.3)'
      }}
    >
      <svg viewBox="0 0 3 2" className="w-full h-full" preserveAspectRatio="none">
        <rect width="3" height="0.67" fill="#ce1126"/>
        <rect y="0.67" width="3" height="0.67" fill="#fff"/>
        <rect y="1.34" width="3" height="0.66" fill="#000"/>
        <g transform="translate(1.1, 0.35) scale(0.3)">
          <circle cx="2.5" cy="2.5" r="1.8" fill="#fff" stroke="#000" strokeWidth="0.15"/>
          <path d="M2.5 1L2.2 2L2.5 3L2.8 2Z" fill="#000"/>
          <path d="M1 2.5L2 2L3 2.5L2 3Z" fill="#000"/>
        </g>
      </svg>
      <div 
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent" 
        style={{
          animation: 'flag-shimmer 2.5s ease-in-out infinite'
        }}
      ></div>
    </div>
  );
}
