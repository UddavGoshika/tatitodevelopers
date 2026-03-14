import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, MessageCircle, ChevronDown, Send, CheckCircle2 } from 'lucide-react';
import { ArchitecturalCurves } from './ui/ArchitecturalCurves';

export function Contact() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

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
          formId: 'contact-form',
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
            formId: 'contact-form',
            data: data
          })
        });
      } catch (apiErr) {
        console.warn('Dashboard submission failed', apiErr);
      }

      // Simulation for UI feedback
      setStatus('success');
      setTimeout(() => setStatus('idle'), 5000);
    } catch (err) {
      console.error('Enquiry error:', err);
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-32 px-8 relative overflow-hidden bg-[#0B0B0D]">
      <ArchitecturalCurves className="scale-x-[-1]" opacity={0.07} />

      <div className="absolute top-1/2 left-[-10%] w-[60%] h-[60%] bg-[radial-gradient(circle,rgba(198,167,94,0.1)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <span className="text-[#C6A75E] tracking-[6px] text-xs font-bold uppercase mb-4 block">Reservation & Consultation</span>
          <h2 className="text-4xl md:text-5xl mb-6 text-[#C6A75E]" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>
            Secure Your Legacy
          </h2>
          <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#C6A75E] to-transparent mx-auto mt-6" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-stretch mx-auto max-w-7xl">

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col space-y-12"
          >
            <div className="space-y-8">
              <p className="text-[#B5B5B5] text-xl leading-relaxed font-light tracking-wide lg:max-w-md" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                Our consultants are available 24/7 for high-value portfolio consultation and direct architectural reviews.
              </p>

              <div className="bg-[#161618]/40 border border-[#C6A75E]/10 p-10 lg:p-12 relative overflow-hidden group">
                <div className="absolute -inset-2 bg-gradient-to-br from-[#C6A75E]/5 to-transparent blur-2xl group-hover:from-[#C6A75E]/10 transition-all duration-1000" />

                <div className="relative z-10 space-y-12">
                  <div className="flex gap-8 group/item">
                    <div className="w-14 h-14 border border-[#C6A75E]/30 bg-black/40 flex items-center justify-center text-[#C6A75E] transition-all duration-700 group-hover:bg-[#C6A75E] group-hover:text-black shadow-[0_0_20px_rgba(198,167,94,0.1)] group-hover:shadow-[0_0_40px_rgba(198,167,94,0.4)]">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-sm tracking-[4px] uppercase text-[#F5F5F5] font-bold mb-4">Location</h4>
                      <div className="text-xs text-[#B5B5B5] leading-relaxed tracking-widest uppercase">
                        <a
                          href="https://www.google.com/maps/search/?api=1&query=19-3-2/G11+KANIKA+SIDDAIAH+COLONY+Tirupati+Andhra+Pradesh+517501"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="transition-all hover:text-[#C6A75E] hover:underline"
                        >
                          <span className="text-xs leading-relaxed tracking-widest uppercase">
                            19-3-2/G11, KANIKA SIDDAIAH COLONY, Tirupati, Andhra Pradesh 517501<br />
                          </span>
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-8 group/item">
                    <div className="w-14 h-14 border border-[#C6A75E]/30 bg-black/40 flex items-center justify-center text-[#C6A75E] transition-all duration-700 group-hover:bg-[#C6A75E] group-hover:text-black">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-sm tracking-[4px] uppercase text-[#F5F5F5] font-bold mb-4">Email</h4>
                      <p className="text-xs text-[#B5B5B5] tracking-widest">
                        <a href="mailto:tatitodevelopersandpromoters@gmail.com" className="block transition-all hover:text-[#C6A75E] hover:underline">
                          tatitodevelopersandpromoters@gmail.com
                        </a>
                        <a href="mailto:support@tatitodevelopersandpromoters.com" className="block transition-all hover:text-[#C6A75E] hover:underline">
                          support@tatitodevelopersandpromoters.com
                        </a>
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col md:flex-row gap-8">
                    <div className="flex gap-4 items-center group">
                      <div className="w-14 h-14 border border-[#C6A75E]/30 bg-black/40 flex items-center justify-center text-[#C6A75E] transition-all duration-700 group-hover:bg-[#C6A75E] group-hover:text-black">
                        <Phone className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="text-sm tracking-[4px] uppercase text-[#F5F5F5] font-bold mb-2">Phone</h4>
                        <a href="tel:+917093704706" className="text-xs text-[#B5B5B5] tracking-widest hover:text-[#C6A75E] hover:underline">+91 70937 04706</a>
                      </div>
                    </div>

                    <div className="flex gap-4 items-center group">
                      <div className="w-14 h-14 border border-[#25D366]/40 bg-black/40 flex items-center justify-center text-[#25D366] transition-all duration-700 group-hover:bg-[#25D366] group-hover:text-black">
                        <MessageCircle className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="text-sm tracking-[4px] uppercase text-[#F5F5F5] font-bold mb-2">WhatsApp</h4>
                        <a href="https://wa.me/917093704706" target="_blank" className="text-xs text-[#B5B5B5] tracking-widest hover:text-[#25D366] hover:underline">+91 70937 04706</a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex-grow bg-[#161618] border border-[#C6A75E]/20 rounded-[2.5rem] overflow-hidden transition-all duration-2000 relative group min-h-[300px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3877.527390457721!2d79.43284684999999!3d13.62565175!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a4d4b085e6780cf%3A0x32b866f5776709de!2sTATITO%20PROJECTS!5e0!3m2!1sen!2sin!4v1772742490919!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-full"
          >
            <div className="bg-[#161618] border border-[#C6A75E]/20 p-12 shadow-[0_30px_100px_rgba(0,0,0,0.8)] relative z-10 transition-all duration-1000 hover:shadow-[0_40px_120px_rgba(198,167,94,0.15)] group rounded-[2.5rem] h-full">

              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="h-full flex flex-col items-center justify-center text-center space-y-6 py-20"
                  >
                    <CheckCircle2 className="w-20 h-20 text-[#C6A75E] animate-bounce" />
                    <h3 className="text-3xl text-white font-serif italic">Enquiry Sent Successfully</h3>
                    <p className="text-[#C6A75E] tracking-[3px] text-[11px] uppercase leading-loose font-bold">
                      Thank you! Our specialists have received your message<br /> and will get back to you soon.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                      <div className="relative group/field">
                        <input name="firstName" required type="text" placeholder=" " className="w-full bg-transparent border-b border-[#C6A75E]/20 py-4 text-[#F5F5F5] focus:outline-none focus:border-[#C6A75E] transition-all duration-700 peer text-sm" />
                        <label className="absolute left-0 top-4 text-[#7A7A7A] transition-all duration-500 pointer-events-none peer-focus:-top-4 peer-focus:text-[10px] peer-focus:tracking-[4px] peer-focus:uppercase peer-focus:text-[#C6A75E] peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:tracking-[4px] peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:text-[#C6A75E]">First Name</label>
                      </div>
                      <div className="relative group/field">
                        <input name="lastName" required type="text" placeholder=" " className="w-full bg-transparent border-b border-[#C6A75E]/20 py-4 text-[#F5F5F5] focus:outline-none focus:border-[#C6A75E] transition-all duration-700 peer text-sm" />
                        <label className="absolute left-0 top-4 text-[#7A7A7A] transition-all duration-500 pointer-events-none peer-focus:-top-4 peer-focus:text-[10px] peer-focus:tracking-[4px] peer-focus:uppercase peer-focus:text-[#C6A75E] peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:tracking-[4px] peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:text-[#C6A75E]">Last Name</label>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                      <div className="relative group/field">
                        <input name="email" required type="email" placeholder=" " className="w-full bg-transparent border-b border-[#C6A75E]/20 py-4 text-[#F5F5F5] focus:outline-none focus:border-[#C6A75E] transition-all duration-700 peer text-sm" />
                        <label className="absolute left-0 top-4 text-[#7A7A7A] transition-all duration-500 pointer-events-none peer-focus:-top-4 peer-focus:text-[10px] peer-focus:tracking-[4px] peer-focus:uppercase peer-focus:text-[#C6A75E] peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:tracking-[4px] peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:text-[#C6A75E]">Email Address</label>
                      </div>
                      <div className="relative group/field">
                        <input name="phone" required type="tel" placeholder=" " className="w-full bg-transparent border-b border-[#C6A75E]/20 py-4 text-[#F5F5F5] focus:outline-none focus:border-[#C6A75E] transition-all duration-700 peer text-sm" />
                        <label className="absolute left-0 top-4 text-[#7A7A7A] transition-all duration-500 pointer-events-none peer-focus:-top-4 peer-focus:text-[10px] peer-focus:tracking-[4px] peer-focus:uppercase peer-focus:text-[#C6A75E] peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:tracking-[4px] peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:text-[#C6A75E]">Phone Number</label>
                      </div>
                    </div>

                    <div className="relative group/field">
                      <input name="address" type="text" placeholder=" " className="w-full bg-transparent border-b border-[#C6A75E]/20 py-4 text-[#F5F5F5] focus:outline-none focus:border-[#C6A75E] transition-all duration-700 peer text-sm" />
                      <label className="absolute left-0 top-4 text-[#7A7A7A] transition-all duration-500 pointer-events-none peer-focus:-top-4 peer-focus:text-[10px] peer-focus:tracking-[4px] peer-focus:uppercase peer-focus:text-[#C6A75E] peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:tracking-[4px] peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:text-[#C6A75E]">Residential Address / Pincode</label>
                    </div>

                    <div className="relative group/field">
                      <select name="propertyType" required className="w-full bg-transparent border-b border-[#C6A75E]/20 py-4 text-[#F5F5F5] focus:outline-none focus:border-[#C6A75E] transition-all duration-700 appearance-none text-sm">
                        <option value="" className="bg-[#111113]">What are you looking for?</option>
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
                      <input name="projectName" type="text" placeholder=" " className="w-full bg-transparent border-b border-[#C6A75E]/20 py-4 text-[#F5F5F5] focus:outline-none focus:border-[#C6A75E] transition-all duration-700 peer text-sm" />
                      <label className="absolute left-0 top-4 text-[#7A7A7A] transition-all duration-500 pointer-events-none peer-focus:-top-4 peer-focus:text-[10px] peer-focus:tracking-[4px] peer-focus:uppercase peer-focus:text-[#C6A75E] peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:tracking-[4px] peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:text-[#C6A75E]">Target Project Name</label>
                    </div>

                    <div className="relative pt-4">
                      <textarea
                        name="query"
                        rows={3}
                        required
                        placeholder=" "
                        className="w-full bg-transparent border-b border-[#C6A75E]/20 py-4 text-[#F5F5F5] focus:outline-none focus:border-[#C6A75E] transition-all duration-700 peer resize-none text-sm"
                      />
                      <label className="absolute left-0 top-8 text-[#7A7A7A] transition-all duration-500 pointer-events-none peer-focus:top-0 peer-focus:text-[10px] peer-focus:tracking-[4px] peer-focus:uppercase peer-focus:text-[#C6A75E] peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:tracking-[4px] peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:text-[#C6A75E]">
                        Describe Your Enquiry                  </label>
                    </div>

                    <div className="pt-8">
                      <button
                        disabled={status === 'submitting'}
                        className="w-full relative py-6 bg-[#C6A75E] text-black font-black tracking-[6px] text-[10px] uppercase transition-all duration-700 hover:bg-[#E8D8A0] hover:shadow-[0_0_40px_rgba(198,167,94,0.4)] disabled:opacity-50 transform rounded-full flex items-center justify-center gap-3 group"
                      >
                        {status === 'submitting' ? 'Submitting Enquiry...' : 'Submit Enquiry'}
                        {status === 'idle' && <Send className="w-4 h-4 transition-transform group-hover:translate-x-2" />}
                      </button>

                      {status === 'error' && (
                        <p className="mt-4 text-red-500 text-[10px] text-center uppercase tracking-[2px] font-bold">Failed to send enquiry. Please try again or call us.</p>
                      )}
                    </div>
                  </form>
                )}
              </AnimatePresence>
            </div>

            <div className="absolute top-12 right-[-24px] w-48 h-48 border border-[#C6A75E]/30 z-0 pointer-events-none opacity-20" />
            <div className="absolute bottom-12 left-[-24px] w-32 h-32 border border-[#C6A75E]/30 z-0 pointer-events-none opacity-20" />
          </motion.div>
        </div>
      </div >
    </section >
  );
}
