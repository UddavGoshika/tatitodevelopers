import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, Phone, X, Send, User, Mail, MessageSquare } from 'lucide-react';

export function FloatingActions() {
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

    const sideActions = [
        {
            icon: <MessageCircle className="w-5 h-5" />,
            label: 'WhatsApp',
            color: '#25D366',
            link: 'https://wa.me/917093704706'
        },
        {
            icon: <Phone className="w-5 h-5" />,
            label: 'Call',
            color: '#C6A75E',
            link: 'tel:+917093704706'
        },
        {
            icon: <Mail className="w-5 h-5" />,
            label: 'Email',
            color: '#C6A75E',
            link: 'mailto:tatitodevelopersandpromoters@gmail.com'
        },
    ];

    const handleActionClick = (link: string) => {
        if (link.startsWith('mailto:')) {
            window.location.href = link;
        } else {
            window.open(link, '_blank', 'noopener,noreferrer');
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('submitting');
        
        try {
            const formData = new FormData(e.currentTarget as HTMLFormElement);
            const data = Object.fromEntries(formData.entries());
            
            const apiUrl = import.meta.env.VITE_ADMIN_API_URL || 'http://localhost:4000';
            
            const response = await fetch(`${apiUrl}/api/email/send-email`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    formId: 'quick-enquiry',
                    data: {
                        firstName: (data.fullName as string).split(' ')[0],
                        lastName: (data.fullName as string).split(' ').slice(1).join(' ') || '',
                        email: data.email,
                        phone: data.phone,
                        query: data.requirements
                    }
                })
            });

            if (!response.ok) throw new Error('Failed to send');

            setStatus('success');
            setTimeout(() => {
                setIsFormOpen(false);
                setStatus('idle');
            }, 3000);
        } catch (err) {
            console.error(err);
            setStatus('error');
        }
    };

    return (
        <>
            {/* 1. SIDEBAR ICON STACK - Flush Right Edge */}
            <div className="fixed right-0 top-1/2 -translate-y-1/2 z-[200] flex flex-col items-end gap-3 pr-0">
                <AnimatePresence mode="wait">
                    {!isMenuOpen ? (
                        <motion.button
                            key="enquiry-btn"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            onClick={() => setIsMenuOpen(true)}
                            className="group relative w-14 h-40 bg-[#161618]/90 backdrop-blur-2xl border border-[#C6A75E]/40 flex flex-col items-center justify-center hover:bg-[#C6A75E] hover:text-black transition-all duration-700 shadow-2xl text-[#C6A75E] rounded-l-2xl"
                        >
                            <MessageSquare className="w-5 h-5 mb-4" />
                            <span className="text-[10px] tracking-[4px] font-black uppercase [writing-mode:vertical-lr] rotate-180">Enquiry</span>
                            <div className="absolute right-0 top-0 w-[2px] h-full bg-[#C6A75E]/20" />
                        </motion.button>
                    ) : (
                        <motion.div
                            key="menu-wrapper"
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 50 }}
                            className="flex flex-col gap-3 items-end pr-0"
                        >
                            {/* Close Button */}
                            <motion.button
                                onClick={() => setIsMenuOpen(false)}
                                className="w-12 h-12 bg-black/60 border border-[#C6A75E]/30 rounded-full flex items-center justify-center text-[#C6A75E] hover:bg-[#C6A75E] hover:text-black transition-all duration-500 shadow-xl mr-2"
                            >
                                <X className="w-5 h-5" />
                            </motion.button>

                            {/* Revealed Actions */}
                            {sideActions.map((action, index) => (
                                <motion.button
                                    key={index}
                                    onClick={() => handleActionClick(action.link)}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="group relative w-14 h-14 bg-[#161618]/90 backdrop-blur-2xl border border-[#C6A75E]/40 flex items-center justify-center hover:bg-[#C6A75E] hover:text-black transition-all duration-700 shadow-2xl text-[#C6A75E] rounded-l-xl"
                                >
                                    {action.icon}
                                    <span className="absolute right-16 px-4 py-2 bg-[#C6A75E] text-black text-[10px] tracking-[2px] font-black uppercase rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none whitespace-nowrap shadow-2xl">
                                        {action.label}
                                        <div className="absolute right-[-4px] top-1/2 -translate-y-1/2 w-2 h-2 bg-[#C6A75E] rotate-45" />
                                    </span>
                                </motion.button>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* 2. BOTTOM ACTION BUTTONS */}
            <div className="fixed right-4 bottom-4 md:right-12 md:bottom-12 z-[200] flex flex-col md:flex-row items-end md:items-center gap-4 md:gap-6">
                {/* Contact Us Button */}
                {/* <motion.button
                    onClick={() => setIsFormOpen(true)}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="px-6 py-4 md:px-10 md:py-5 bg-black/40 backdrop-blur-2xl border border-[#C6A75E]/60 text-[#C6A75E] text-[9px] md:text-[10px] tracking-[3px] md:tracking-[4px] font-black uppercase rounded-full hover:bg-[#C6A75E] hover:text-black transition-all duration-700 shadow-2xl"
                >
                    Contact Us
                </motion.button> */}

                {/* Get Brochure Button */}
                <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                // className="group relative px-6 py-4 md:px-10 md:py-5 bg-[#C6A75E] text-black rounded-full flex items-center gap-3 md:gap-4 shadow-[0_20px_60px_rgba(198,167,94,0.3)] overflow-hidden transition-all duration-700 hover:scale-105"
                >
                    {/* <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-0 transition-transform duration-700" /> */}
                    {/* <FileText className="w-4 h-4 md:w-5 md:h-5 relative z-10" /> */}
                    {/* <span className="text-[10px] md:text-[11px] tracking-[3px] md:tracking-[4px] font-black uppercase relative z-10">Book Site Visit</span> */}
                </motion.button>
            </div>

            {/* 3. QUICK CONTACT FORM OVERLAY - Centered Fixed Modal */}
            <AnimatePresence>
                {isFormOpen && (
                    <>
                        {/* Backdrop Overlay */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsFormOpen(false)}
                            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[250]"
                        />

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 100 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 100 }}
                            className="fixed inset-x-4 top-1/2 -translate-y-1/2 md:inset-auto md:right-12 md:bottom-32 md:translate-y-0 w-auto md:w-[450px] bg-[#0B0B0D] border border-[#C6A75E]/30 rounded-[2rem] md:rounded-[2.5rem] shadow-[0_40px_100px_rgba(0,0,0,1)] overflow-hidden z-[300]"
                        >
                            {/* Form Header */}
                            <div className="bg-[#161618] px-8 md:px-10 py-6 md:py-8 border-b border-[#C6A75E]/10 flex justify-between items-center">
                                <div>
                                    <h3 className="text-xl text-[#F5F5F5] font-serif" style={{ fontFamily: "'Playfair Display', serif" }}>Quick Enquiry</h3>
                                    <p className="text-[9px] tracking-[2px] text-[#C6A75E] uppercase font-bold mt-1">Direct Priority Service</p>
                                </div>
                                <button
                                    onClick={() => setIsFormOpen(false)}
                                    className="w-10 h-10 rounded-full bg-black/40 border border-[#C6A75E]/20 flex items-center justify-center text-[#7A7A7A] hover:text-[#C6A75E] transition-colors"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                             {/* Form Body */}
                            <div className="p-8 md:p-10">
                                {status === 'success' ? (
                                    <div className="py-12 flex flex-col items-center justify-center text-center space-y-6">
                                        <div className="w-16 h-16 bg-[#C6A75E]/10 rounded-full flex items-center justify-center text-[#C6A75E]">
                                            <Send className="w-8 h-8 animate-bounce" />
                                        </div>
                                        <h4 className="text-xl text-white font-serif">Enquiry Sent!</h4>
                                        <p className="text-[10px] text-[#C6A75E] tracking-[2px] uppercase font-bold">We will contact you shortly.</p>
                                    </div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="space-y-6 md:space-y-8">
                                        <div className="relative">
                                            <User className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 text-[#C6A75E]" />
                                            <input
                                                required
                                                name="fullName"
                                                type="text"
                                                placeholder="Your Full Name"
                                                className="w-full bg-transparent border-b border-[#C6A75E]/20 pl-10 py-3 text-sm text-[#F5F5F5] focus:outline-none focus:border-[#C6A75E] transition-all placeholder:text-[#333]"
                                            />
                                        </div>
                                        <div className="relative">
                                            <Mail className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 text-[#C6A75E]" />
                                            <input
                                                required
                                                name="email"
                                                type="email"
                                                placeholder="Official Email Address"
                                                className="w-full bg-transparent border-b border-[#C6A75E]/20 pl-10 py-3 text-sm text-[#F5F5F5] focus:outline-none focus:border-[#C6A75E] transition-all placeholder:text-[#333]"
                                            />
                                        </div>
                                        <div className="relative">
                                            <Phone className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 text-[#C6A75E]" />
                                            <input
                                                required
                                                name="phone"
                                                type="tel"
                                                placeholder="Contact Number"
                                                className="w-full bg-transparent border-b border-[#C6A75E]/20 pl-10 py-3 text-sm text-[#F5F5F5] focus:outline-none focus:border-[#C6A75E] transition-all placeholder:text-[#333]"
                                            />
                                        </div>
                                        <div className="relative">
                                            <MessageSquare className="absolute left-0 top-4 w-4 h-4 text-[#C6A75E]" />
                                            <textarea
                                                required
                                                name="requirements"
                                                rows={3}
                                                placeholder="Special Requirements..."
                                                className="w-full bg-transparent border-b border-[#C6A75E]/20 pl-10 py-3 text-sm text-[#F5F5F5] focus:outline-none focus:border-[#C6A75E] transition-all placeholder:text-[#333] resize-none"
                                            />
                                        </div>

                                        <button 
                                            disabled={status === 'submitting'}
                                            type="submit"
                                            className="w-full py-5 bg-[#C6A75E] text-black text-[10px] tracking-[5px] font-black uppercase rounded-xl shadow-[0_10px_30px_rgba(198,167,94,0.2)] hover:shadow-[0_15px_40px_rgba(198,167,94,0.4)] transition-all flex items-center justify-center gap-4 group disabled:opacity-50"
                                        >
                                            {status === 'submitting' ? 'SENDING REQUEST...' : 'SEND PRIORITY REQUEST'}
                                            <Send className="w-3 h-3 transition-transform group-hover:translate-x-2 group-hover:-translate-y-1" />
                                        </button>
                                        
                                        {status === 'error' && (
                                            <p className="text-red-500 text-[9px] text-center uppercase tracking-[2px] font-bold">Failed to send. Please try again.</p>
                                        )}
                                    </form>
                                )}
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
