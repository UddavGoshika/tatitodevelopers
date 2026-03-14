import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, CheckCircle2, ChevronDown } from 'lucide-react';

interface ContactModalProps {
    isOpen: boolean;
    onClose: () => void;
    projectName?: string;
}

export function ContactModal({ isOpen, onClose, projectName }: ContactModalProps) {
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

            const apiUrl = import.meta.env.VITE_ADMIN_API_URL || 'http://localhost:4000';

            // 1. Submit to Email Service
            const emailResponse = await fetch(`${apiUrl}/api/email/send-email`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    formId: 'contact-enquiry',
                    data: data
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
                        formId: 'contact-enquiry',
                        data: data
                    })
                });
            } catch (apiErr) {
                console.warn('Dashboard submission failed', apiErr);
            }

            setStatus('success');
            setTimeout(() => {
                onClose();
                setStatus('idle');
            }, 5000);
        } catch (err) {
            console.error('Enquiry error:', err);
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
                        className="fixed inset-0 bg-black/98 backdrop-blur-3xl"
                    />

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 30 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 30 }}
                        className="relative w-full max-w-2xl bg-[#161618] border border-[#C6A75E]/20 rounded-[3rem] overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,1)] z-[10001] max-h-[90vh] flex flex-col"
                    >
                        <div className="overflow-y-auto custom-scrollbar flex-1 p-8 md:p-12">
                            <button
                                onClick={onClose}
                                className="absolute top-8 right-8 text-[#C6A75E] hover:rotate-90 transition-all duration-500 z-[10002] p-2 bg-white/[0.05] rounded-full"
                            >
                                <X className="w-6 h-6" />
                            </button>

                            <div className="mb-12 text-center">
                                <span className="text-[#C6A75E] tracking-[8px] text-[10px] font-black uppercase mb-4 block">Enquiry</span>
                                <h2 className="text-3xl md:text-4xl text-white font-serif italic mb-4">Contact <span className="text-[#C6A75E]">Our Specialists</span></h2>
                                <div className="w-16 h-[1px] bg-[#C6A75E]/30 mx-auto" />
                            </div>

                            <AnimatePresence mode="wait">
                                {status === 'success' ? (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="py-12 flex flex-col items-center justify-center text-center space-y-8"
                                    >
                                        <CheckCircle2 className="w-20 h-20 text-[#C6A75E] animate-bounce" />
                                        <div className="space-y-4">
                                            <h3 className="text-2xl text-white font-serif italic">Enquiry Sent Successfully</h3>
                                            <p className="text-[#C6A75E] tracking-[3px] text-[11px] uppercase leading-loose font-bold max-w-sm mx-auto">
                                                Thank you! Our specialists have received your message and will get back to you soon.
                                            </p>
                                        </div>
                                    </motion.div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="space-y-8">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                            <div className="relative group/field">
                                                <input name="firstName" required type="text" placeholder=" " className="w-full bg-transparent border-b border-[#C6A75E]/20 py-4 text-[#F5F5F5] focus:outline-none focus:border-[#C6A75E] transition-all duration-700 peer text-sm font-medium" />
                                                <label className="absolute left-0 top-4 text-[#7A7A7A] transition-all duration-500 pointer-events-none peer-focus:-top-4 peer-focus:text-[10px] peer-focus:tracking-[4px] peer-focus:uppercase peer-focus:text-[#C6A75E] peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:tracking-[4px] peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:text-[#C6A75E]">First Name</label>
                                            </div>
                                            <div className="relative group/field">
                                                <input name="lastName" required type="text" placeholder=" " className="w-full bg-transparent border-b border-[#C6A75E]/20 py-4 text-[#F5F5F5] focus:outline-none focus:border-[#C6A75E] transition-all duration-700 peer text-sm font-medium" />
                                                <label className="absolute left-0 top-4 text-[#7A7A7A] transition-all duration-500 pointer-events-none peer-focus:-top-4 peer-focus:text-[10px] peer-focus:tracking-[4px] peer-focus:uppercase peer-focus:text-[#C6A75E] peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:tracking-[4px] peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:text-[#C6A75E]">Last Name</label>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                            <div className="relative group/field">
                                                <input name="email" required type="email" placeholder=" " className="w-full bg-transparent border-b border-[#C6A75E]/20 py-4 text-[#F5F5F5] focus:outline-none focus:border-[#C6A75E] transition-all duration-700 peer text-sm font-medium" />
                                                <label className="absolute left-0 top-4 text-[#7A7A7A] transition-all duration-500 pointer-events-none peer-focus:-top-4 peer-focus:text-[10px] peer-focus:tracking-[4px] peer-focus:uppercase peer-focus:text-[#C6A75E] peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:tracking-[4px] peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:text-[#C6A75E]">Email Address</label>
                                            </div>
                                            <div className="relative group/field">
                                                <input name="phone" required type="tel" placeholder=" " className="w-full bg-transparent border-b border-[#C6A75E]/20 py-4 text-[#F5F5F5] focus:outline-none focus:border-[#C6A75E] transition-all duration-700 peer text-sm font-medium" />
                                                <label className="absolute left-0 top-4 text-[#7A7A7A] transition-all duration-500 pointer-events-none peer-focus:-top-4 peer-focus:text-[10px] peer-focus:tracking-[4px] peer-focus:uppercase peer-focus:text-[#C6A75E] peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:tracking-[4px] peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:text-[#C6A75E]">Phone Number</label>
                                            </div>
                                        </div>

                                        <div className="relative group/field">
                                            <input name="address" type="text" placeholder=" " className="w-full bg-transparent border-b border-[#C6A75E]/20 py-4 text-[#F5F5F5] focus:outline-none focus:border-[#C6A75E] transition-all duration-700 peer text-sm font-medium" />
                                            <label className="absolute left-0 top-4 text-[#7A7A7A] transition-all duration-500 pointer-events-none peer-focus:-top-4 peer-focus:text-[10px] peer-focus:tracking-[4px] peer-focus:uppercase peer-focus:text-[#C6A75E] peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:tracking-[4px] peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:text-[#C6A75E]">Residential Address / Pincode</label>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                            <div className="relative group/field">
                                                <select name="propertyType" required className="w-full bg-transparent border-b border-[#C6A75E]/20 py-4 text-[#F5F5F5] focus:outline-none focus:border-[#C6A75E] transition-all appearance-none text-sm font-medium">
                                                    <option value="" className="bg-[#111113]">Interest Category?</option>
                                                    <option value="Open Plots" className="bg-[#111113]">Open Plots</option>
                                                    <option value="Apartments" className="bg-[#111113]">Apartments</option>
                                                    <option value="Villas" className="bg-[#111113]">Villas</option>
                                                    <option value="Individual Houses" className="bg-[#111113]">Individual Houses</option>
                                                    <option value="Interiors" className="bg-[#111113]">Interiors</option>
                                                    <option value="Investment" className="bg-[#111113]">Investment</option>
                                                </select>
                                                <div className="absolute right-0 bottom-4 pointer-events-none">
                                                    <ChevronDown className="w-4 h-4 text-[#C6A75E]" />
                                                </div>
                                            </div>
                                            <div className="relative group/field">
                                                <input name="projectName" type="text" defaultValue={projectName || ''} placeholder=" " className="w-full bg-transparent border-b border-[#C6A75E]/20 py-4 text-[#F5F5F5] focus:outline-none focus:border-[#C6A75E] transition-all duration-700 peer text-sm font-medium" />
                                                <label className="absolute left-0 top-4 text-[#7A7A7A] transition-all duration-500 pointer-events-none peer-focus:-top-4 peer-focus:text-[10px] peer-focus:tracking-[4px] peer-focus:uppercase peer-focus:text-[#C6A75E] peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:tracking-[4px] peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:text-[#C6A75E]">Project Name</label>
                                            </div>
                                        </div>

                                        <div className="relative pt-4">
                                            <textarea
                                                name="query"
                                                rows={2}
                                                required
                                                placeholder=" "
                                                className="w-full bg-transparent border-b border-[#C6A75E]/20 py-4 text-[#F5F5F5] focus:outline-none focus:border-[#C6A75E] transition-all duration-700 peer resize-none text-sm font-medium"
                                            />
                                            <label className="absolute left-0 top-8 text-[#7A7A7A] transition-all duration-500 pointer-events-none peer-focus:top-0 peer-focus:text-[10px] peer-focus:tracking-[4px] peer-focus:uppercase peer-focus:text-[#C6A75E] peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:tracking-[4px] peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:text-[#C6A75E]">
                                                Describe Your Enquiry
                                            </label>
                                        </div>

                                        <button
                                            disabled={status === 'submitting'}
                                            type="submit"
                                            className="w-full py-6 bg-[#C6A75E] text-black font-black tracking-[8px] text-[10px] uppercase transition-all duration-700 hover:bg-[#E8D8A0] hover:shadow-[0_20px_50px_rgba(198,167,94,0.3)] disabled:opacity-50 rounded-full mt-4 flex items-center justify-center gap-3 group"
                                        >
                                            {status === 'submitting' ? 'Sending Enquiry...' : 'Submit Enquiry'}
                                            {status === 'idle' && <Send className="w-4 h-4 transition-transform group-hover:translate-x-2" />}
                                        </button>

                                        {status === 'error' && (
                                            <p className="text-red-500 text-[10px] text-center uppercase tracking-[2px] font-bold">Failed to send enquiry. Please try again or call us.</p>
                                        )}
                                    </form>
                                )}
                            </AnimatePresence>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>,
        document.body
    );
}
