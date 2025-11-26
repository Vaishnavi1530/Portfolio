import React, { ReactNode } from 'react';

interface SectionProps {
  id: string;
  title?: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  dark?: boolean;
}

const Section: React.FC<SectionProps> = ({ id, title, subtitle, children, className = "", dark = false }) => {
  return (
    <section 
      id={id} 
      className={`py-24 px-6 md:px-12 lg:px-24 relative overflow-hidden ${dark ? 'bg-dark-900 text-white' : 'bg-transparent text-slate-800'} ${className}`}
    >
      <div className="max-w-6xl mx-auto relative z-10">
        {title && (
          <div className="mb-16 text-center">
             {subtitle && (
                <span className={`block text-sm font-bold tracking-widest uppercase mb-2 ${dark ? 'text-primary-400' : 'text-primary-600'}`}>
                  {subtitle}
                </span>
             )}
            <h2 className={`text-3xl md:text-5xl font-extrabold tracking-tight ${dark ? 'text-white' : 'text-slate-900'}`}>
              {title}
            </h2>
            <div className={`h-1 w-24 mx-auto mt-6 rounded-full ${dark ? 'bg-primary-500' : 'bg-primary-500'}`}></div>
          </div>
        )}
        {children}
      </div>
    </section>
  );
};

export default Section;