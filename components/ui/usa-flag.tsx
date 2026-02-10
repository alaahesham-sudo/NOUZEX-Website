"use client";

export default function USAFlag({ className = "w-6 h-4" }: { className?: string }) {
  return (
    <div 
      className={`relative ${className} overflow-hidden rounded-sm`} 
      style={{
        animation: 'flag-wave 3s ease-in-out infinite',
        transformOrigin: 'left center',
        boxShadow: '0 2px 4px rgba(0,0,0,0.3)'
      }}
    >
      <svg viewBox="0 0 20 14" className="w-full h-full" preserveAspectRatio="none">
        <rect width="20" height="14" fill="#B22234"/>
        <g fill="#fff">
          <rect width="20" height="1.08"/>
          <rect y="2.16" width="20" height="1.08"/>
          <rect y="4.32" width="20" height="1.08"/>
          <rect y="6.48" width="20" height="1.08"/>
          <rect y="8.64" width="20" height="1.08"/>
          <rect y="10.8" width="20" height="1.08"/>
          <rect y="12.96" width="20" height="1.08"/>
        </g>
        <rect width="8" height="7.56" fill="#3C3B6E"/>
        <g fill="#fff" fontSize="0.4" fontFamily="serif">
          {[...Array(30)].map((_, i) => {
            const row = Math.floor(i / 5);
            const col = i % 5;
            return (
              <circle key={i} cx={0.7 + col * 1.2} cy={0.7 + row * 1} r="0.12"/>
            );
          })}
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
