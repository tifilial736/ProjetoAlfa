import React from 'react';

export function Input({ className = '', ...props }) {
  return (
    <input
      className={`w-full rounded-lg bg-white border border-gray-300 text-gray-900 px-4 py-3 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 focus:shadow-sm transition-all duration-300 ${className}`}
      {...props}
    />
  );
}
