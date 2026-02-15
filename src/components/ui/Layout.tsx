import React from 'react';

// Constrains content width for readability
export const Container = ({ children }: { children: React.ReactNode }) => (
  <div className="max-w-5xl mx-auto px-6 w-full">
    {children}
  </div>
);

// Provides consistent vertical spacing between "blocks"
export const Section = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
  <section className={`py-20 md:py-30 border-b border-zinc-900/50 ${className}`}>
    {children}
  </section>
);