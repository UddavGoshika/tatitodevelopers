import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ArchitecturalCurves } from './ui/ArchitecturalCurves';

const developers = [


  {
    id: 1,
    name: 'Manoj Kumar Vanam',
    role: 'Founder & CEO of Tatito Projects',
    image: 'https://raw.githubusercontent.com/UddavGoshika/reales/refs/heads/main/WhatsApp%20Image%202026-03-11%20at%2010.05.58%20AM.jpeg',
    description: 'Visionary architect of the Tatito legacy, driving the strategic expansion of luxury real estate portfolios across the region.'
  }
  ,

  {
    id: 2,
    name: 'KASI KALYAN VANAM',
    role: 'CoFounder',
    image: 'https://raw.githubusercontent.com/UddavGoshika/reales/refs/heads/main/SIR123.jpeg',
    description: 'Leading operational excellence and project lifecycle management, ensuring every Tatito development meets the global standards of prestige.'
  }
];

export function Developers() {
  return (
    <section id="developers" className="py-20 px-8 relative overflow-hidden bg-[#0B0B0D]">
      {/* Architectural Accent Curves */}
      <ArchitecturalCurves className="scale-y-[-1] opacity-60" opacity={0.05} />
      {/* 0. OUTER GOLDEN BORDER ENVELOPE */}
      <div className="absolute inset-4 border border-[#C6A75E]/10 rounded-[3rem] pointer-events-none z-[1]" />

      {/* 1. LAYERED LIGHTING DEPTH SECTION */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,rgba(198,167,94,0.1)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto relative z-10">

        {/* Section Heading - Royal Discipline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-[#C6A75E] tracking-[6px] text-xs font-bold uppercase mb-4 block"></span>
          <h2 className="text-4xl md:text-5xl mb-6 text-[#C6A75E]" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>
            Visionary Leadership
          </h2>
          <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#C6A75E] to-transparent mx-auto mt-6" />
        </motion.div>

        {/* 2. DEVELOPER CARDS UPGRADE */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 max-w-5xl mx-auto">
          {developers.map((developer, index) => (
            <motion.div
              key={developer.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="group text-center flex flex-col items-center"
            >
              {/* Circular Profile with Gold Frame & Halo Glow */}
              <div className="relative mb-12">
                {/* Gold Halo Glow (Hover Reactive) */}
                <div className="absolute -inset-4 rounded-3xl bg-[#C6A75E]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 blur-2xl" />

                {/* Main Profile Image */}
                <div className="relative w-48 h-48 md:w-56 md:h-56 rounded-3xl overflow-hidden border border-[#C6A75E]/30 p-2 z-10 group-hover:border-[#C6A75E] transition-all duration-700 hover:shadow-[0_0_50px_rgba(198,167,94,0.3)]">
                  <div className="w-full h-full  rounded-2xl overflow-hidden bg-[#0B0B0D]">
                    <ImageWithFallback
                      src={developer.image}
                      alt={developer.name}
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                    />
                  </div>
                </div>

                {/* Decorative Signature Concept Hover Text */}
                <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 z-20 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-1000">
                  <span className="text-[#C6A75E] text-4xl italic" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}></span>
                </div>
              </div>

              {/* Narratives & Role Pillar Badge */}
              <div className="space-y-6">
                <h3 className="text-3xl text-[#F5F5F5] italic drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500 }}>
                  {developer.name}
                </h3>

                {/* Gold Role Pill Badge */}
                <div className="inline-block px-8 py-2 border border-[#C6A75E]/30 bg-black/40 backdrop-blur-md rounded-full text-[#C6A75E] text-[10px] tracking-[4px] uppercase font-bold group-hover:border-[#C6A75E] transition-all duration-500">
                  {developer.role}
                </div>

                <p className="max-w-xs text-[#7A7A7A] text-sm leading-relaxed font-light group-hover:text-[#B5B5B5] transition-colors duration-500" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                  {developer.description}
                </p>


                <p className="max-w-xs text-[#7A7A7A] text-sm leading-relaxed font-light group-hover:text-[#B5B5B5] transition-colors duration-500" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                </p>


              </div>
            </motion.div>
          ))}
        </div>
        {/* 3. OUR TEAM SECTION - SLIDE OUT EFFECT */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          className="mt-20 border-t border-[#C6A75E]/10 pt-16"
        >
          <div className="text-center mb-16">
            <h3 className="text-3xl text-[#F5F5F5] uppercase tracking-[6px]" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600 }}>Meet Our Expert Team</h3>
            <div className="w-12 h-[1px] bg-[#C6A75E] mx-auto mt-4" />
          </div>

          <div className="relative overflow-hidden">
            <motion.div
              className="flex flex-nowrap w-max gap-8 hide-scrollbar"
              animate={{ x: ["0%", "-50%"] }}
              transition={{
                ease: "linear",
                duration: 40,
                repeat: Infinity,
              }}
            >
              {[
                { name: 'Pavan Kumar Dasari', role: ' Partner of Tatito Developers and Promoters ', img: 'https://raw.githubusercontent.com/BOINISRIHARI/Portfolio-Srihari/refs/heads/main/pavan%20sir.jpeg' },
                { name: 'Bala Krishna', role: 'Frontend Developer ', img: 'https://raw.githubusercontent.com/UddavGoshika/reales/refs/heads/main/default-avatar-profile-icon-transparent-600nw-2534623311.webp' },

                { name: 'Boini SriHari', role: 'Frontend Developer', img: 'https://raw.githubusercontent.com/BOINISRIHARI/Portfolio-Srihari/refs/heads/main/hari.jpeg' },
                { name: 'Prasad Benny', role: 'Frontend Developer', img: 'https://raw.githubusercontent.com/UddavGoshika/reales/refs/heads/main/default-avatar-profile-icon-transparent-600nw-2534623311.webp' },

                { name: 'Swathi', role: 'Frontend Developer', img: 'https://raw.githubusercontent.com/BOINISRIHARI/Portfolio-Srihari/refs/heads/main/swathi.jpeg' },
                { name: 'Mounika Reddy', role: 'Frontend Developer', img: 'https://raw.githubusercontent.com/UddavGoshika/reales/refs/heads/main/default-avatar-profile-icon-transparent-600nw-2534623311.webp' },

                { name: 'Uddav Goshika', role: 'Full Stack Developer', img: 'https://raw.githubusercontent.com/UddavGoshika/reales/refs/heads/main/uddav.jpg' },
                { name: 'Pradeep', role: 'Full Stack Developer', img: 'https://raw.githubusercontent.com/UddavGoshika/reales/refs/heads/main/default-avatar-profile-icon-transparent-600nw-2534623311.webp' },

                { name: 'Chandini', role: 'Full Stack Developer', img: 'https://raw.githubusercontent.com/BOINISRIHARI/Portfolio-Srihari/refs/heads/main/chandini.jpeg' },
                { name: 'Bhanu Teja', role: 'Ui/Ux Developer', img: 'https://raw.githubusercontent.com/UddavGoshika/reales/refs/heads/main/default-avatar-profile-icon-transparent-600nw-2534623311.webp' },
                { name: 'Pavan Pappula', role: 'DataBase Developer', img: 'https://raw.githubusercontent.com/UddavGoshika/reales/refs/heads/main/1746630615552.jpg' },
                // Duplicate for seamless loop

                { name: 'Pradeep', role: 'Full Stack Developer', img: 'https://raw.githubusercontent.com/UddavGoshika/reales/refs/heads/main/default-avatar-profile-icon-transparent-600nw-2534623311.webp' },].map((member, i) => (
                  <div
                    key={i}
                    className="w-[220px] md:w-[240px] group relative overflow-hidden rounded-2xl aspect-[3/4] bg-[#161618] border border-white/5"
                  >
                    <img src={member.img} alt={member.name} className="w-full h-full object-cover transition-all duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-60" />

                    {/* SLIDE OUT INFO */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-black/60 backdrop-blur-md">
                      <h4 className="text-lg text-white font-bold">{member.name}</h4>
                      <p className="text-[#C6A75E] text-[10px] tracking-[2px] uppercase">{member.role}</p>
                    </div>
                  </div>
                ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
