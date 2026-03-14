import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Ruler, Globe, ChevronLeft, ChevronRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ArchitecturalCurves } from './ui/ArchitecturalCurves';
// @ts-ignore
import vmrdaLogo from './figma/images/unnamed.png';

const slides = [
  {
    id: 1,
    image: "https://raw.githubusercontent.com/UddavGoshika/reales/refs/heads/main/Untitled%20design%20(1).png",
    titlePart1: 'WELCOME TO',
    titlePart2: 'TATITO DEVELOPERS',
    titlePart3: '& PROMOTERS',
    subtitle: 'Complete property solutions for a life of prestige and peace, crafted for the true connoisseur of luxury living.'
  },
  {
    id: 2,
    image: 'https://raw.githubusercontent.com/UddavGoshika/reales/refs/heads/main/phase1.jpeg',
    titlePart1: 'ASTRA',
    titlePart2: 'Valley',
    titlePart3: 'Phase I',
    subtitle: 'VMRDA Approved Open Plots Near Madugula - Phase I offers limited premium land holdings with spectacular valley vistas.',
    location: 'Madugula, Vizag',
    sqft: '150-320 SQ YDS',
    distance: '+72 KM FROM VISAKHAPATNAM',
    isVmrda: true,
    lpNo: '10/2026/123/A',
    currentPrice: '₹6,500',
    unit: 'Per Sq. Yard Only*'
  },
  {
    id: 22,
    image: 'https://raw.githubusercontent.com/UddavGoshika/reales/refs/heads/main/phase2.jpeg',
    titlePart1: 'ASTRA',
    titlePart2: 'Valley',
    titlePart3: 'Phase II',
    subtitle: 'VMRDA Approved Open Plots Near Madugula - Phase II features exclusive plots designed for high-return lifestyle investments.',
    location: 'Madugula, Vizag',
    sqft: '100 SQ YDS',
    distance: '+72 KM FROM VISAKHAPATNAM',
    isVmrda: true,
    lpNo: '10/2026/123/A',
    currentPrice: '₹4,500',
    unit: 'Per Sq. Yard Only*'
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=2013',
    titlePart1: 'GOUTAM',
    titlePart2: 'Valley',
    subtitle: 'Premium Gated Community Plots in Vizag - Bespoke coastal living that blends the tranquility of the sea with luxury infrastructure.',
    location: 'Bheemili, Vizag',
    sqft: '3,800',
    distance: '35 KM FROM CITY CENTER',
    originalPrice: '₹8,500',
    currentPrice: '₹7,500',
    unit: 'Per Sq. Yard Only*',
    isVmrda: true,
    lpNo: '30/2026/456/G',
    phases: [
      { title: "Standard", details: "150-500 SQ YDS", count: "85 PLOTS", originalPrice: "₹8,500", currentPrice: "₹7,500" }
    ]
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=2000',
    titlePart1: 'SKY',
    titlePart2: 'Residency',
    subtitle: 'Elevate your perspective in these meticulously designed multi-level residences overlooking the city skyline.',
    location: 'Madhurawada, Vizag',
    sqft: '2,200 - 4,500',
    distance: '15 KM FROM CITY CENTER'
  },
  {
    id: 5,
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2070',
    titlePart1: 'IMPERIAL',
    titlePart2: 'Villas',
    subtitle: 'A masterpiece of privacy and prestige, where triplex royal living meets modern architectural excellence.',
    location: 'Kapurulu, Vizag',
    sqft: '4,500 - 8,000',
    distance: '20 KM FROM CITY CENTER'
  },
  {
    id: 6,
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=2000',
    titlePart1: 'GILDED',
    titlePart2: 'Manor',
    subtitle: 'Independent sanctuaries of privacy and comfort, designed with classical proportions and modern flair.',
    location: 'Anakapalli, Vizag',
    sqft: '1,500 - 2,200',
    distance: '40 KM FROM CITY CENTER'
  },
  {
    id: 7,
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2000',
    titlePart1: 'HERITAGE',
    titlePart2: 'Farm Lands',
    subtitle: 'Return to the soul of the earth; lush agrarian retreats that offer a timeless escape into nature\'s purest embrace.',
    location: 'Madugula, Vizag',
    sqft: '605 yds',
    distance: '75 KM FROM VIZAG'
  },
  {
    id: 8,
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000',
    titlePart1: 'ROYAL',
    titlePart2: 'Interiors',
    subtitle: 'Exquisite interior masterpieces tailored to reflect your unique legacy and sophisticated taste.',
    location: 'Vizag',
    sqft: 'Customizable',
    distance: 'Citywide Services'
  }
];

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 10000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen lg:h-screen w-full overflow-hidden bg-[#030304] flex flex-col">
      {/* 1. CINEMATIC BACKGROUND SYSTEM - Dynamic Backdrop Blur */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.0 }}
          className="absolute inset-0 z-0"
        >
          {/* Blurred Background Layer */}
          <div className="absolute inset-0 scale-110 blur-[80px] opacity-40">
            <ImageWithFallback
              src={slides[currentSlide].image}
              alt="Backdrop"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Dark Overlay for Backdrop */}
          <div className="absolute inset-0 bg-black/40" />
        </motion.div>
      </AnimatePresence>

      {/* 2. THE FRAMED BANNER - Offset below Navbar */}
      <div className="absolute inset-x-0 inset-y-0 z-10 pt-[100px] md:pt-[140px] lg:pt-[160px] pb-6">
        <div className="relative w-full h-full overflow-y-auto custom-scrollbar border-b border-[#C6A75E]/20 rounded-b-3xl shadow-[0_40px_100px_rgba(0,0,0,0.8)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={`framed-${currentSlide}`}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
              className="absolute inset-0"
            >
              {/* Image Overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/40 z-10" />
              <div className="absolute inset-0 bg-black/10 z-10" />

              <ImageWithFallback
                src={slides[currentSlide].image}
                alt="Luxury Estate"
                className={`w-full h-full object-cover brightness-[0.85] ${currentSlide === 0 ? 'object-[75%_center] md:object-center' : 'object-[50%_0%] md:object-center'}`}
              />
            </motion.div>
          </AnimatePresence>

          {/* Architectural Curves - Inside the frame */}
          <ArchitecturalCurves className="opacity-30 mix-blend-overlay" opacity={0.1} />

          {/* Golden Corner Details - Inside the frame */}
          <div className="absolute top-6 left-6 md:top-10 md:left-10 w-8 h-8 md:w-12 md:h-12 border-t border-l border-[#C6A75E]/30 z-20 pointer-events-none rounded-tl-xl" />
          <div className="absolute bottom-6 right-6 md:bottom-10 md:right-10 w-8 h-8 md:w-12 md:h-12 border-b border-r border-[#C6A75E]/30 z-20 pointer-events-none rounded-br-xl" />

          {/* Content Inside the Frame */}
          <div className="relative z-30 min-h-full flex flex-col justify-center py-4 md:py-8 px-6 md:px-20 max-w-[1440px] mx-auto w-full">
            {/* Cinematic Headline */}
            <motion.div
              key={`headline-${currentSlide}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.5 }}
              className="mb-4"
            >
              <div className="flex flex-col md:flex-row justify-between items-start w-full gap-6">
                <div className="flex-1">
                  <h1 className={`${currentSlide === 0 ? 'text-[clamp(1.2rem,3vw,3.75rem)] flex-col items-start gap-1 md:gap-3' : 'text-[clamp(1.2rem,4.5vw,3.8rem)] flex-nowrap items-baseline gap-x-2 md:gap-4'} flex whitespace-nowrap`} style={{
                    fontFamily: "'Playfair Display', serif",
                    fontWeight: 500,
                    lineHeight: 1.15,
                  }}>
                    {currentSlide === 0 ? (
                      <>
                        <span className="text-[#F5F5F5] italic opacity-90 tracking-[0.2em] mt-10 font-light">
                          {slides[currentSlide].titlePart1}
                        </span>
                        <span className="text-[#C6A75E] font-bold tracking-[0.05em] drop-shadow-[0_4px_15px_rgba(198,167,94,0.3)]">
                          {slides[currentSlide].titlePart2}
                        </span>
                        <span className="text-[#C6A75E] italic tracking-[0.1em] ml-0 md:ml-20 drop-shadow-[0_4px_15px_rgba(198,167,94,0.3)]">
                          {slides[currentSlide].titlePart3}
                        </span>
                      </>
                    ) : (
                      <>
                        <span className="text-[#F5F5F5] font-bold drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)] uppercase">
                          {slides[currentSlide].titlePart1}
                        </span>
                        <span className="text-[#C6A75E] italic tracking-normal sm:tracking-[0.15em] drop-shadow-[0_4px_15px_rgba(198,167,94,0.3)] uppercase">
                          {slides[currentSlide].titlePart2}
                        </span>
                        {slides[currentSlide].titlePart3 && (
                          <span className="text-[#C6A75E] uppercase tracking-[0.1em] ml-2 sm:tracking-[0.15em] drop-shadow-[0_4px_15px_rgba(198,167,94,0.3)]">
                            {slides[currentSlide].titlePart3}
                          </span>
                        )}
                      </>
                    )}
                  </h1>
                </div>

                {slides[currentSlide].isVmrda && (
                  <div className="flex flex-col items-end gap-3 shrink-0 pt-4 md:pt-0 pr-0 md:pr-4">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="w-20 h-20 md:w-28 md:h-28 rounded-full border border-[#C6A75E]/40 bg-black/60 backdrop-blur-3xl p-3 flex items-center justify-center shadow-[0_0_30px_rgba(198,167,94,0.3)]"
                    >
                      <img src={vmrdaLogo} alt="VMRDA" className="w-full h-full object-contain brightness-110" />
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-black/60 backdrop-blur-xl border border-white/20 p-3 md:p-4 rounded-xl min-w-[120px] md:min-w-[160px]"
                    >
                      <div className="flex flex-col gap-1.5 md:gap-2 text-left">
                        <span className="text-[9px] md:text-[11px] tracking-[2px] md:tracking-[3px] text-white uppercase font-extrabold underline decoration-[#C6A75E] underline-offset-4">
                          LP NO: <span className="text-[#C6A75E] ml-1">{(slides[currentSlide] as any).lpNo || '10/2026/123/A'}</span>
                        </span>
                        <span className="text-[9px] md:text-[11px] tracking-[2px] md:tracking-[3px] text-white uppercase font-extrabold underline decoration-[#C6A75E] underline-offset-4">
                          RERA: <span className="text-[#C6A75E] ml-1">{(slides[currentSlide] as any).rera || '--'}</span>
                        </span>
                      </div>
                    </motion.div>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Background Stats Row for Projects */}
            {slides[currentSlide].location && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                key={`stats-${currentSlide}`}
                className="bg-transparent backdrop-blur-xl border border-white/10 rounded-full flex flex-nowrap items-center justify-start mb-4 shadow-2xl overflow-hidden self-start scale-75 origin-left sm:scale-90 md:scale-100 min-h-[50px] md:min-h-[60px]"
              >
                <div className="px-6 py-3 flex items-center gap-3 border-r border-white/5">
                  <MapPin className="w-3 h-3 text-[#C6A75E]" />
                  <div className="text-left">
                    <span className="text-[7px] tracking-[2px] uppercase text-[#C6A75E] block font-bold opacity-70">Location</span>
                    <span className="text-[10px] tracking-[1px] uppercase text-[#F5F5F5] font-black">{slides[currentSlide].location}</span>
                  </div>
                </div>
                <div className="px-6 py-3 flex items-center gap-3 border-r border-white/5">
                  <Ruler className="w-3 h-3 text-[#C6A75E]" />
                  <div className="text-left">
                    <span className="text-[7px] tracking-[2px] uppercase text-[#C6A75E] block font-bold opacity-70">Plot sizes</span>
                    <span className="text-[10px] tracking-[1px] uppercase text-[#F5F5F5] font-sans font-black">{slides[currentSlide].sqft}</span>
                  </div>
                </div>
                <div className="px-6 py-3 flex items-center gap-3">
                  <Globe className="w-3 h-3 text-[#C6A75E]" />
                  <div className="text-left">
                    <span className="text-[7px] tracking-[2px] uppercase text-[#C6A75E] block font-bold opacity-70">Distance</span>
                    <span className="text-[10px] tracking-[1px] uppercase text-[#F5F5F5] font-black">{slides[currentSlide].distance}</span>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Elegant Subtitle */}
            <motion.p
              key={`sub-${currentSlide}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="max-w-xl text-[#B5B5B5]/90 text-xs md:text-lg mb-6 leading-relaxed tracking-wide font-light border-l-2 border-[#C6A75E]/40 pl-6"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              {slides[currentSlide].subtitle}
            </motion.p>

            {/* Phases Strip for Projects */}
            <div className="w-full max-w-7xl mt-auto">
              {(slides[currentSlide] as any).phases ? (
                <div className="flex flex-wrap gap-8 md:gap-12 pt-6">
                  {(slides[currentSlide] as any).phases.map((phase: any, idx: number) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1 + idx * 0.2 }}
                      className="flex flex-col items-start bg-black/60 backdrop-blur-3xl border border-[#C6A75E]/30 p-6 lg:p-8 rounded-3xl min-w-[280px] sm:min-w-[320px] shadow-[0_0_50px_rgba(198,167,94,0.1)] relative overflow-hidden"
                    >
                      <div className="absolute top-0 left-0 w-2 h-full bg-[#C6A75E]" />
                      <div className="flex items-center gap-4 mb-2">
                        <span className="text-[12px] tracking-[4px] uppercase text-[#C6A75E] font-black border-b border-[#C6A75E]/40 pb-0.5">{phase.title}</span>
                        <span className="text-[10px] text-white/60 font-black uppercase tracking-[2px]">{phase.count}</span>
                      </div>
                      <h4 className="text-white text-2xl lg:text-3xl font-sans font-black tracking-tighter mt-1">{phase.details}</h4>

                      <div className="flex items-baseline gap-4 mb-1 mt-6">
                        <span className="text-[#C6A75E]/40 line-through text-lg font-bold">{phase.originalPrice}</span>
                        <span className="text-[#C6A75E] text-4xl lg:text-5xl font-sans font-black italic tracking-tight">{phase.currentPrice}</span>
                      </div>
                      <span className="text-[9px] tracking-[3px] text-white/50 uppercase font-bold mt-1">per sq. yard*</span>
                    </motion.div>
                  ))}
                </div>
              ) : ((slides[currentSlide] as any).currentPrice ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 }}
                  className="flex flex-col items-start bg-black/60 backdrop-blur-3xl border border-[#C6A75E]/30 p-6 lg:p-8 rounded-3xl min-w-[280px] sm:min-w-[320px] shadow-[0_0_50px_rgba(198,167,94,0.1)] relative overflow-hidden w-fit"
                >
                  <div className="absolute top-0 left-0 w-2 h-full bg-[#C6A75E]" />
                  <div className="flex items-center gap-4 mb-2">
                    <span className="text-[12px] tracking-[4px] uppercase text-[#C6A75E] font-black border-b border-[#C6A75E]/40 pb-0.5">{slides[currentSlide].titlePart3 || slides[currentSlide].titlePart2}</span>
                    <span className="text-[10px] tracking-[2px] uppercase text-[white/60] font-black">{slides[currentSlide].sqft}</span>
                  </div>

                  <div className="flex items-baseline gap-4 mb-1 mt-6">
                    {(slides[currentSlide] as any).originalPrice && (
                      <span className="text-[#C6A75E]/40 line-through text-lg font-bold">{(slides[currentSlide] as any).originalPrice}</span>
                    )}
                    <span className="text-[#C6A75E] text-4xl lg:text-5xl font-sans font-black italic tracking-tight">{(slides[currentSlide] as any).currentPrice}</span>
                  </div>
                  <h4 className="text-[9px] tracking-[3px] text-white/50 uppercase font-bold mt-1">{(slides[currentSlide] as any).unit}</h4>
                </motion.div>
              ) : (
                currentSlide !== 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 }}
                    className="flex flex-col items-start mt-4"
                  >
                    <span className="text-[#C6A75E] text-5xl font-serif italic tracking-[4px] font-bold">COMING SOON</span>
                    <div className="w-16 h-[1px] bg-[#C6A75E] mt-4" />
                  </motion.div>
                )
              ))}
            </div>

            {/* Premium CTA System */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.2 }}
              className="flex flex-col sm:flex-row gap-5 mt-10"
            >
              {/* <button
                onClick={() => scrollToSection('projects')}
                className="group relative px-10 py-4 bg-[#C6A75E] text-black font-bold tracking-[3px] text-[10px] transition-all duration-500 hover:bg-[#E8D8A0] hover:shadow-[0_0_40px_rgba(198,167,94,0.4)] overflow-hidden rounded-lg"
              >
                <span className="relative z-10 flex items-center gap-2 uppercase">
                  Discover Residences <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
                </span>
              </button>

              <button
                onClick={() => scrollToSection('about')}
                className="px-10 py-4 border border-[#C6A75E]/30 text-[#C6A75E] font-bold tracking-[3px] text-[10px] bg-black/40 backdrop-blur-md transition-all duration-500 hover:border-[#C6A75E] hover:bg-[#C6A75E]/10 rounded-lg uppercase"
              >
                The Tatito Legacy
              </button> */}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <div className="absolute inset-0 z-40 pointer-events-none hidden md:flex items-center justify-between px-10">
        <button
          onClick={prevSlide}
          className="pointer-events-auto w-14 h-14 rounded-full border border-[#C6A75E]/30 bg-black/40 backdrop-blur-md flex items-center justify-center text-[#C6A75E] transition-all duration-500 hover:border-[#C6A75E] hover:bg-[#C6A75E]/10 group"
        >
          <ChevronLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
        </button>
        <button
          onClick={nextSlide}
          className="pointer-events-auto w-14 h-14 rounded-full border border-[#C6A75E]/30 bg-black/40 backdrop-blur-md flex items-center justify-center text-[#C6A75E] transition-all duration-500 hover:border-[#C6A75E] hover:bg-[#C6A75E]/10 group"
        >
          <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 cursor-pointer flex flex-col items-center gap-3 z-40"
        onClick={() => scrollToSection('about')}
      >
        <span className="text-[8px] tracking-[5px] text-[#7A7A7A] uppercase">Scroll</span>
        <div className="w-[1px] h-8 bg-gradient-to-b from-[#C6A75E] to-transparent animate-pulse" />
      </motion.div>
    </section>
  );
}
