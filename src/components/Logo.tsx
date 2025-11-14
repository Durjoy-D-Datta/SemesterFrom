/**
 * Logo Component
 * Displays the PUST logo with text
 * 
 * The component expects a logo.png file in the public folder.
 * If not found, it falls back to an SVG logo.
 */
import React, { useState } from 'react';

export const Logo: React.FC = () => {
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    setImageError(true);
  };

  return (
    <div className="flex items-center gap-3">
      {/* PUST Logo - Image */}
      {!imageError && (
        <img
          src="/PustLogo.png"
          alt="PUST Logo"
          className="w-10 h-10 flex-shrink-0 object-contain"
          onError={handleImageError}
        />
      )}

      {/* Fallback SVG Logo */}
      {imageError && (
        <svg
          width="40"
          height="40"
          viewBox="0 0 100 100"
          xmlns="http://www.w3.org/2000/svg"
          className="flex-shrink-0"
        >
          <rect width="100" height="100" fill="#1E3A8A" />
          <text
            x="50"
            y="65"
            fontSize="48"
            fontWeight="bold"
            fill="white"
            textAnchor="middle"
            fontFamily="Arial, sans-serif"
          >
            PUST
          </text>
        </svg>
      )}
      
      {/* Logo Text */}
      <span className="text-2xl font-bold text-white hidden sm:inline">PUST</span>
    </div>
  );
};
