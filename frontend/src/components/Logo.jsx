import React from 'react';
import { Zap } from 'lucide-react';
export default function Logo({ size = 28, showText = true, textColor = "text-slate-900", className = "" }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <div className="relative flex items-center justify-center">
        <svg width="0" height="0" className="absolute">
          <linearGradient id="logo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop stopColor="#9333ea" offset="0%" />
            <stop stopColor="#3b82f6" offset="100%" />
          </linearGradient>
        </svg>
        <Zap
          size={size}
          style={{ stroke: "url(#logo-gradient)", fill: "url(#logo-gradient)" }}
          className="drop-shadow-sm transform -rotate-12"
        />
      </div>
      {showText && (
        <span className={`font-extrabold tracking-tight ${textColor}`} style={{ fontSize: size }}>
          InsureSmart
        </span>
      )}
    </div>
  );
}
