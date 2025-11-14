/**
 * Placeholder Page Component
 * Generic placeholder for pages under development
 */
import React from 'react';

interface PlaceholderPageProps {
  title: string;
}

export const PlaceholderPage: React.FC<PlaceholderPageProps> = ({ title }) => {
  return (
    <div className="text-center text-gray-600 text-lg">
      {title} page coming soon
    </div>
  );
};
