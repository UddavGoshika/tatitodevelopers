import { motion } from 'motion/react';

const teamMembers = [
    { name: "Jonn Sterling", role: "Principal Architect", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400" },
    { name: "Victoria Chen", role: "Design Director", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400" },
    { name: "Marcus Aurelius", role: "Project Lead", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400" },
    { name: "Sarah Jenkins", role: "Quality Assurance", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400" },
    { name: "Elena Rodriguez", role: "Landscape Design", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400" },
    { name: "David Chen", role: "Civil Engineer", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400" },
    // Duplicated for seamless loop
    { name: "Jonathan Sterling", role: "Principal Architect", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400" },
    { name: "Victoria Chen", role: "Design Director", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400" },
    { name: "Marcus Aurelius", role: "Project Lead", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400" },
    { name: "Sarah Jenkins", role: "Quality Assurance", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400" },
    { name: "Elena Rodriguez", role: "Landscape Design", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400" },
    { name: "David Chen", role: "Civil Engineer", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400" }
];

export const ProjectTeam = () => {
    // Separate the principal architect as fixed
    const fixedMember = teamMembers[0];
    // Remaining unique members (Victoria to David)
    const scrollingBase = teamMembers.slice(1, 6);
    // Duplicate for seamless loop
    const scrollingMembers = [...scrollingBase, ...scrollingBase];

    return (
        <section className="py-24 relative overflow-hidden bg-black/60 border-y border-[#C6A75E]/10">
            {/* Centered Heading with Flanking Images */}
            <div className="max-w-[1440px] mx-auto px-8 mb-20 relative z-10">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
                    {/* Left corner image - clearly visible in heading area */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, x: -50 }}
                        whileInView={{ opacity: 1, scale: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="hidden lg:block w-102 h-56 rounded-2xl"
                    >
                        <img
                            src="https://raw.githubusercontent.com/BOINISRIHARI/Portfolio-Srihari/refs/heads/main/WhatsApp%20Image%202026-03-07%20at%201.35.05%20AM.jpeg"
                            className="w-full h-full object-contain p-2"
                            alt="Project Highlight Left"
                        />
                    </motion.div>

                    <div className="text-center flex-1">
                        <h2 className="text-5xl md:text-7xl text-white font-serif italic">
                            Meet <span className="text-[#C6A75E]">Our Team</span>
                        </h2>
                        <div className="h-[1px] w-24 bg-[#C6A75E]/30 mx-auto mt-6" />
                    </div>

                    {/* Right corner image - clearly visible in heading area */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, x: 50 }}
                        whileInView={{ opacity: 1, scale: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="hidden lg:block w-102 h-56 rounded-2xl "
                    >
                        <img
                            src="https://raw.githubusercontent.com/UddavGoshika/reales/refs/heads/main/WhatsApp%20Image%202026-03-07%20at%201.49.54%20AM.jpeg"
                            className="w-full h-full object-contain p-4"
                            alt="Project Highlight Right"
                        />
                    </motion.div>
                </div>
            </div>

            <div className="max-w-[1440px] mx-auto px-8 flex flex-col lg:flex-row gap-12 items-start">
                {/* 1. FIXED PRINCIPAL PROFILE (Leftmost) */}
                <div className="flex-shrink-0 z-20 mx-auto lg:mx-0">
                    <div className="w-[240px] md:w-[280px] group relative aspect-[3/4] overflow-hidden rounded-[2.5rem] border border-[#C6A75E]/40 bg-[#161618] shadow-[0_30px_60px_rgba(0,0,0,0.8)]">
                        <img
                            src={fixedMember.img}
                            alt={fixedMember.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-all duration-[2000ms] brightness-90 group-hover:brightness-100"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90" />
                        <div className="absolute bottom-8 left-8 right-8 text-center">
                            <span className="text-[#C6A75E] text-[10px] tracking-[4px] uppercase font-black mb-2 block">Leader</span>
                            <h4 className="text-white text-2xl font-serif leading-none">{fixedMember.name}</h4>
                            <p className="text-[#7A7A7A] text-[10px] tracking-[2px] uppercase font-bold mt-2">{fixedMember.role}</p>
                        </div>
                    </div>
                </div>

                {/* 2. SCROLLING AUXILIARY PROFILES (Right side) */}
                <div className="flex-1 relative overflow-hidden w-full">
                    {/* Shadow Blocker for smooth fade-in */}
                    <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-black/20 to-transparent z-10 pointer-events-none" />

                    <motion.div
                        className="flex flex-nowrap w-max gap-8 py-4"
                        animate={{ x: ["0%", "-50%"] }}
                        transition={{
                            ease: "linear",
                            duration: 20,
                            repeat: Infinity,
                        }}
                    >
                        {scrollingMembers.map((member, i) => (
                            <div
                                key={i}
                                className="w-[240px] md:w-[280px] flex-shrink-0 group relative aspect-[3/4] overflow-hidden rounded-[2.5rem] border border-white/5 bg-[#161618] transition-all duration-500 hover:border-[#C6A75E]/20"
                            >
                                <img
                                    src={member.img}
                                    alt={member.name}
                                    className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-[1500ms]"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                                <div className="absolute bottom-6 left-6 right-6 text-center">
                                    <h4 className="text-white text-lg font-serif transition-colors duration-500 group-hover:text-[#C6A75E] truncate">{member.name}</h4>
                                    <p className="text-[#7A7A7A] text-[9px] tracking-[2px] uppercase font-bold mt-1 truncate">{member.role}</p>
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
