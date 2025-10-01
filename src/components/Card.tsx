import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export const Card: React.FC<CardProps> = ({ children, className = '', hover = false }) => {
  return (
    <div
      className={`bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700
        transition-all duration-200 ${hover ? 'hover:shadow-md hover:border-gray-300 dark:hover:border-gray-600' : ''} ${className}`}
    >
      {children}
    </div>
  );
};
