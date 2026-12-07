import React from 'react';

export function FlipText({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span className={`overflow-hidden relative inline-block group ${className}`}>
      <span className="block group-hover:-translate-y-full translate-y-0 transition-transform duration-300 ease-out">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="block absolute inset-0 w-full h-full group-hover:translate-y-0 translate-y-full transition-transform duration-300 ease-out"
      >
        {children}
      </span>
    </span>
  );
}
