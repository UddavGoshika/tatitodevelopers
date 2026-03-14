import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import {
    ChevronLeft,
    Save,
    Plus,
    Trash2,
    Type,
    Image as ImageIcon,
    Layout,
    HelpCircle,
    MessageSquare,
    Sparkles,
    ArrowUp,
    ArrowDown
} from 'lucide-react';
import AboutPage from '../../pages/AboutPage';
import Home from '../../pages/Home';
import { Hero as HomeHero } from '../../components/Hero';
import { About as HomeAbout } from '../../components/About';
import { Projects as HomeProjects } from '../../components/Projects';
import { Developers as HomeDevelopers } from '../../components/Developers';
import { Gallery as HomeGallery } from '../../components/Gallery';
import { Testimonials as HomeTestimonials } from '../../components/Testimonials';
import { FAQ as HomeFAQ } from '../../components/FAQ';
import { Contact as HomeContact } from '../../components/Contact';
import { ArchitecturalCurves } from '../../components/ui/ArchitecturalCurves';

const API_BASE = 'http://localhost:4000/api';

export const VisualBuilder = () => {
    const { id } = useParams();
    const [page, setPage] = useState<any>(null);
    const [sections, setSections] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [activeSectionId, setActiveSectionId] = useState<string | null>(null);
    const [editorTab, setEditorTab] = useState<'content' | 'style' | 'advanced'>('content');

    const availableBlocks = React.useMemo(() => {
        return [
            { id: 'Home Hero', label: 'Home Hero', icon: <Layout size={20} /> },
            { id: 'About Hero', label: 'About Hero', icon: <Layout size={20} /> },
            { id: 'Projects', label: 'Projects Grid', icon: <Sparkles size={20} /> },
            { id: 'About Us', label: 'About Narrative', icon: <Sparkles size={20} /> },
            { id: 'Developers', label: 'Team/Devs', icon: <ImageIcon size={20} /> },
            { id: 'Gallery', label: 'Cinematic Gallery', icon: <ImageIcon size={20} /> },
            { id: 'Testimonials', label: 'Client Reviews', icon: <MessageSquare size={20} /> },
            { id: 'FAQ', label: 'FAQ Accordion', icon: <HelpCircle size={20} /> },
            { id: 'Contact', label: 'Contact Section', icon: <MessageSquare size={20} /> },
            { id: 'Plot List', label: 'Plot List', icon: <Layout size={20} /> },
            { id: 'Proj Tabs', label: 'Project Tabs', icon: <Type size={20} /> },
            { id: 'Amenities', label: 'Amenities', icon: <Sparkles size={20} /> },
            { id: 'Proj Exec', label: 'Project Exec', icon: <Sparkles size={20} /> },
        ];
    }, []);

    const fetchPageData = async () => {
        setLoading(true);
        try {
            const pagesRes = await axios.get(`${API_BASE}/pages`);
            const p = pagesRes.data.find((x: any) => x._id === id);
            setPage(p);

            const sectionsRes = await axios.get(`${API_BASE}/pages/${id}/sections`);
            setSections(sectionsRes.data.sort((a: any, b: any) => a.sortOrder - b.sortOrder));
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPageData();
    }, [id]);

    const handleAddSection = async (type: string) => {
        const defaults: Record<string, any> = {
            Hero: { 
                title: 'Elite Residences', 
                subtitle: 'The peak of luxury.', 
                backgroundImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200',
                styles: { paddingTop: 120, paddingBottom: 120, textAlign: 'center', bgColor: '#0B0B0D', textColor: '#FFFFFF', accentColor: '#C6A75E' }
            },
            Features: { 
                heading: 'Our Landmarks', 
                description: 'Experience the perfection of architecture.',
                styles: { paddingTop: 80, paddingBottom: 80, bgColor: '#111116' }
            },
            Gallery: { heading: 'Interior Excellence', images: [], styles: { paddingTop: 60, paddingBottom: 60 } },
            FAQ: { title: 'Frequently Asked', items: [{ q: 'How do I book?', a: 'Contact our sales team.' }], styles: { paddingTop: 60, paddingBottom: 60 } },
            Contact: { heading: 'Get In Touch', email: 'sales@example.com', styles: { paddingTop: 80, paddingBottom: 80, bgColor: '#0B0B0D' } },
            PlotList: { 
                heading: 'Available Units', 
                plots: [
                    { id: '101', size: '1200 SqFt', price: '₹45L', status: 'Available' },
                    { id: '102', size: '1500 SqFt', price: '₹55L', status: 'Sold' }
                ],
                styles: { paddingTop: 80, paddingBottom: 80 }
            },
            ProjectTabs: { 
                tabs: ['Overview', 'Location', 'Amenities', 'Floor Plans'],
                activeTab: 'Overview',
                styles: { paddingTop: 40, paddingBottom: 40, bgColor: '#FFFFFF' }
            },
            Amenities: {
                heading: 'Elite Amenities',
                items: [
                    { title: 'Clubhouse', icon: 'Home' },
                    { title: 'Swimming Pool', icon: 'Droplets' },
                    { title: 'Gymnasium', icon: 'Dumbbell' }
                ],
                styles: { paddingTop: 80, paddingBottom: 80, bgColor: '#F9FAFB' }
            },
            ProjectExecution: {
                heading: 'Project Execution',
                description: 'Visionary Minds',
                styles: { paddingTop: 96, paddingBottom: 96, bgColor: '#111113' }
            }
        };

        try {
            const res = await axios.post(`${API_BASE}/pages/${id}/sections`, {
                type,
                sortOrder: sections.length,
                content: defaults[type] || { styles: { paddingTop: 60, paddingBottom: 60 } }
            });
            setSections([...sections, res.data]);
            setActiveSectionId(res.data._id);
        } catch (err) { alert("Failed to add block"); }
    };

    const handleUpdateSection = (sectionId: string, updates: any) => {
        setSections(sections.map(s => s._id === sectionId ? { ...s, ...updates } : s));
    };

    const handleUpdateContent = (sectionId: string, content: any) => {
        handleUpdateSection(sectionId, { content });
    };

    const handleMove = (index: number, direction: 'up' | 'down') => {
        const newSections = [...sections];
        const targetIndex = direction === 'up' ? index - 1 : index + 1;
        if (targetIndex < 0 || targetIndex >= newSections.length) return;
        [newSections[index], newSections[targetIndex]] = [newSections[targetIndex], newSections[index]];
        setSections(newSections.map((s, i) => ({ ...s, sortOrder: i })));
    };

    const handleSave = async () => {
        setIsSaving(true);
        try {
            await Promise.all(sections.map((s, idx) =>
                axios.put(`${API_BASE}/pages/${id}/sections/${s._id}`, { ...s, sortOrder: idx })
            ));
            alert("Lifecycle Evolution Published!");
        } catch (err) { alert("Publication failed"); }
        finally { setIsSaving(false); }
    };

    const activeSection = sections.find(s => s._id === activeSectionId);

    if (loading || !page) return (
        <div className="h-screen bg-[#0B0B0D] flex flex-col items-center justify-center gap-6">
            <div className="w-20 h-20 border-4 border-[#C6A75E]/10 border-t-[#C6A75E] rounded-full animate-spin"></div>
            <p className="text-[#C6A75E] font-bold uppercase tracking-[0.4em] animate-pulse">Initializing Astra Engine</p>
        </div>
    );

    return (
        <div className="flex h-screen bg-[#0B0B0D] text-[#F5F5F5] font-sans absolute inset-0 z-[100] overflow-hidden">
            {/* BUILDER SIDEBAR */}
            <aside className="w-96 bg-[#111116] border-r border-white/5 flex flex-col shadow-2xl z-30">
                <div className="p-6 border-b border-white/5 flex items-center justify-between bg-[#0B0B0D]/50">
                    <Link to="/admin/pages" className="p-2.5 hover:bg-white/5 rounded-xl transition-all text-gray-500 hover:text-white border border-transparent hover:border-white/10">
                        <ChevronLeft size={20} />
                    </Link>
                    <div className="text-center">
                        <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-[#C6A75E]">Evolution</h2>
                        <p className="text-[9px] text-gray-600 font-bold uppercase mt-1">Design System v2.4</p>
                    </div>
                    <div className="w-10"></div>
                </div>

                <div className="flex-1 overflow-y-auto custom-scrollbar">
                    {/* Tabs for Sidebar */}
                    <div className="flex border-b border-white/5 bg-[#0B0B0D]/30 sticky top-0 z-10">
                        <button onClick={() => setActiveSectionId(null)} className={`flex-1 p-4 text-[10px] font-bold uppercase tracking-widest transition-all ${!activeSectionId ? 'text-[#C6A75E] border-b-2 border-[#C6A75E]' : 'text-gray-500 hover:text-gray-300'}`}>Library</button>
                        <button onClick={() => activeSectionId && setEditorTab('content')} className={`flex-1 p-4 text-[10px] font-bold uppercase tracking-widest transition-all ${activeSectionId ? 'text-white' : 'text-gray-700 pointer-events-none'}`}>Sections</button>
                    </div>

                    {!activeSectionId ? (
                        <div className="p-8 space-y-8 animate-in fade-in duration-500">
                             <section>
                                <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                                    <Plus size={12} className="text-[#C6A75E]" /> Foundation Blocks
                                </p>
                                <div className="grid grid-cols-2 gap-4">
                                    {availableBlocks.map(block => (
                                        <BlockButton key={block.id} icon={block.icon} label={block.label} onClick={() => handleAddSection(block.id)} />
                                    ))}
                                </div>
                            </section>

                            <section className="pt-8 border-t border-white/5">
                                <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.2em] mb-6">Master Stack</p>
                                <div className="space-y-3">
                                    {sections.map((s, idx) => (
                                        <div key={s._id} 
                                             onClick={() => setActiveSectionId(s._id)}
                                             className={`flex items-center gap-4 p-4 rounded-2xl border transition-all cursor-pointer group ${activeSectionId === s._id ? 'bg-[#C6A75E]/10 border-[#C6A75E]/50' : 'bg-white/5 border-white/5 hover:border-white/10'}`}>
                                            <div className="w-8 h-8 rounded-xl bg-black/40 flex items-center justify-center text-[10px] font-bold text-[#C6A75E]">
                                                {idx + 1}
                                            </div>
                                            <span className="text-xs font-bold tracking-wide flex-1">{s.type} Section</span>
                                            <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button onClick={(e) => { e.stopPropagation(); handleMove(idx, 'up'); }} className="p-1.5 hover:text-[#C6A75E]"><ArrowUp size={14} /></button>
                                                <button onClick={(e) => { e.stopPropagation(); handleMove(idx, 'down'); }} className="p-1.5 hover:text-[#C6A75E]"><ArrowDown size={14} /></button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        </div>
                    ) : (
                        <div className="animate-in slide-in-from-right-4 duration-300 h-full flex flex-col">
                            {/* Editor Tabs */}
                            <div className="flex border-b border-white/5 bg-[#0B0B0D]/50 px-4">
                                {(['content', 'style', 'advanced'] as const).map(t => (
                                    <button 
                                        key={t}
                                        onClick={() => setEditorTab(t)}
                                        className={`px-4 py-3 text-[9px] font-black uppercase tracking-widest transition-all ${editorTab === t ? 'text-[#C6A75E] border-b border-[#C6A75E]' : 'text-gray-500'}`}
                                    >
                                        {t}
                                    </button>
                                ))}
                                <button onClick={() => setActiveSectionId(null)} className="ml-auto text-gray-600 hover:text-white p-2 text-xs">✕</button>
                            </div>

                            <div className="p-8 flex-1 overflow-y-auto space-y-8 custom-scrollbar pb-32">
                                {editorTab === 'content' && (
                                    <div className="space-y-6 animate-in fade-in duration-300">
                                        {activeSection.type === 'Hero' && (
                                            <>
                                                <InputField label="H1 Headline" value={activeSection.content.title} onChange={(v: string) => handleUpdateContent(activeSection._id, { ...activeSection.content, title: v })} />
                                                <TextareaField label="Supporting Subtext" value={activeSection.content.subtitle} onChange={(v: string) => handleUpdateContent(activeSection._id, { ...activeSection.content, subtitle: v })} />
                                                <InputField label="Background Media (URL)" value={activeSection.content.backgroundImage} onChange={(v: string) => handleUpdateContent(activeSection._id, { ...activeSection.content, backgroundImage: v })} />
                                            </>
                                        )}
                                        {activeSection.type === 'Features' && (
                                            <>
                                                <InputField label="Heading Title" value={activeSection.content.heading} onChange={(v: string) => handleUpdateContent(activeSection._id, { ...activeSection.content, heading: v })} />
                                                <TextareaField label="Core Description" value={activeSection.content.description} onChange={(v: string) => handleUpdateContent(activeSection._id, { ...activeSection.content, description: v })} />
                                            </>
                                        )}
                                        {activeSection.type === 'TextContent' && (
                                            <TextareaField label="Main Narrative" value={activeSection.content.text} onChange={(v: string) => handleUpdateContent(activeSection._id, { ...activeSection.content, text: v })} rows={12} />
                                        )}
                                        {activeSection.type === 'PlotList' && (
                                            <>
                                                <InputField label="Heading" value={activeSection.content.heading} onChange={(v: string) => handleUpdateContent(activeSection._id, { ...activeSection.content, heading: v })} />
                                                <div className="space-y-4">
                                                    <p className="text-[10px] text-gray-500 font-bold uppercase">Units Configuration</p>
                                                    {activeSection.content.plots?.map((plot: any, idx: number) => (
                                                        <div key={idx} className="p-4 bg-black/40 rounded-xl border border-white/5 space-y-2">
                                                            <InputField label="Unit Ref" value={plot.id} onChange={(v: string) => {
                                                                const newPlots = [...activeSection.content.plots];
                                                                newPlots[idx].id = v;
                                                                handleUpdateContent(activeSection._id, { ...activeSection.content, plots: newPlots });
                                                            }} />
                                                            <InputField label="Price/Size" value={plot.price} onChange={(v: string) => {
                                                                const newPlots = [...activeSection.content.plots];
                                                                newPlots[idx].price = v;
                                                                handleUpdateContent(activeSection._id, { ...activeSection.content, plots: newPlots });
                                                            }} />
                                                        </div>
                                                    ))}
                                                </div>
                                            </>
                                        )}
                                        {activeSection.type === 'ProjectTabs' && (
                                            <div className="space-y-4">
                                                <p className="text-[10px] text-gray-500 font-bold uppercase">Navigation Labels (Comma Separated)</p>
                                                <InputField 
                                                    label="Labels" 
                                                    value={activeSection.content.tabs?.join(', ')} 
                                                    onChange={(v: string) => handleUpdateContent(activeSection._id, { ...activeSection.content, tabs: v.split(',').map(s => s.trim()) })} 
                                                />
                                            </div>
                                        )}
                                        {activeSection.type === 'Amenities' && (
                                            <>
                                                <InputField label="Heading" value={activeSection.content.heading} onChange={(v: string) => handleUpdateContent(activeSection._id, { ...activeSection.content, heading: v })} />
                                                <div className="space-y-4">
                                                     <p className="text-[10px] text-gray-500 font-bold uppercase">Features</p>
                                                     {activeSection.content.items?.map((item: any, idx: number) => (
                                                         <div key={idx} className="flex gap-2">
                                                              <input 
                                                                className="flex-1 bg-black/40 border border-white/5 rounded-lg px-4 py-2 text-xs"
                                                                value={item.title} 
                                                                onChange={(e) => {
                                                                    const next = [...activeSection.content.items];
                                                                    next[idx].title = e.target.value;
                                                                    handleUpdateContent(activeSection._id, { ...activeSection.content, items: next });
                                                                }}
                                                              />
                                                         </div>
                                                     ))}
                                                </div>
                                            </>
                                        )}
                                        {activeSection.type === 'About Hero' && (
                                            <>
                                                <InputField label="H1 Headline" value={activeSection.content.title} onChange={(v: string) => handleUpdateContent(activeSection._id, { ...activeSection.content, title: v })} />
                                                <InputField label="Supporting Subtitle" value={activeSection.content.subtitle} onChange={(v: string) => handleUpdateContent(activeSection._id, { ...activeSection.content, subtitle: v })} />
                                                <TextareaField label="Narrative Text" value={activeSection.content.description} onChange={(v: string) => handleUpdateContent(activeSection._id, { ...activeSection.content, description: v })} />
                                            </>
                                        )}
                                        {activeSection.type === 'Plot List' && (
                                            <>
                                                <InputField label="Heading" value={activeSection.content.heading} onChange={(v: string) => handleUpdateContent(activeSection._id, { ...activeSection.content, heading: v })} />
                                                <div className="space-y-4">
                                                    <p className="text-[10px] text-gray-500 font-bold uppercase">Quick Plots (comma separated for ID, Size, Price)</p>
                                                    <p className="text-[9px] text-gray-400 italic">Example: 101, 150 SQ YDS, ₹6500</p>
                                                    <TextareaField label="Plots Data" value={activeSection.content.plotsRaw} onChange={(v: string) => handleUpdateContent(activeSection._id, { ...activeSection.content, plotsRaw: v })} />
                                                </div>
                                            </>
                                        )}
                                        {activeSection.type === 'ProjectExecution' && (
                                            <>
                                                <InputField label="Heading" value={activeSection.content.heading} onChange={(v: string) => handleUpdateContent(activeSection._id, { ...activeSection.content, heading: v })} />
                                                <TextareaField label="Description" value={activeSection.content.description} onChange={(v: string) => handleUpdateContent(activeSection._id, { ...activeSection.content, description: v })} />
                                            </>
                                        )}
                                        {/* Add other content fields here */}
                                    </div>
                                )}

                                {editorTab === 'style' && (
                                    <div className="space-y-8 animate-in fade-in duration-300">
                                        <div className="space-y-4">
                                            <p className="text-[10px] text-[#C6A75E] font-black uppercase tracking-widest border-b border-[#C6A75E]/20 pb-2">Color Palette</p>
                                            <ColorPicker label="Section Background" value={activeSection.content.styles?.bgColor} onChange={(v: string) => handleUpdateContent(activeSection._id, { ...activeSection.content, styles: { ...activeSection.content.styles, bgColor: v } })} />
                                            <ColorPicker label="Primary Text" value={activeSection.content.styles?.textColor} onChange={(v: string) => handleUpdateContent(activeSection._id, { ...activeSection.content, styles: { ...activeSection.content.styles, textColor: v } })} />
                                            <ColorPicker label="Brand Accent" value={activeSection.content.styles?.accentColor} onChange={(v: string) => handleUpdateContent(activeSection._id, { ...activeSection.content, styles: { ...activeSection.content.styles, accentColor: v } })} />
                                        </div>
                                        <div className="space-y-4">
                                            <p className="text-[10px] text-[#C6A75E] font-black uppercase tracking-widest border-b border-[#C6A75E]/20 pb-2">Position & Scale</p>
                                            <div className="grid grid-cols-2 gap-4">
                                                <NumberField label="Pad Top (px)" value={activeSection.content.styles?.paddingTop} onChange={(v: number) => handleUpdateContent(activeSection._id, { ...activeSection.content, styles: { ...activeSection.content.styles, paddingTop: v } })} />
                                                <NumberField label="Pad Btm (px)" value={activeSection.content.styles?.paddingBottom} onChange={(v: number) => handleUpdateContent(activeSection._id, { ...activeSection.content, styles: { ...activeSection.content.styles, paddingBottom: v } })} />
                                            </div>
                                            <SelectField label="Text Alignment" options={['left', 'center', 'right']} value={activeSection.content.styles?.textAlign} onChange={(v: string) => handleUpdateContent(activeSection._id, { ...activeSection.content, styles: { ...activeSection.content.styles, textAlign: v } })} />
                                        </div>
                                    </div>
                                )}

                                {editorTab === 'advanced' && (
                                    <div className="space-y-6 animate-in fade-in duration-300 text-center py-10">
                                         <Trash2 size={40} className="mx-auto text-red-500/20 mb-4" />
                                         <p className="text-xs text-gray-500 mb-6">Remove this entire segment from the master stack?</p>
                                         <button 
                                            onClick={() => {
                                                if(window.confirm("Purge this block?")) {
                                                    axios.delete(`${API_BASE}/pages/${id}/sections/${activeSection._id}`);
                                                    setSections(sections.filter(s => s._id !== activeSection._id));
                                                    setActiveSectionId(null);
                                                }
                                            }}
                                            className="w-full bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white border border-red-500/20 py-4 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] transition-all"
                                         >
                                            Confirm Block Purge
                                         </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>

                <div className="p-8 border-t border-white/5 bg-[#0B0B0D] shadow-[0_-20px_40px_rgba(0,0,0,0.4)]">
                    <button
                        onClick={handleSave}
                        disabled={isSaving}
                        className="w-full bg-[#C6A75E] text-black font-black py-5 rounded-[24px] flex items-center justify-center gap-3 hover:bg-white transition-all transform hover:scale-[1.02] active:scale-95 shadow-2xl shadow-[#C6A75E]/30 disabled:opacity-50"
                    >
                        <Save size={20} /> {isSaving ? 'SYNCING UNIVERSE...' : 'PUBLISH EVOLUTION'}
                    </button>
                </div>
            </aside>

            {/* LIVE CANVAS PREVIEW */}
            <main className="flex-1 overflow-y-auto bg-[#08080A] relative custom-scrollbar p-12">
                <div className="max-w-[1200px] mx-auto shadow-[0_40px_100px_rgba(0,0,0,0.8)] border border-white/5 rounded-[48px] overflow-hidden bg-white min-h-[90vh] transition-all duration-700">
                    <div className="p-8 bg-[#111116] border-b border-white/5 flex items-center justify-between">
                        <div className="flex gap-2">
                             <div className="w-3 h-3 rounded-full bg-red-500/20"></div>
                             <div className="w-3 h-3 rounded-full bg-yellow-500/20"></div>
                             <div className="w-3 h-3 rounded-full bg-green-500/20"></div>
                        </div>
                        <div className="bg-white/5 px-6 py-2 rounded-full border border-white/10 text-[10px] font-bold text-gray-500 tracking-widest">
                            ENVIRONMENT: <span className="text-white">LIVE_PREVIEW_CANVAS</span>
                        </div>
                        <div className="text-[10px] font-black italic text-[#C6A75E]">{page.title.toUpperCase()}</div>
                    </div>

                    <div className="bg-white min-h-screen text-black font-sans box-border">
                        {sections.length === 0 ? (
                            <div className="flex flex-col items-center justify-center h-full text-center min-h-[70vh]">
                                {page?.slug === 'about' ? (
                                    <div className="w-full origin-top scale-[0.6] opacity-70 pointer-events-none rounded-[40px] overflow-hidden border-4 border-[#C6A75E]/50 shadow-2xl relative">
                                        <div className="absolute inset-0 bg-black/10 z-[99]"></div>
                                        <AboutPage />
                                    </div>
                                ) : (page?.slug === 'home' || page?.slug === '/') ? (
                                    <div className="w-[1440px] origin-top scale-[0.5] opacity-70 pointer-events-none rounded-[40px] overflow-hidden border-4 border-[#C6A75E]/50 shadow-2xl relative">
                                        <div className="absolute inset-0 bg-black/10 z-[99]"></div>
                                        <Home />
                                    </div>
                                ) : (
                                    <>
                                        <div className="w-24 h-24 bg-[#0B0B0D] border border-white/10 rounded-full flex items-center justify-center animate-bounce mb-6">
                                            <Plus size={32} className="text-[#C6A75E]" />
                                        </div>
                                        <div className="text-center space-y-2">
                                            <h3 className="text-2xl font-bold font-serif text-white">Awaiting Components</h3>
                                            <p className="text-sm text-gray-500 max-w-sm italic">Add segments from the left sidebar to dynamically build this page.</p>
                                        </div>
                                    </>
                                )}
                            </div>
                        ) : (
                            sections.map((s) => (
                                <PreviewSection key={s._id} section={s} isActive={activeSectionId === s._id} onSelect={() => setActiveSectionId(s._id)} />
                            ))
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
};

const PreviewSection = ({ section, isActive, onSelect }: any) => {
    const { type, content } = section;
    const styles = content.styles || {};
    
    const wrapperStyle: React.CSSProperties = {
        paddingTop: `${styles.paddingTop || 80}px`,
        paddingBottom: `${styles.paddingBottom || 80}px`,
        textAlign: styles.textAlign || 'left',
        background: styles.bgColor || '#111116',
        color: styles.textColor || '#FFFFFF',
        position: 'relative',
        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        outline: isActive ? '4px solid #C6A75E' : 'none',
        outlineOffset: '-4px',
        cursor: 'pointer'
    };

    const renderContent = () => {
        switch(type) {
            case 'Home Hero':
                 return <div className="w-full pointer-events-none"><HomeHero /></div>;
            case 'Projects':
                 return <div className="w-full pointer-events-none"><HomeProjects /></div>;
            case 'About Us':
                 return <div className="w-full pointer-events-none"><HomeAbout /></div>;
            case 'Developers':
                 return <div className="w-full pointer-events-none"><HomeDevelopers /></div>;
            case 'Gallery':
                 return <div className="w-full pointer-events-none"><HomeGallery /></div>;
            case 'Testimonials':
                 return <div className="w-full pointer-events-none"><HomeTestimonials /></div>;
            case 'FAQ':
                 return <div className="w-full pointer-events-none"><HomeFAQ /></div>;
            case 'Contact':
                 return <div className="w-full pointer-events-none"><HomeContact /></div>;
            case 'About Hero':
                 return (
                    <section className="pt-64 pb-20 px-8 relative overflow-hidden text-center bg-[#0B0B0D] pointer-events-none">
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle,rgba(198,167,94,0.05)_0%,transparent_70%)] pointer-events-none" />
                        <div className="max-w-[1440px] mx-auto relative z-10">
                            <span className="text-[#C6A75E] tracking-[10px] uppercase text-[10px] font-bold mb-8 block">ESTABLISHED 1995</span>
                            <h1 className="text-7xl md:text-9xl font-bold mb-6 leading-tight" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, color: '#F5F5F5' }}>
                                About <span className="text-[#C6A75E] italic">Us</span>
                            </h1>
                            <h2 className="text-2xl md:text-4xl text-[#C6A75E] italic mb-12 font-serif">Crafting Global Legacies</h2>
                            <div className="w-32 h-[1px] bg-[#C6A75E] mx-auto mb-16 shadow-[0_0_15px_rgba(198,167,94,0.5)]" />
                            <p className="text-xl text-[#B5B5B5] max-w-3xl mx-auto leading-relaxed font-light tracking-wide">
                                For over three decades, TATITO has been synonymous with architectural excellence and unparalleled luxury.
                            </p>
                        </div>
                    </section>
                 );
            case 'ProjectExecution':
                return (
                    <div className="relative overflow-hidden w-full py-16">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-[#C6A75E]/10 blur-[100px] rounded-full pointer-events-none"></div>
                        <div className="max-w-[1440px] mx-auto px-8 relative z-10 flex flex-col items-center text-center">
                            <span className="text-[#C6A75E] tracking-[10px] uppercase text-[12px] font-bold mb-6 block drop-shadow-lg">
                                {content.heading || 'Project Execution'}
                            </span>
                            <h2 className="text-5xl md:text-6xl font-serif text-white mb-8 tracking-tighter shadow-black drop-shadow-lg">
                                {content.description || 'Visionary Minds'}
                            </h2>
                            <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#C6A75E] to-transparent"></div>
                        </div>
                    </div>
                );
            case 'Hero':
                return (
                    <div className="relative overflow-hidden rounded-[40px] flex items-center justify-center min-h-[600px] w-full shadow-2xl border border-white/5">
                        <img src={content.backgroundImage || 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200'} className="absolute inset-0 w-full h-full object-cover brightness-[0.3]" alt="" />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-transparent to-transparent opacity-80" />
                        <div className="relative z-10 w-full px-12 text-center flex flex-col items-center">
                            <h1 className="text-6xl md:text-8xl font-serif text-[#C6A75E] mb-6 uppercase tracking-widest font-black drop-shadow-[0_4px_15px_rgba(198,167,94,0.3)]">{content.title}</h1>
                            <p className="text-[#F5F5F5] text-xl md:text-2xl font-serif italic border-l-2 border-[#C6A75E] pl-6 max-w-3xl leading-relaxed bg-black/30 p-6 rounded-2xl backdrop-blur-sm shadow-xl">{content.subtitle}</p>
                        </div>
                    </div>
                );
            case 'Features':
                return (
                    <div className="container mx-auto px-12 text-center py-20 relative overflow-hidden">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#C6A75E]/5 blur-[120px] rounded-full pointer-events-none"></div>
                        <span className="text-[#C6A75E] tracking-[10px] uppercase text-[10px] font-bold mb-6 block">Discover</span>
                        <h2 className="text-4xl md:text-5xl font-serif text-white mb-8 tracking-wide drop-shadow-lg">{content.heading}</h2>
                        <div className="w-16 h-[1px] bg-[#C6A75E] mx-auto mb-10"></div>
                        <p className="text-gray-400 text-lg md:text-xl max-w-4xl mx-auto leading-loose italic">{content.description}</p>
                    </div>
                );
            case 'Gallery':
                return (
                    <div className="container mx-auto px-12 py-16 text-center">
                        <span className="text-[#C6A75E] tracking-[8px] uppercase text-[10px] font-bold mb-4 block">Visuals</span>
                        <h2 className="text-4xl md:text-5xl font-serif text-white mb-16 tracking-wide drop-shadow-lg">{content.heading}</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {[1,2,3,4,5,6].map(i => (
                                <div key={i} className="aspect-[4/5] bg-black/50 rounded-[32px] overflow-hidden flex items-center justify-center border border-white/5 hover:border-[#C6A75E]/30 transition-all group backdrop-blur-sm">
                                    <div className="opacity-40 flex flex-col items-center gap-3 group-hover:opacity-100 transition-opacity">
                                        <ImageIcon size={32} className="text-[#C6A75E]" />
                                        <span className="italic text-gray-400 text-[10px] uppercase font-bold tracking-widest">Asset {i}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                );
            case 'FAQ':
                return (
                    <div className="container mx-auto px-12 max-w-4xl py-16">
                        <div className="text-center mb-16">
                             <span className="text-[#C6A75E] tracking-[10px] uppercase text-[10px] font-bold mb-4 block">Knowledge Base</span>
                             <h2 className="text-4xl md:text-5xl font-serif text-white tracking-wide">{content.title}</h2>
                        </div>
                        <div className="space-y-6">
                            {content.items?.map((item: any, i: number) => (
                                <div key={i} className="p-8 bg-[#111116] border border-white/5 hover:border-[#C6A75E]/20 rounded-3xl transition-all shadow-xl shadow-black/20">
                                    <p className="font-bold text-[#C6A75E] mb-3 uppercase text-[10px] tracking-widest flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-[#C6A75E] inline-block mb-1"></div> Question {i+1}
                                    </p>
                                    <p className="text-xl font-bold text-white mb-4 leading-relaxed">{item.q}</p>
                                    <p className="text-gray-400 leading-relaxed italic border-t border-white/5 pt-4">{item.a}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                );
            case 'Testimonials':
                return (
                    <div className="container mx-auto px-12 py-20 text-center relative">
                         <div className="absolute top-0 right-0 w-96 h-96 bg-[#C6A75E]/5 blur-[120px] rounded-full pointer-events-none"></div>
                         <span className="text-[#C6A75E] tracking-[10px] uppercase text-[10px] font-bold mb-4 block">Client Voices</span>
                         <h2 className="text-4xl md:text-5xl font-serif text-white mb-16 tracking-wide drop-shadow-lg">{content.heading}</h2>
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
                             {content.list?.map((t: any, i: number) => (
                                 <div key={i} className="p-10 bg-[#111116] border border-white/5 rounded-[40px] shadow-2xl relative overflow-hidden group hover:border-[#C6A75E]/30 transition-all">
                                     <div className="text-[#C6A75E] text-6xl mb-4 font-serif absolute -top-2 -left-2 opacity-20 group-hover:scale-110 transition-transform">“</div>
                                     <p className="text-xl text-gray-300 leading-loose italic mb-10 relative z-10 px-4">"{t.feedback}"</p>
                                     <div className="flex items-center gap-4 px-4 relative z-10 border-t border-white/5 pt-6">
                                         <div className="w-10 h-10 rounded-full bg-black border border-[#C6A75E]/30 flex items-center justify-center text-[#C6A75E] font-bold">{t.name ? t.name[0] : 'C'}</div>
                                         <p className="font-black uppercase tracking-widest text-[10px] text-[#C6A75E]">{t.name}</p>
                                     </div>
                                 </div>
                             ))}
                         </div>
                    </div>
                );
            case 'Plot List':
            case 'PlotList':
                return (
                    <div className="container mx-auto px-12 py-20 bg-[#0B0B0D]">
                        <span className="text-[#C6A75E] tracking-[10px] uppercase text-[10px] font-bold mb-6 block text-center">Elite Units</span>
                        <h2 className="text-4xl md:text-5xl font-serif text-white mb-16 tracking-wide drop-shadow-lg text-center uppercase">{content.heading || 'Available Inventory'}</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {(content.plots || [
                                { id: '101', size: '150 SQ YDS', price: '₹6,500', status: 'Available' },
                                { id: '102', size: '320 SQ YDS', price: '₹7,500', status: 'Available' },
                                { id: '103', size: '200 SQ YDS', price: '₹4,500', status: 'Sold' }
                            ]).map((p: any, i: number) => (
                                <div key={i} className="bg-[#111116] border border-white/5 rounded-[40px] p-10 hover:border-[#C6A75E]/30 transition-all group shadow-2xl relative overflow-hidden">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-[#C6A75E]/5 blur-[60px] rounded-full"></div>
                                    <div className="flex justify-between items-center mb-8 relative z-10">
                                        <span className="text-3xl font-serif text-white italic">Unit {p.id}</span>
                                        <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${p.status === 'Available' ? 'bg-[#C6A75E]/20 text-[#C6A75E]' : 'bg-red-500/10 text-red-500 opacity-50'}`}>{p.status}</span>
                                    </div>
                                    <div className="space-y-4 relative z-10">
                                        <div className="flex justify-between text-[10px] font-bold text-gray-500 uppercase tracking-[4px] border-b border-white/5 pb-2">
                                            <span>Dimension</span>
                                            <span className="text-white italic">{p.size}</span>
                                        </div>
                                        <div className="flex justify-between text-[10px] font-bold text-gray-500 uppercase tracking-[4px]">
                                             <span>Launch Price</span>
                                             <span className="text-[#C6A75E]">{p.price}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                );
            case 'Proj Tabs':
            case 'ProjectTabs':
                return (
                    <div className="container mx-auto px-12 py-10 bg-black">
                        <div className="flex justify-center border-b border-white/5 mb-12 gap-8">
                             {(content.tabs || ['Overview', 'Location', 'Amenities', 'Connectivity']).map((t: string) => (
                                 <div key={t} className={`px-8 py-6 text-[10px] font-black uppercase tracking-[0.4em] cursor-pointer transition-all ${content.activeTab === t || t === 'Overview' ? 'text-[#C6A75E] border-b-2 border-[#C6A75E]' : 'text-gray-600 hover:text-white'}`}>
                                     {t}
                                 </div>
                             ))}
                        </div>
                        <div className="aspect-video bg-[#111116] border border-white/5 rounded-[48px] flex flex-col items-center justify-center gap-6 group relative overflow-hidden">
                             <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(198,167,94,0.03)_0%,transparent_70%)]" />
                             <div className="w-20 h-20 rounded-full border border-[#C6A75E]/30 flex items-center justify-center text-[#C6A75E] animate-pulse">
                                 <Layout size={32} />
                             </div>
                             <p className="text-[10px] text-gray-500 font-bold uppercase tracking-[0.6em] relative z-10 italic">Interactive Tab Content Module</p>
                        </div>
                    </div>
                );
            case 'Amenities':
                return (
                    <div className="container mx-auto px-12 py-24 bg-[#0B0B0D] relative overflow-hidden">
                        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#C6A75E]/5 blur-[120px] rounded-full pointer-events-none"></div>
                        <span className="text-[#C6A75E] tracking-[10px] uppercase text-[10px] font-bold mb-6 block text-center">World Class</span>
                        <h2 className="text-4xl md:text-5xl font-serif text-white mb-20 tracking-wide drop-shadow-lg text-center">{content.heading || 'Curated Amenities'}</h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                            {(content.items || [
                                { title: 'Royal Clubhouse' },
                                { title: 'Infinity Pool' },
                                { title: 'Lush Gardens' },
                                { title: 'Elite Security' }
                            ]).map((item: any, i: number) => (
                                <div key={i} className="aspect-square bg-[#111116] border border-white/5 rounded-[48px] p-10 flex flex-col items-center justify-center gap-8 transition-all hover:bg-black group hover:border-[#C6A75E]/40 shadow-2xl">
                                    <div className="w-20 h-20 rounded-[32px] bg-[#C6A75E]/5 flex items-center justify-center text-[#C6A75E] group-hover:bg-[#C6A75E] group-hover:text-black transition-all">
                                        <Sparkles size={36} />
                                    </div>
                                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 group-hover:text-white text-center">{item.title}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                );
            case 'Proj Exec':
            case 'ProjectExecution':
                return (
                    <div className="relative overflow-hidden w-full py-24 bg-black">
                        <div className="absolute top-0 right-0 w-96 h-96 bg-[#C6A75E]/10 blur-[120px] rounded-full pointer-events-none"></div>
                        <div className="max-w-[1440px] mx-auto px-8 relative z-10 flex flex-col items-center text-center">
                            <span className="text-[#C6A75E] tracking-[12px] uppercase text-[12px] font-bold mb-8 block drop-shadow-lg">
                                {content.heading || 'Project Execution'}
                            </span>
                            <h2 className="text-6xl md:text-8xl font-serif text-white mb-10 tracking-tighter drop-shadow-2xl italic">
                                {content.description || 'Visionary Minds'}
                            </h2>
                            <div className="w-40 h-[1px] bg-gradient-to-r from-transparent via-[#C6A75E] to-transparent mb-12 shadow-[0_0_20px_rgba(198,167,94,0.5)]"></div>
                             <div className="grid grid-cols-3 gap-20 w-full max-w-4xl opacity-40 grayscale">
                                 {[1,2,3].map(i => <div key={i} className="h-1 bg-white/10 rounded-full"></div>)}
                             </div>
                        </div>
                    </div>
                );
            default:
                return <div className="p-20 text-center opacity-40 border-2 border-dashed border-white/10 rounded-[40px] m-12">Segment Rendering Module: {type}</div>;
        }
    }

    return (
        <div style={wrapperStyle} onClick={onSelect} className="group overflow-hidden">
             {isActive && (
                <div className="absolute top-8 right-8 bg-[#C6A75E] text-black text-[9px] font-black uppercase tracking-[0.3em] px-4 py-2 rounded-full z-10 animate-in zoom-in-50">
                    MASTER_ACTIVE_BLOCK
                </div>
             )}
             {renderContent()}
        </div>
    );
};

const BlockButton = ({ icon, label, onClick }: any) => (
    <button onClick={onClick} className="flex flex-col items-center justify-center p-6 bg-[#0B0B0D] border border-white/5 rounded-[32px] hover:border-[#C6A75E]/50 group transition-all transform hover:scale-[1.05] active:scale-95 shadow-lg">
        <div className="text-gray-500 group-hover:text-[#C6A75E] transition-colors mb-3 transform group-hover:rotate-12 transition-transform">{icon}</div>
        <span className="text-[9px] font-black uppercase tracking-[0.2em] text-gray-600 group-hover:text-white transition-colors text-center">{label}</span>
    </button>
);

const InputField = ({ label, value, onChange }: any) => (
    <div className="space-y-3">
        <label className="text-[9px] font-black uppercase tracking-[0.3em] text-[#C6A75E] block px-1">{label}</label>
        <input
            type="text"
            value={value || ''}
            onChange={e => onChange(e.target.value)}
            className="w-full bg-[#0B0B0D] border border-white/5 rounded-[20px] px-6 py-5 outline-none focus:border-[#C6A75E] transition-all text-sm font-medium text-white shadow-inner"
        />
    </div>
);

const TextareaField = ({ label, value, onChange, rows = 4 }: any) => (
    <div className="space-y-3">
        <label className="text-[9px] font-black uppercase tracking-[0.3em] text-[#C6A75E] block px-1">{label}</label>
        <textarea
            rows={rows}
            value={value || ''}
            onChange={e => onChange(e.target.value)}
            className="w-full bg-[#0B0B0D] border border-white/5 rounded-[24px] px-6 py-5 outline-none focus:border-[#C6A75E] transition-all text-sm font-medium text-white resize-none leading-relaxed shadow-inner"
        />
    </div>
);

const NumberField = ({ label, value, onChange }: any) => (
    <div className="space-y-2">
        <label className="text-[9px] font-black uppercase tracking-[0.2em] text-gray-500 block px-1">{label}</label>
        <input
            type="number"
            value={value || 0}
            onChange={e => onChange(parseInt(e.target.value))}
            className="w-full bg-[#0B0B0D] border border-white/5 rounded-xl px-4 py-3 outline-none focus:border-[#C6A75E] transition-all text-xs font-bold text-white shadow-inner"
        />
    </div>
);

const SelectField = ({ label, options, value, onChange }: any) => (
    <div className="space-y-2">
        <label className="text-[9px] font-black uppercase tracking-[0.2em] text-gray-500 block px-1">{label}</label>
        <select
            value={value || options[0]}
            onChange={e => onChange(e.target.value)}
            className="w-full bg-[#0B0B0D] border border-white/5 rounded-xl px-4 py-3 outline-none focus:border-[#C6A75E] transition-all text-xs font-bold text-white shadow-inner appearance-none lowercase"
        >
            {options.map((o: any) => <option key={o} value={o}>{o}</option>)}
        </select>
    </div>
);

const ColorPicker = ({ label, value, onChange }: any) => (
    <div className="flex items-center justify-between gap-4 p-4 bg-black/20 rounded-2xl border border-white/5 transition-all hover:border-white/10">
        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{label}</label>
        <div className="flex items-center gap-3">
            <input 
                type="color" 
                value={value || '#000000'} 
                onChange={e => onChange(e.target.value)}
                className="w-8 h-8 rounded-lg cursor-pointer bg-transparent border-none"
            />
            <input 
                type="text" 
                value={value || ''}
                onChange={e => onChange(e.target.value)}
                className="w-20 bg-transparent border-none text-[10px] font-mono text-gray-500 outline-none uppercase"
                placeholder="#000000"
            />
        </div>
    </div>
);
