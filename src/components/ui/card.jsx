import React from 'react';

export function Card({ children, className = '', borderTopColor }) {
  return (
    <div
      className={`bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 p-6 text-gray-800 border border-gray-200 ${
        borderTopColor ? `border-t-4 ${borderTopColor}` : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className = '' }) {
  return <div className={`mb-4 ${className}`}>{children}</div>;
}

export function CardTitle({ children, className = '' }) {
  return (
    <h3 className={`text-xl font-semibold text-gray-900 ${className}`}>
      {children}
    </h3>
  );
}

export function CardContent({ children, className = '' }) {
  return <div className={`${className}`}>{children}</div>;
}
