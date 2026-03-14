import React from 'react';

interface AmenityItem {
    title: string;
    icon?: string;
}

interface AmenitiesProps {
    heading?: string;
    items?: AmenityItem[];
}

export const Amenities: React.FC<AmenitiesProps> = ({ 
    heading = 'Elite Amenities', 
    items = [] 
}) => {
    return (
        <section className="py-24 bg-[#F9FAFB] px-8">
            <div className="max-w-[1440px] mx-auto">
                <h2 className="text-5xl font-serif text-black text-center mb-20 uppercase tracking-widest">
                    {heading}
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {items.map((item, i) => (
                        <div key={i} className="aspect-square bg-white rounded-[48px] p-8 shadow-sm hover:shadow-xl transition-all border border-gray-50 flex flex-col items-center justify-center gap-6 group">
                            <div className="w-20 h-20 rounded-[24px] bg-[#C6A75E]/5 flex items-center justify-center text-[#C6A75E] group-hover:bg-[#C6A75E] group-hover:text-black transition-all">
                                 <div className="w-8 h-8 rounded-full border-2 border-current"></div>
                            </div>
                            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-600 text-center">
                                {item.title}
                            </span>
                        </div>
                    ))}
                    {items.length === 0 && (
                        <div className="col-span-full text-center py-10 text-gray-400 italic">
                            No amenities listed yet.
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};
