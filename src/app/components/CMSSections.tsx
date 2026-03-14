import { useEffect, useState } from 'react';
import axios from 'axios';

const API_BASE = 'http://localhost:4000/api';

// --- BLOCK RENDERERS ---

const ProjectExecution = ({ content }: any) => {
    return (
        <section className="py-24 bg-[#111113] border-y border-white/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#C6A75E]/5 blur-[120px] rounded-full"></div>
            <div className="max-w-[1440px] mx-auto px-8 relative z-10 flex flex-col items-center text-center">
                <span className="text-[#C6A75E] tracking-[10px] uppercase text-[12px] font-bold mb-6 block drop-shadow-lg">
                    {content.heading || 'Project Execution'}
                </span>
                <h2 className="text-5xl md:text-7xl font-serif text-white mb-8 tracking-tighter">
                    {content.description || 'Visionary Minds'}
                </h2>
                <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#C6A75E] to-transparent"></div>
            </div>
        </section>
    );
};

const Hero = ({ content }: any) => (
    <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <img src={content.backgroundImage} className="absolute inset-0 w-full h-full object-cover brightness-[0.4]" alt="" />
        <div className="relative z-10 text-center px-8">
            <h1 className="text-6xl md:text-8xl font-serif text-white mb-6 uppercase tracking-widest">{content.title}</h1>
            <p className="text-[#C6A75E] text-2xl font-serif italic">{content.subtitle}</p>
        </div>
    </section>
);

const Features = ({ content }: any) => (
    <section className="py-20 px-8 bg-[#0B0B0D]">
        <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-serif text-white mb-6">{content.heading}</h2>
            <p className="text-gray-400 text-lg leading-relaxed">{content.description}</p>
        </div>
    </section>
);

const FAQ = ({ content }: any) => (
    <section className="py-20 bg-[#111113] border-t border-white/5">
        <div className="max-w-3xl mx-auto px-8">
            <h2 className="text-3xl font-serif text-white mb-10 text-center uppercase tracking-widest shadow-white/5">{content.title || 'FAQ'}</h2>
            <div className="space-y-6">
                {content.items?.map((item: any, idx: number) => (
                    <div key={idx} className="p-6 bg-white/[0.02] border border-white/5 rounded-2xl">
                        <p className="text-[#C6A75E] font-bold mb-2">Q: {item.q}</p>
                        <p className="text-gray-400 italic">A: {item.a}</p>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

const Testimonials = ({ content }: any) => (
    <section className="py-20 bg-[#0B0B0D]">
        <div className="max-w-[1440px] mx-auto px-8 text-center">
            <h2 className="text-4xl font-serif text-white mb-16 italic">{content.heading || 'Testimonials'}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
                {content.list?.map((item: any, idx: number) => (
                    <div key={idx} className="p-8 bg-[#111113] border border-white/5 rounded-3xl relative overflow-hidden group hover:border-[#C6A75E]/30 transition-all">
                        <div className="text-[#C6A75E] text-4xl mb-4 font-serif">“</div>
                        <p className="text-gray-400 mb-6 italic">{item.feedback}</p>
                        <p className="text-white font-bold uppercase tracking-widest text-xs">— {item.name}</p>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

const PlotList = ({ content }: any) => (
    <section className="py-24 bg-[#0B0B0D] px-8">
        <div className="max-w-[1440px] mx-auto">
            <h2 className="text-5xl font-serif text-white text-center mb-16 uppercase tracking-widest">{content.heading || 'Available Units'}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {content.plots?.map((p: any, i: number) => (
                    <div key={i} className="bg-[#111113] border border-white/5 rounded-[40px] p-10 hover:border-[#C6A75E]/40 transition-all group">
                        <div className="flex justify-between items-start mb-8">
                            <h3 className="text-3xl font-serif text-white">Unit {p.id}</h3>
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
            </div>
        </div>
    </section>
);

const ProjectTabs = ({ content }: any) => (
    <section className="py-12 bg-white px-8">
        <div className="max-w-[1440px] mx-auto">
            <div className="flex justify-center border-b border-gray-100 mb-12 overflow-x-auto whitespace-nowrap scrollbar-hide">
                {content.tabs?.map((t: string) => (
                    <div key={t} className={`px-12 py-6 text-[10px] font-black uppercase tracking-[0.4em] transition-all cursor-pointer ${content.activeTab === t ? 'text-[#C6A75E] border-b-2 border-[#C6A75E]' : 'text-gray-400 hover:text-black'}`}>
                        {t}
                    </div>
                ))}
            </div>
        </div>
    </section>
);

const Amenities = ({ content }: any) => (
    <section className="py-24 bg-[#F9FAFB] px-8">
        <div className="max-w-[1440px] mx-auto">
            <h2 className="text-5xl font-serif text-black text-center mb-20 uppercase tracking-widest">{content.heading || 'Elite Amenities'}</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {content.items?.map((item: any, i: number) => (
                    <div key={i} className="aspect-square bg-white rounded-[48px] p-8 shadow-sm hover:shadow-xl transition-all border border-gray-50 flex flex-col items-center justify-center gap-6 group">
                        <div className="w-20 h-20 rounded-[24px] bg-[#C6A75E]/5 flex items-center justify-center text-[#C6A75E] group-hover:bg-[#C6A75E] group-hover:text-black transition-all">
                             <div className="w-8 h-8 rounded-full border-2 border-current"></div>
                        </div>
                        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-600 text-center">{item.title}</span>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

// --- MAIN RENDERER ---

export const CMSSectionsRenderer = ({ slug }: { slug: string }) => {
    const [sections, setSections] = useState<any[]>([]);

    useEffect(() => {
        const fetchSections = async () => {
            try {
                // First get the page by slug
                const pagesRes = await axios.get(`${API_BASE}/pages`);
                const page = pagesRes.data.find((p: any) => p.slug === slug);
                if (page) {
                    const sectionsRes = await axios.get(`${API_BASE}/pages/${page._id}/sections`);
                    setSections(sectionsRes.data);
                }
            } catch (err) {
                console.error("CMS Fetch error:", err);
            }
        };
        fetchSections();
    }, [slug]);

    if (sections.length === 0) return null;

    return (
        <div className="cms-sections-container">
            {sections.map(section => {
                switch (section.type) {
                    case 'ProjectExecution': return <ProjectExecution key={section._id} content={section.content} />;
                    case 'Hero': return <Hero key={section._id} content={section.content} />;
                    case 'Features': return <Features key={section._id} content={section.content} />;
                    case 'FAQ': return <FAQ key={section._id} content={section.content} />;
                    case 'Testimonials': return <Testimonials key={section._id} content={section.content} />;
                    case 'PlotList': return <PlotList key={section._id} content={section.content} />;
                    case 'ProjectTabs': return <ProjectTabs key={section._id} content={section.content} />;
                    case 'Amenities': return <Amenities key={section._id} content={section.content} />;
                    default: return null;
                }
            })}
        </div>
    );
};
