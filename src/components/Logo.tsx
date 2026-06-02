import React from 'react';

interface LogoProps {
  className?: string;
}

export default function Logo({ className = "h-9 w-9" }: LogoProps) {
  return (
    <div 
      className={`overflow-hidden rounded-xl shadow-xs ${className} select-none transition-transform duration-250 active:scale-95`}
      id="brand-logo-id"
    >
      <svg 
        viewBox="0 0 100 100" 
        className="w-full h-full fill-none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Solid bright blue background matching the attached logo */}
        <rect width="100" height="100" fill="#2563eb" />
        
        {/* Calligraphic white cursive letter "b" meticulously crafted to replicate the attachment */}
        <path
          d="M38 71 C34 74, 31 70, 33 64 C37 54, 48 30, 54 21 C56 17, 58 19, 56 22 C52 32, 43 51, 38 62 C35 68, 33 72, 36 72 C39 72, 45 66, 50 58 C55 49, 57 42, 54 41 C51 40, 45 46, 42 51 C39 56, 38 61, 41 62 C44 63, 49 61, 52 56"
          stroke="white"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
