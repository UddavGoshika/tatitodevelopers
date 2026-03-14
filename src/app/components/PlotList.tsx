import React from 'react';

interface Plot {
    id: string;
    status: string;
    size: string;
    price: string;
}

interface PlotListProps {
    heading?: string;
    plots?: Plot[];
}

export const PlotList: React.FC<PlotListProps> = ({ 
    heading = 'Available Units', 
    plots = [] 
}) => {
    return (
        <section className="py-24 bg-[#0B0B0D] px-8">
            <div className="max-w-[1440px] mx-auto">
                <h2 className="text-5xl font-serif text-white text-center mb-16 uppercase tracking-widest leading-tight">
                    {heading}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {plots.map((p, i) => (
                        <div key={i} className="bg-[#111113] border border-white/5 rounded-[40px] p-10 hover:border-[#C6A75E]/40 transition-all group shadow-2xl">
                            <div className="flex justify-between items-start mb-8">
                                <h3 className="text-3xl font-serif text-white uppercase tracking-tighter">Unit {p.id}</h3>
                                <span className={`px-4 py-1.5 rounded-full text-[10px] font-black tracking-[0.2em] uppercase ${p.status === 'Available' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                                    {p.status}
                                </span>
                            </div>
                            <div className="space-y-4">
                                <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-gray-500">
                                    <span>Dimension</span>
                                    <span className="text-[#C6A75E]">{p.size}</span>
                                </div>
                                <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-gray-500">
                                    <span>Launch Price</span>
                                    <span className="text-[#C6A75E]">{p.price}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                    {plots.length === 0 && (
                        <div className="col-span-full text-center py-20 text-gray-500 italic">
                            No plots available in this phase.
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};
