import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { X, Landmark, CheckCircle2, ChevronDown, Building2, Map } from 'lucide-react';

interface BookSiteVisitModalProps {
    isOpen: boolean;
    onClose: () => void;
    projectName?: string;
}

export function BookSiteVisitModal({ isOpen, onClose, projectName }: BookSiteVisitModalProps) {
    const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('submitting');

        try {
            const formData = new FormData(e.target as HTMLFormElement);
            const data = Object.fromEntries(formData.entries());
            const submissionData = {
                ...data,
                projectName: projectName || 'Not specified'
            };

            const apiUrl = import.meta.env.VITE_ADMIN_API_URL || 'http://localhost:4000';

            // 1. Submit to Email Service
            const emailResponse = await fetch(`${apiUrl}/api/email/send-email`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    formId: 'site-visit',
                    data: submissionData
                })
            });

            if (!emailResponse.ok) {
                throw new Error('Email submission failed');
            }

            // 2. Submit to Admin Dashboard API (optional)
            try {
                await fetch(`${apiUrl}/api/submissions`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        formId: 'site-visit',
                        data: submissionData
                    })
                });
            } catch (apiErr) {
                console.warn('Dashboard submission failed', apiErr);
            }

            setStatus('success');
            setTimeout(() => {
                onClose();
                setStatus('idle');
            }, 3000);
        } catch (err) {
            console.error('Submission error:', err);
            setStatus('error');
        }
    };

    if (!mounted) return null;

    return createPortal(
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 md:p-8">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/90 backdrop-blur-xl"
                    />

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 30 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 30 }}
                        className="relative w-full max-w-4xl bg-[#161618] border border-[#C6A75E]/20 rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,1)] z-[10001] max-h-[90vh] flex flex-col"
                    >
                        <div className="overflow-y-auto custom-scrollbar flex-1">
                            <button
                                onClick={onClose}
                                className="absolute top-6 right-6 md:top-8 md:right-8 text-[#C6A75E] hover:rotate-90 transition-all duration-500 z-[10002] p-2 bg-white/[0.05] rounded-full"
                            >
                                <X className="w-5 h-5 md:w-6 md:h-6" />
                            </button>

                            <div className="grid grid-cols-1 lg:grid-cols-12">
                                {/* Left Panel */}
                                <div className="lg:col-span-4 bg-[#0B0B0D] p-8 md:p-12 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#C6A75E]/10 bg-[radial-gradient(circle_at_top_left,rgba(198,167,94,0.06)_0%,transparent_70%)] outline outline-1 outline-white/5">
                                    <div>
                                        <span className="text-[#C6A75E] tracking-[6px] text-[10px] font-black uppercase mb-4 md:mb-6 block">Reservation</span>
                                        <h2 className="text-3xl md:text-4xl text-white font-serif mb-6 md:mb-8 leading-tight">Book Your <span className="text-[#C6A75E] italic">Private Site Visit</span> {projectName && <span className="text-white/40 block text-2xl mt-2">to {projectName}</span>}</h2>
                                        <p className="text-[#8A8A8A] text-[13px] md:text-[14px] leading-relaxed mb-8 md:mb-12 font-light">Experience the craftsmanship and legacy of {projectName || 'our premium developments'} firsthand.</p>

                                        <div className="space-y-6">
                                            <div className="flex items-start gap-4">
                                                <div className="w-10 h-10 border border-[#C6A75E]/20 bg-[#C6A75E]/5 flex items-center justify-center text-[#C6A75E] rounded-2xl shrink-0">
                                                    <Building2 className="w-5 h-5" />
                                                </div>
                                                <div>
                                                    <h4 className="text-[10px] tracking-[2px] uppercase text-[#F5F5F5] font-bold">Property Preview</h4>
                                                    <p className="text-[11px] text-[#555] font-light">Walkthrough of site assets.</p>
                                                </div>
                                            </div>
                                            <div className="flex items-start gap-4">
                                                <div className="w-10 h-10 border border-[#C6A75E]/20 bg-[#C6A75E]/5 flex items-center justify-center text-[#C6A75E] rounded-2xl shrink-0">
                                                    <Map className="w-5 h-5" />
                                                </div>
                                                <div>
                                                    <h4 className="text-[10px] tracking-[2px] uppercase text-[#F5F5F5] font-bold">Expert Briefing</h4>
                                                    <p className="text-[11px] text-[#555] font-light">Project discussion.</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mt-12 lg:mt-16 flex items-center gap-4 text-[9px] tracking-[4px] uppercase text-[#C6A75E]/30 font-black">
                                        <Landmark className="w-4 h-4" />
                                        <span>Authorized Desk</span>
                                    </div>
                                </div>

                                {/* Right Form Panel */}
                                <div className="lg:col-span-8 p-8 md:p-12 lg:p-16">
                                    {status === 'success' ? (
                                        <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-center space-y-8">
                                            <div className="w-20 h-20 bg-[#C6A75E]/10 border border-[#C6A75E]/30 rounded-full flex items-center justify-center text-[#C6A75E]">
                                                <CheckCircle2 className="w-10 h-10 animate-bounce" />
                                            </div>
                                            <div className="space-y-4">
                                                <h3 className="text-2xl text-white font-serif italic">Request Sent Successfully</h3>
                                                <p className="text-[#C6A75E] text-[11px] uppercase tracking-[3px] font-bold">Thank you! Our property experts will contact you shortly.</p>
                                            </div>
                                        </div>
                                    ) : (
                                        <form onSubmit={handleSubmit} className="space-y-8 md:space-y-10">
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
                                                <div className="relative group/field">
                                                    <input required name="firstName" type="text" placeholder=" " className="w-full bg-transparent border-b border-[#C6A75E]/20 py-3 text-[#F5F5F5] focus:outline-none focus:border-[#C6A75E] transition-all peer text-sm font-medium" />
                                                    <label className="absolute left-0 top-3 text-[#7A7A7A] transition-all duration-500 pointer-events-none peer-focus:-top-4 peer-focus:text-[10px] peer-focus:tracking-[4px] peer-focus:uppercase peer-focus:text-[#C6A75E] peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:tracking-[4px] peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:text-[#C6A75E]">First Name</label>
                                                </div>
                                                <div className="relative group/field">
                                                    <input required name="lastName" type="text" placeholder=" " className="w-full bg-transparent border-b border-[#C6A75E]/20 py-3 text-[#F5F5F5] focus:outline-none focus:border-[#C6A75E] transition-all peer text-sm font-medium" />
                                                    <label className="absolute left-0 top-3 text-[#7A7A7A] transition-all duration-500 pointer-events-none peer-focus:-top-4 peer-focus:text-[10px] peer-focus:tracking-[4px] peer-focus:uppercase peer-focus:text-[#C6A75E] peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:tracking-[4px] peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:text-[#C6A75E]">Last Name</label>
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
                                                <div className="relative group/field">
                                                    <input required name="email" type="email" placeholder=" " className="w-full bg-transparent border-b border-[#C6A75E]/20 py-3 text-[#F5F5F5] focus:outline-none focus:border-[#C6A75E] transition-all peer text-sm font-medium" />
                                                    <label className="absolute left-0 top-3 text-[#7A7A7A] transition-all duration-500 pointer-events-none peer-focus:-top-4 peer-focus:text-[10px] peer-focus:tracking-[4px] peer-focus:uppercase peer-focus:text-[#C6A75E] peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:tracking-[4px] peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:text-[#C6A75E]">Email Address</label>
                                                </div>
                                                <div className="relative group/field">
                                                    <input required name="phone" type="tel" placeholder=" " className="w-full bg-transparent border-b border-[#C6A75E]/20 py-3 text-[#F5F5F5] focus:outline-none focus:border-[#C6A75E] transition-all peer text-sm font-medium" />
                                                    <label className="absolute left-0 top-3 text-[#7A7A7A] transition-all duration-500 pointer-events-none peer-focus:-top-4 peer-focus:text-[10px] peer-focus:tracking-[4px] peer-focus:uppercase peer-focus:text-[#C6A75E] peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:tracking-[4px] peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:text-[#C6A75E]">Phone Number</label>
                                                </div>
                                            </div>

                                            <div className="relative group/field">
                                                <input required name="residentialAddress" type="text" placeholder=" " className="w-full bg-transparent border-b border-[#C6A75E]/20 py-3 text-[#F5F5F5] focus:outline-none focus:border-[#C6A75E] transition-all peer text-sm font-medium" />
                                                <label className="absolute left-0 top-3 text-[#7A7A7A] transition-all duration-500 pointer-events-none peer-focus:-top-4 peer-focus:text-[10px] peer-focus:tracking-[4px] peer-focus:uppercase peer-focus:text-[#C6A75E] peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:tracking-[4px] peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:text-[#C6A75E]">Residential Address</label>
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
                                                <div className="relative group/field">
                                                    <select name="propertyType" required className="w-full bg-transparent border-b border-[#C6A75E]/20 py-3 text-[#F5F5F5] focus:outline-none focus:border-[#C6A75E] transition-all appearance-none text-sm cursor-pointer font-medium">
                                                        <option value="" className="bg-[#111113]">What are you looking for?</option>
                                                        <option value="Open Plots" className="bg-[#111113]">Open Plots</option>
                                                        <option value="Apartments" className="bg-[#111113]">Apartments</option>
                                                        <option value="Villas" className="bg-[#111113]">Villas</option>
                                                        <option value="Individual Houses" className="bg-[#111113]">Individual Houses</option>
                                                        <option value="Interiors" className="bg-[#111113]">Interiors</option>
                                                        <option value="Investment" className="bg-[#111113]">Investment</option>
                                                    </select>
                                                    <div className="absolute right-0 bottom-3 pointer-events-none">
                                                        <ChevronDown className="w-4 h-4 text-[#C6A75E]" />
                                                    </div>
                                                </div>
                                                <div className="relative group/field">
                                                    <input required name="propertyPlace" type="text" defaultValue={projectName || ''} placeholder=" " className="w-full bg-transparent border-b border-[#C6A75E]/20 py-3 text-[#F5F5F5] focus:outline-none focus:border-[#C6A75E] transition-all peer text-sm font-medium" />
                                                    <label className="absolute left-0 top-3 text-[#7A7A7A] transition-all duration-500 pointer-events-none peer-focus:-top-4 peer-focus:text-[10px] peer-focus:tracking-[4px] peer-focus:uppercase peer-focus:text-[#C6A75E] peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:tracking-[4px] peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:text-[#C6A75E]">Target Location & Area</label>
                                                </div>
                                            </div>

                                            <div className="relative pt-4 group/field">
                                                <textarea
                                                    name="specifications"
                                                    rows={1}
                                                    placeholder=" "
                                                    className="w-full bg-transparent border-b border-[#C6A75E]/20 py-3 text-[#F5F5F5] focus:outline-none focus:border-[#C6A75E] transition-all peer resize-none text-sm font-medium"
                                                />
                                                <label className="absolute left-0 top-3 text-[#7A7A7A] transition-all duration-500 pointer-events-none peer-focus:-top-4 peer-focus:text-[10px] peer-focus:tracking-[4px] peer-focus:uppercase peer-focus:text-[#C6A75E] peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:tracking-[4px] peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:text-[#C6A75E]">
                                                    Bespoke Requirements / Specifications
                                                </label>
                                            </div>

                                            <button
                                                disabled={status === 'submitting'}
                                                type="submit"
                                                className="w-full relative py-5 bg-[#C6A75E] text-black font-black tracking-[6px] md:tracking-[8px] text-[10px] uppercase transition-all duration-700 hover:bg-[#E8D8A0] hover:shadow-[0_20px_50px_rgba(198,167,94,0.3)] disabled:opacity-50 rounded-full mt-4 shadow-xl"
                                            >
                                                {status === 'submitting' ? 'Sending Request...' : 'Confirm Reservation'}
                                            </button>

                                            {status === 'error' && (
                                                <p className="text-red-500 text-[10px] text-center uppercase tracking-[2px] font-bold">Failed to send request. Please try again or call us.</p>
                                            )}
                                        </form>
                                    )}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div >
            )
            }
        </AnimatePresence >,
        document.body
    );
}
