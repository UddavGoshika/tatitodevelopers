import React from 'react';

interface FeaturesProps {
    heading?: string;
    description?: string;
}

export const Features: React.FC<FeaturesProps> = ({ 
    heading = 'Core Features', 
    description = 'Experience the pinnacle of luxury living.' 
}) => {
    return (
        <section className="py-20 px-8 bg-[#0B0B0D]">
            <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-4xl font-serif text-white mb-6 uppercase tracking-widest leading-tight">
                    {heading}
                </h2>
                <div className="w-16 h-1 bg-[#C6A75E] mx-auto mb-8"></div>
                <p className="text-gray-400 text-lg leading-relaxed font-light">
                    {description}
                </p>
            </div>
        </section>
    );
};
