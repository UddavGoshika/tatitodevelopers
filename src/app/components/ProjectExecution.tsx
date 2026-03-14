import React from 'react';

interface ProjectExecutionProps {
    heading?: string;
    description?: string;
}

export const ProjectExecution: React.FC<ProjectExecutionProps> = ({ 
    heading = 'Project Execution', 
    description = 'Visionary Minds' 
}) => {
    return (
        <section className="py-24 bg-[#111113] border-y border-white/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#C6A75E]/5 blur-[120px] rounded-full"></div>
            <div className="max-w-[1440px] mx-auto px-8 relative z-10 flex flex-col items-center text-center">
                <span className="text-[#C6A75E] tracking-[10px] uppercase text-[12px] font-bold mb-6 block drop-shadow-lg">
                    {heading}
                </span>
                <h2 className="text-5xl md:text-7xl font-serif text-white mb-8 tracking-tighter">
                    {description}
                </h2>
                <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#C6A75E] to-transparent"></div>
            </div>
        </section>
    );
};
