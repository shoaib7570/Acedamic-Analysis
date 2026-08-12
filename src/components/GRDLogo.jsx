import React from 'react';
import grdLogoImg from '../assets/images/grd_logo_graphic_1786479424156.jpg';

export const GRDLogo = ({ className = "h-10 w-10", showImage = true }) => {
  return (
    <div className={`flex items-center justify-center shrink-0 ${className}`}>
      {/* Round / Circular GRD Emblem Badge */}
      <div className="w-10 h-10 rounded-full bg-[#1E1E5C] text-white flex items-center justify-center shadow-md border-2 border-indigo-900/40 select-none overflow-hidden p-0.5">
        {showImage && grdLogoImg ? (
          <img 
            src={grdLogoImg} 
            alt="GRD Logo" 
            className="w-full h-full object-cover rounded-full" 
            referrerPolicy="no-referrer"
          />
        ) : (
          <svg className="w-full h-full" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="30" cy="30" r="30" fill="#1E1E5C" />
            <circle cx="30" cy="14" r="5" fill="#E64A19" />
            <text 
              x="30" 
              y="42" 
              fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" 
              fontWeight="900" 
              fontSize="22" 
              fill="#FFFFFF" 
              textAnchor="middle" 
              letterSpacing="1"
            >
              GRD
            </text>
          </svg>
        )}
      </div>
    </div>
  );
};

