import React from 'react';

export const UnicornDecoration: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 100 100"
    className={className}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Simple Stylized Unicorn Head */}
    <path d="M30 70 Q 20 50 35 35 Q 50 20 70 30 Q 80 40 75 60 L 60 80 Z" fill="#fff" stroke="#ff94bc" strokeWidth="3" />
    <path d="M50 20 L 55 5 L 60 25" fill="#ffd700" stroke="#ffd700" strokeWidth="2" /> 
    <circle cx="45" cy="45" r="3" fill="#333" />
    <path d="M70 30 Q 85 20 90 40" stroke="#ff5c96" strokeWidth="4" strokeLinecap="round" />
    <path d="M72 35 Q 88 25 92 45" stroke="#a78bfa" strokeWidth="4" strokeLinecap="round" />
    <path d="M74 40 Q 90 30 94 50" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />
  </svg>
);