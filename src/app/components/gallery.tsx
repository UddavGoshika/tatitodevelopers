import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { MapPin, Ruler, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const projectData = [
  // Open Plots
  {
    id: 1,
    category: "Open Plots",
    title: "Astra Valley",
    location: "Madugula, Visakhapatnam",
    size: "100 | 150-300 SQFT",
    tag: "Luxury Plots",
    image: "https://raw.githubusercontent.com/BOINISRIHARI/Portfolio-Srihari/refs/heads/main/astra%20valley.jpeg",
    description: "An exquisite sanctuary where curated land holdings meet the whispering winds of the valley, crafted for the true connoisseur.",
    tagline: "The Valley's Crown Jewel",
    link: "/project/astra-valley"
  },
  {
    id: 2,
    category: "Open Plots",
    title: "Goutam Valley",
    location: "Bheemili, Visakhapatnam",
    size: "150-300 SQFT",
    tag: "Coastal Plots",
    image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=2013",
    description: "Bespoke coastal living that blends the tranquility of the sea with meticulously planned luxury infrastructure.",
    tagline: "Coastal Elegance Defined",
    link: "/project/goutam-valley"
  },
  {
    id: 3,
    category: "Open Plots",
    title: "The Royal Estate",
    location: "Siripuram, Visakhapatnam",
    size: "1,500 – 3,000 SQFT",
    tag: "Premium Plots",
    image: "https://raw.githubusercontent.com/BOINISRIHARI/Portfolio-Srihari/refs/heads/main/parks%20and%20gardens.jpg",
    description: "A coronation of urban living, situated at the pinnacle of city prestige and architectural grandeur.",
    tagline: "Urban Sovereign Land",
    link: "#"
  },
  // Apartments
  {
    id: 4,
    category: "Apartments",
    title: "Sky Residency",
    location: "MVP Colony, Visakhapatnam",
    size: "1,800 – 2,500 SQFT",
    tag: "Luxury Living",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=2000",
    description: "Elevate your perspective in these meticulously designed multi-level residences overlooking the city skyline.",
    tagline: "The Vertical Sanctuary",
    link: "#"
  },
  {
    id: 5,
    category: "Apartments",
    title: "Zenith Heights",
    location: "Seethammadhara, Vizag",
    size: "2,200 – 3,500 SQFT",
    tag: "Modern Urban",
    image: "https://images.unsplash.com/photo-1567684014761-b618b6983852?q=80&w=2000",
    description: "Crafted for the elite, Zenith Heights represents the pinnacle of contemporary urban architecture and comfort.",
    tagline: "Pinnacle of Comfort",
    link: "#"
  },
  // Villas
  {
    id: 6,
    category: "Villas",
    title: "Imperial Villas",
    location: "Gachibowli, Hyderabad",
    size: "4,500+ SQFT",
    tag: "Triplex Royal Villas",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2070",
    description: "A masterpiece of privacy and prestige, these private estates offer a bespoke living experience beyond comparison.",
    tagline: "Legacy of Royal Living",
    link: "#"
  },
  {
    id: 7,
    category: "Villas",
    title: "Golden Palms",
    location: "Kommadi, Visakhapatnam",
    size: "3,500 – 5,000 SQFT",
    tag: "Bespoke Villas",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070",
    description: "Where tropical serenity meets modern engineering, creating an oasis of peace for the modern family.",
    tagline: "Tropical Haven",
    link: "#"
  },
  // Individual Houses
  {
    id: 8,
    category: "Individual Houses",
    title: "Gilded Manor",
    location: "Rushikonda, Visakhapatnam",
    size: "3,200 SQFT",
    tag: "Luxe Mansions",
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=2000",
    description: "Independent sanctuaries of privacy and comfort, designed with classical proportions and modern flair.",
    tagline: "Sovereign Independence",
    link: "#"
  },
  // Farm Lands
  {
    id: 9,
    category: "Farm Lands",
    title: "Green View Farms",
    location: "Araku Valley",
    size: "20,000+ SQFT",
    tag: "Agrarian Retreat",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2000",
    description: "Return to the earth in these lush retreats, where organic living meets luxury infrastructure.",
    tagline: "Lush Agrarian Legacy",
    link: "#"
  },
  {
    id: 10,
    category: "Interiors",
    title: "Royal Interiors",
    location: "Visakhapatnam",
    size: "Variable SQFT",
    tag: "Interior Curation",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000",
    description: "Exquisite interior masterpieces tailored to reflect your unique legacy and sophisticated taste.",
    tagline: "Aesthetics of Grandeur",
    link: "#"
  }
];

const categories = ["Open Plots", "Apartments", "Villas", "Individual Houses", "Farm Lands", "Interiors"];

function CategorySlider({ category, projects }: { category: string, projects: typeof projectData }) {
  const [index, setIndex] = useState(0);
  const project = projects[index];

  const next = () => setIndex((prev) => (prev + 1) % projects.length);
  const prev = () => setIndex((prev) => (prev === 0 ? projects.length - 1 : prev - 1));

  return (
    <div className="py-24 border-t border-[#C6A75E]/10 flex flex-col gap-12">
      {/* Category Label */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        className="px-4 md:px-12 flex items-center gap-6"
      >
        <h2 className="text-4xl md:text-5xl text-[#C6A75E] font-serif font-medium">{category}</h2>
        <div className="flex-grow h-[1px] bg-[#C6A75E]/20" />
      </motion.div>

      {/* Slider Layout: Image Left | Info Right */}
      <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 px-4 md:px-12 items-center">

        {/* Image Section (Fixed Left) */}
        <div className="w-full lg:w-[60%] relative group">
          <AnimatePresence mode="wait">
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.8 }}
              className="relative aspect-[16/9] lg:aspect-[16/10] overflow-hidden rounded-[2.5rem] border border-[#C6A75E]/20"
            >
              <ImageWithFallback
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-[2000ms]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />

              {/* In-Image Tagline */}
              <div className="absolute bottom-10 left-10 flex items-center gap-4 z-20">
                <div className="w-12 h-[1px] bg-[#C6A75E]" />
                <span className="text-[10px] tracking-[5px] uppercase font-black text-white/80">{project.tagline}</span>
              </div>

              {/* Navigation Arrows on Image */}
              <button onClick={prev} className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/40 backdrop-blur-md border border-[#C6A75E]/20 flex items-center justify-center text-white hover:bg-[#C6A75E] hover:text-black transition-all z-30">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button onClick={next} className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white text-black border border-[#C6A75E]/20 flex items-center justify-center hover:bg-[#C6A75E] transition-all z-30">
                <ChevronRight className="w-5 h-5" />
              </button>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Info Section (Fixed Right) */}
        <div className="w-full lg:w-[40%] space-y-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={project.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.6 }}
              className="space-y-10"
            >
              <div className="space-y-4">
                {/* <span className="text-[#C6A75E] tracking-[6px] text-[10px] font-black uppercase inline-block opacity-80">Featured Residence</span> */}
                <h3 className="text-7xl lg:text-8xl text-white font-serif leading-[0.9]">
                  {project.title.split(' ')[0]} <br />
                  <span className="text-[#C6A75E] italic inline-block mt-2">
                    {project.title.split(' ').slice(1).join(' ')}
                  </span>
                </h3>
              </div>

              <div className="space-y-6 pt-4">
                <div className="flex items-center gap-4 text-[#7A7A7A]">
                  <MapPin className="w-4 h-4 text-[#C6A75E]" />
                  <span className="text-xs tracking-[2px] uppercase font-bold">{project.location}</span>
                </div>
                <div className="flex items-center gap-4 text-[#7A7A7A]">
                  <Ruler className="w-4 h-4 text-[#C6A75E]" />
                  <span className="text-xs tracking-[2px] uppercase font-bold">{project.size}</span>
                </div>
                <div className="inline-block px-5 py-2 border border-[#C6A75E]/40 text-[#C6A75E] text-[10px] tracking-[3px] font-black uppercase">
                  {project.tag}
                </div>
              </div>

              <p className="text-[#8A8A8A] text-xl leading-relaxed font-light italic" style={{ fontFamily: "'Playfair Display', serif" }}>
                "{project.description}"
              </p>

              <div className="pt-4 flex flex-col gap-12">
                {(project.title === 'Astra Valley' || project.title === 'Goutam Valley') ? (
                  <Link to={project.link} className="inline-flex items-center gap-8 group/cta">
                    <div className="w-16 h-16 rounded-full border border-[#C6A75E]/30 flex items-center justify-center group-hover/cta:bg-[#C6A75E] transition-all duration-500 shadow-[0_0_30px_rgba(198,167,94,0.1)]">
                      <ArrowRight className="w-6 h-6 text-[#C6A75E] group-hover/cta:text-black" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs tracking-[5px] uppercase font-black text-white group-hover/cta:text-[#C6A75E] transition-colors">Explore Project</span>
                      <span className="text-[10px] text-[#7A7A7A] tracking-[3px] uppercase font-bold">Full Case Study</span>
                    </div>
                  </Link>
                ) : (
                  <div className="inline-flex items-center gap-8 opacity-60">
                    <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-[#7A7A7A]" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs tracking-[5px] uppercase font-black text-white">COMING SOON</span>
                      <span className="text-[10px] text-[#C6A75E] tracking-[3px] uppercase font-bold italic">Waitlist Open</span>
                    </div>
                  </div>
                )}

                {/* Pagination Dots */}
                <div className="flex items-center gap-3">
                  {projects.map((_, i) => (
                    <div
                      key={i}
                      className={`h-[1px] transition-all duration-700 ${i === index ? 'w-12 bg-[#C6A75E]' : 'w-4 bg-white/10'}`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

export function Gallery() {
  return (
    <section id="gallery" className="relative bg-[#0B0B0D] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(198,167,94,0.02)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-[1720px] mx-auto relative z-10 pt-32">
        <div className="text-center mb-24">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            {/* <span className="text-[#C6A75E] tracking-[10px] text-[10px] font-black uppercase mb-4 block">Visual Discovery</span> */}
            <h1 className="text-6xl md:text-8xl text-white font-serif mb-8">Projects <span className="text-[#C6A75E] italic">Gallery</span></h1>
            <div className="w-32 h-[1px] bg-gradient-to-r from-transparent via-[#C6A75E] to-transparent mx-auto" />
          </motion.div>
        </div>

        {/* Vertical Stack of Category Sliders */}
        {categories.map((category) => {
          const categoryProjects = projectData.filter(p => p.category === category);
          if (categoryProjects.length === 0) return null;
          return <CategorySlider key={category} category={category} projects={categoryProjects} />;
        })}

        {/* Footer Contact */}
        {/* <div className="py-40 text-center border-t border-[#C6A75E]/10">
          <h3 className="text-3xl text-white font-serif mb-10">Experience the <span className="text-[#C6A75E] italic">Tatito Standard</span></h3>
          <button className="px-14 py-5 bg-[#C6A75E] text-black font-black tracking-[6px] text-[10px] uppercase transition-all duration-500 hover:bg-white rounded-full shadow-2xl hover:scale-105">
            Contact Concierge
          </button>
        </div> */}
      </div>
    </section>
  );
}
