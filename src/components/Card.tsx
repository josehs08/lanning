import React from 'react';

const Card = ({ children, className }: { children: React.ReactNode; className?: string }) => {
  return <div className={`bg-gray-800 rounded-lg p-6 border border-gray-700 shadow-lg ${className}`}>{children}</div>;
};

export default Card;