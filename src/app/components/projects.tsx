import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Link } from 'react-router-dom';
import { Ruler, MapPin, ArrowRight as ArrowIcon, Search, ChevronDown, X, RotateCcw } from 'lucide-react';
import { ArchitecturalCurves } from './ui/ArchitecturalCurves';
import { LOCATION_DATA_RAW } from './statesdis';

const projects = [
  {
    id: 1,
    name: 'Astra Valley Phase 1',
    type: 'Open Plots',
    location: { state: 'Andhra Pradesh', district: 'Visakhapatnam', city: 'Madugula' },
    image: 'https://raw.githubusercontent.com/UddavGoshika/reales/refs/heads/main/phase1.jpeg',
    link: '/project/astra-valley',
    sqft: '152-300 SQ YDS',
    price: 650000,
    priceDisplay: '6500/-'
  },
  {
    id: 2,
    name: 'Astra Valley Phase 2',
    type: 'Open Plots',
    location: { state: 'Andhra Pradesh', district: 'Visakhapatnam', city: 'Madugula' },
    image: 'https://raw.githubusercontent.com/UddavGoshika/reales/refs/heads/main/phase2.jpeg',
    link: '/project/astra-valley',
    sqft: '100 SQ YDS',
    price: 450000,
    priceDisplay: '4500/-'
  },
  {
    id: 3,
    name: 'Goutam Valley',
    type: 'Open Plots',
    location: { state: 'Andhra Pradesh', district: 'Visakhapatnam', city: 'Bheemili' },
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=2013',
    link: '/project/goutam-valley',
    sqft: '  100 | 150-300 SQ YDS',
    price: 25000000,
    priceDisplay: '25000/-'
  },
  {
    id: 4,
    name: 'The Royal Estate',
    type: 'Open Plots',
    location: { state: 'Andhra Pradesh', district: 'Visakhapatnam', city: 'Siripuram' },
    image: 'https://raw.githubusercontent.com/BOINISRIHARI/Portfolio-Srihari/refs/heads/main/swiming%20pool.jpg',
    link: '#',
    sqft: '5,000',
    price: 50000000,
    priceDisplay: '5.0Cr'
  },
  {
    id: 5,
    name: 'Green View Farms',
    type: 'Farm Lands',
    location: { state: 'Andhra Pradesh', district: 'Vizianagaram', city: 'Chipurupalle' },
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2000',
    link: '#',
    sqft: '10,000',
    price: 8000000,
    priceDisplay: '80L'
  },
  {
    id: 6,
    name: 'Gilded Manor',
    type: 'Individual Houses',
    location: { state: 'Telangana', district: 'Hyderabad', city: 'Rushikonda' },
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=2000',
    link: '#',
    sqft: '3,200',
    price: 18000000,
    priceDisplay: '1.8Cr'
  },
  {
    id: 7,
    name: 'Imperial Villas',
    type: 'Villas',
    location: { state: 'Telangana', district: 'Hyderabad', city: 'Gachibowli' },
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2070',
    link: '#',
    sqft: '4,500',
    price: 35000000,
    priceDisplay: '3.5Cr'
  }
];

const categories = ['All', 'Open Plots', 'Astra Valley', 'Apartments', 'Villas', 'Individual Houses', 'Farm Lands', 'Interiors'];

const sortOptions = [
  { label: 'All', value: 'all' },
  { label: 'High to Low', value: 'high-low' },
  { label: 'Low to High', value: 'low-high' }
];

export function Projects() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  // Hierarchical Location State
  const [selectedState, setSelectedState] = useState('All States');
  const [selectedDistrict, setSelectedDistrict] = useState('All Districts');
  const [selectedCity, setSelectedCity] = useState('All Cities');
  const [selectedPincode, setSelectedPincode] = useState('All');

  const [selectedSort, setSelectedSort] = useState(sortOptions[0]);

  // Local Search States for Filters
  const [stateSearch, setStateSearch] = useState('');
  const [districtSearch, setDistrictSearch] = useState('');
  const [citySearch, setCitySearch] = useState('');
  const [pincodeSearch, setPincodeSearch] = useState('');
  const [categorySearch, setCategorySearch] = useState('');
  const [isPincodeLoading, setIsPincodeLoading] = useState(false);

  // Derive Location Options based on selection - using LOCATION_DATA_RAW for all states/districts/cities
  const allStates = Object.keys(LOCATION_DATA_RAW);
  const availableStates = useMemo(() => ['All States', ...allStates], []);

  const availableDistricts = useMemo(() => {
    if (selectedState === 'All States') return ['All Districts'];
    return ['All Districts', ...Object.keys(LOCATION_DATA_RAW[selectedState] || {}).sort()];
  }, [selectedState]);

  const availableCities = useMemo(() => {
    if (selectedState === 'All States' || selectedDistrict === 'All Districts') return ['All Cities'];
    return ['All Cities', ...(LOCATION_DATA_RAW[selectedState]?.[selectedDistrict] || []).sort()];
  }, [selectedState, selectedDistrict]);

  // Pincode Auto-fill Logic
  useEffect(() => {
    const fetchPincodeDetails = async () => {
      if (pincodeSearch.length === 6 && !isNaN(Number(pincodeSearch))) {
        setIsPincodeLoading(true);
        try {
          const response = await fetch(`https://api.postalpincode.in/pincode/${pincodeSearch}`);
          const result = await response.json();
          if (result[0].Status === 'Success' && result[0].PostOffice) {
            const data = result[0].PostOffice[0];
            const stateKey = Object.keys(LOCATION_DATA_RAW).find(
              k => k.toLowerCase() === data.State?.toLowerCase()
            );
            if (stateKey) {
              setSelectedState(stateKey);
              const districts = LOCATION_DATA_RAW[stateKey] || {};
              const districtKey = Object.keys(districts).find(
                k => k.toLowerCase() === data.District?.toLowerCase()
              );
              if (districtKey) {
                setSelectedDistrict(districtKey);
              }
            }
            if (data.Name) setSelectedCity(data.Name);
            setSelectedPincode(pincodeSearch);
          }
        } catch (error) {
          console.error('Error fetching pincode details:', error);
        } finally {
          setIsPincodeLoading(false);
        }
      }
    };
    fetchPincodeDetails();
  }, [pincodeSearch]);

  const filteredAndSortedProjects = useMemo(() => {
    let result = projects.filter(project => {
      const matchesSearch = project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.location.city.toLowerCase().includes(searchQuery.toLowerCase());

      let matchesCategory = false;
      if (activeCategory === 'All') {
        matchesCategory = true;
      } else if (activeCategory === 'Astra Valley') {
        matchesCategory = project.name === 'Astra Valley';
      } else {
        matchesCategory = project.type === activeCategory;
      }

      const matchesState = selectedState === 'All States' || project.location.state === selectedState;
      const matchesDistrict = selectedDistrict === 'All Districts' || project.location.district === selectedDistrict;
      const matchesCity = selectedCity === 'All Cities' || project.location.city === selectedCity;

      return matchesSearch && matchesCategory && matchesState && matchesDistrict && matchesCity;
    });

    if (selectedSort.value === 'high-low') {
      result.sort((a, b) => b.price - a.price);
    } else if (selectedSort.value === 'low-high') {
      result.sort((a, b) => a.price - b.price);
    }

    return result;
  }, [searchQuery, activeCategory, selectedState, selectedDistrict, selectedCity, selectedSort]);

  return (
    <section id="projects" className="py-16 px-8 relative overflow-hidden bg-[#0B0B0D]">
      {/* 0. OUTER GOLDEN BORDER ENVELOPE */}
      <div className="absolute inset-4 border border-[#C6A75E]/10 rounded-[3rem] pointer-events-none z-[1]" />

      {/* Architectural Accent Curves */}
      <ArchitecturalCurves className="rotate-90" opacity={0.06} />

      {/* Underlying Section Title Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15rem] font-bold text-[#C6A75E]/[0.03] select-none pointer-events-none uppercase" style={{ fontFamily: "'Playfair Display', serif" }}>
        Projects
      </div>

      <div className="max-w-[1440px] mx-auto relative z-10 bg-[radial-gradient(circle_at_center,rgba(198,167,94,0.08)_0%,transparent_70%)] rounded-[3rem] p-12">

        {/* Section Heading - Royal Discipline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          {/* <span className="text-[#C6A75E] tracking-[6px] text-xs font-bold uppercase mb-4 block"></span> */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl mb-6 text-[#C6A75E]" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>
            Tatito Developers & Promoters          </h2>
          <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#C6A75E] to-transparent mx-auto" />
        </motion.div>

        {/* 1. LUXURY FILTER SYSTEM - RESTRUCTURED GRID */}
        <div className="mb-20">
          <div className="bg-white/[0.03] backdrop-blur-2xl border border-[#C6A75E]/30 rounded-[2rem] md:rounded-[3rem] p-6 md:p-12 shadow-2xl overflow-visible relative group">
            {/* Subtle inner glow */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(198,167,94,0.05)_0%,transparent_50%)] pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 relative z-10">

              {/* LOCATION GROUP */}
              <div className="lg:col-span-7 flex flex-col gap-5">
                <div className="flex items-center gap-3">
                  <span className="text-[#C6A75E] text-[11px] tracking-[5px] uppercase font-black">Location :</span>
                  <div className="h-[1px] flex-grow bg-gradient-to-r from-[#C6A75E]/40 to-transparent" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                  {/* State Filter */}
                  <div className="relative group/filter">
                    <div className="flex items-center justify-between px-4 py-3 bg-white/[0.05] border border-[#C6A75E]/20 rounded-xl cursor-pointer hover:border-[#C6A75E]/60 transition-all duration-300">
                      <span className="text-[9px] tracking-[2px] uppercase font-bold text-[#F5F5F5] truncate">{selectedState}</span>
                      <ChevronDown className="w-3 h-3 text-[#C6A75E]" />
                    </div>
                    <div className="absolute top-full left-0 mt-2 w-full min-w-[200px] bg-[#111113]/95 border border-[#C6A75E]/30 rounded-xl opacity-0 invisible group-hover/filter:opacity-100 group-hover/filter:visible transition-all duration-500 z-[100] shadow-2xl p-2 max-h-[350px] overflow-hidden flex flex-col backdrop-blur-3xl">
                      <div className="p-2 border-b border-white/5 mb-1 relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-3 h-3 text-[#C6A75E]/40" />
                        <input
                          type="text"
                          placeholder="Search State..."
                          value={stateSearch}
                          onChange={(e) => setStateSearch(e.target.value)}
                          className="w-full bg-white/[0.03] border border-white/5 rounded-lg py-1.5 pl-8 pr-3 text-[8px] tracking-[1px] text-[#F5F5F5] focus:outline-none focus:border-[#C6A75E]/20"
                        />
                      </div>
                      <div className="overflow-y-auto custom-scrollbar flex-grow p-1">
                        {availableStates.filter(s => s.toLowerCase().includes(stateSearch.toLowerCase())).map(state => (
                          <button
                            key={state}
                            onClick={() => {
                              setSelectedState(state);
                              setSelectedDistrict('All Districts');
                              setSelectedCity('All Cities');
                              setStateSearch('');
                            }}
                            className={`w-full text-left px-4 py-2.5 rounded-lg text-[9px] tracking-[2px] uppercase font-bold transition-all ${selectedState === state ? 'bg-[#C6A75E] text-black shadow-lg' : 'text-[#7A7A7A] hover:bg-white/5 hover:text-[#C6A75E]'}`}
                          >
                            {state}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* District Filter */}
                  <div className="relative group/filter">
                    <div className="flex items-center justify-between px-4 py-3 bg-white/[0.05] border border-[#C6A75E]/20 rounded-xl cursor-pointer hover:border-[#C6A75E]/60 transition-all duration-300">
                      <span className="text-[9px] tracking-[2px] uppercase font-bold text-[#F5F5F5] truncate">{selectedDistrict}</span>
                      <ChevronDown className="w-3 h-3 text-[#C6A75E]" />
                    </div>
                    <div className="absolute top-full left-0 mt-2 w-full min-w-[200px] bg-[#111113]/95 border border-[#C6A75E]/30 rounded-xl opacity-0 invisible group-hover/filter:opacity-100 group-hover/filter:visible transition-all duration-500 z-[100] shadow-2xl p-2 max-h-[350px] overflow-hidden flex flex-col backdrop-blur-3xl">
                      <div className="p-2 border-b border-white/5 mb-1 relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-3 h-3 text-[#C6A75E]/40" />
                        <input
                          type="text"
                          placeholder="Search District..."
                          value={districtSearch}
                          onChange={(e) => setDistrictSearch(e.target.value)}
                          className="w-full bg-white/[0.03] border border-white/5 rounded-lg py-1.5 pl-8 pr-3 text-[8px] tracking-[1px] text-[#F5F5F5] focus:outline-none focus:border-[#C6A75E]/20"
                        />
                      </div>
                      <div className="overflow-y-auto custom-scrollbar flex-grow p-1">
                        {availableDistricts.filter(d => d.toLowerCase().includes(districtSearch.toLowerCase())).map(dist => (
                          <button
                            key={dist}
                            onClick={() => {
                              setSelectedDistrict(dist);
                              setSelectedCity('All Cities');
                              setDistrictSearch('');
                            }}
                            className={`w-full text-left px-4 py-2.5 rounded-lg text-[9px] tracking-[2px] uppercase font-bold transition-all ${selectedDistrict === dist ? 'bg-[#C6A75E] text-black shadow-lg' : 'text-[#7A7A7A] hover:bg-white/5 hover:text-[#C6A75E]'}`}
                          >
                            {dist}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* City Filter */}
                  <div className="relative group/filter">
                    <div className="flex items-center justify-between px-4 py-3 bg-white/[0.05] border border-[#C6A75E]/20 rounded-xl cursor-pointer hover:border-[#C6A75E]/60 transition-all duration-300">
                      <span className="text-[9px] tracking-[2px] uppercase font-bold text-[#F5F5F5] truncate">{selectedCity}</span>
                      <ChevronDown className="w-3 h-3 text-[#C6A75E]" />
                    </div>
                    <div className="absolute top-full left-0 mt-2 w-full min-w-[200px] bg-[#111113]/95 border border-[#C6A75E]/30 rounded-xl opacity-0 invisible group-hover/filter:opacity-100 group-hover/filter:visible transition-all duration-500 z-[100] shadow-2xl p-2 max-h-[350px] overflow-hidden flex flex-col backdrop-blur-3xl">
                      <div className="p-2 border-b border-white/5 mb-1 relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-3 h-3 text-[#C6A75E]/40" />
                        <input
                          type="text"
                          placeholder="Search City..."
                          value={citySearch}
                          onChange={(e) => setCitySearch(e.target.value)}
                          className="w-full bg-white/[0.03] border border-white/5 rounded-lg py-1.5 pl-8 pr-3 text-[8px] tracking-[1px] text-[#F5F5F5] focus:outline-none focus:border-[#C6A75E]/20"
                        />
                      </div>
                      <div className="overflow-y-auto custom-scrollbar flex-grow p-1">
                        {availableCities.filter(c => c.toLowerCase().includes(citySearch.toLowerCase())).map(city => (
                          <button
                            key={city}
                            onClick={() => {
                              setSelectedCity(city);
                              setCitySearch('');
                            }}
                            className={`w-full text-left px-4 py-2.5 rounded-lg text-[9px] tracking-[2px] uppercase font-bold transition-all ${selectedCity === city ? 'bg-[#C6A75E] text-black shadow-lg' : 'text-[#7A7A7A] hover:bg-white/5 hover:text-[#C6A75E]'}`}
                          >
                            {city}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Pincode Filter */}
                  <div className="relative group/filter">
                    <div className="flex items-center justify-between px-4 py-3 bg-black/40 border border-[#C6A75E]/20 rounded-xl cursor-pointer hover:border-[#C6A75E]/60 transition-all duration-300">
                      <span className="text-[9px] tracking-[2px] uppercase font-bold text-[#F5F5F5] truncate">{selectedPincode === 'All' ? 'Pincode' : selectedPincode}</span>
                      <ChevronDown className="w-3 h-3 text-[#C6A75E]" />
                    </div>
                    <div className="absolute top-full left-0 mt-2 w-full min-w-[220px] bg-[#111113]/95 border border-[#C6A75E]/30 rounded-xl opacity-0 invisible group-hover/filter:opacity-100 group-hover/filter:visible transition-all duration-500 z-[100] shadow-2xl p-2 max-h-[300px] overflow-hidden flex flex-col backdrop-blur-3xl">
                      <div className="p-2 border-b border-white/5 mb-1 relative">
                        <Search className={`absolute left-4 top-1/2 -translate-y-1/2 w-3 h-3 text-[#C6A75E]/40 ${isPincodeLoading ? 'animate-spin' : ''}`} />
                        <input
                          type="text"
                          placeholder="Search Pin..."
                          value={pincodeSearch}
                          onChange={(e) => setPincodeSearch(e.target.value)}
                          maxLength={6}
                          className="w-full bg-white/[0.03] border border-white/5 rounded-lg py-1.5 pl-8 pr-3 text-[8px] tracking-[1px] text-[#F5F5F5] focus:outline-none focus:border-[#C6A75E]/20"
                        />
                      </div>
                      <div className="overflow-y-auto custom-scrollbar flex-grow p-1">
                        {isPincodeLoading && (
                          <div className="text-center py-4">
                            <span className="text-[8px] text-[#C6A75E] animate-pulse uppercase tracking-[2px]">Locating...</span>
                          </div>
                        )}
                        {['All', '530001', '530017', '530045', '531162', '500081'].filter(p => p.includes(pincodeSearch)).map(pin => (
                          <button
                            key={pin}
                            onClick={() => {
                              setSelectedPincode(pin);
                              setPincodeSearch('');
                            }}
                            className={`w-full text-left px-4 py-2.5 rounded-lg text-[9px] tracking-[2px] uppercase font-bold transition-all ${selectedPincode === pin ? 'bg-[#C6A75E] text-black shadow-lg' : 'text-[#7A7A7A] hover:bg-white/5 hover:text-[#C6A75E]'}`}
                          >
                            {pin}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* PROPERTY & BUDGET GROUP */}
              <div className="lg:col-span-5 grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="flex flex-col gap-5">
                  <div className="flex items-center gap-3">
                    <span className="text-[#C6A75E] text-[11px] tracking-[5px] uppercase font-black">Property Type :</span>
                    <div className="h-[1px] flex-grow bg-gradient-to-r from-[#C6A75E]/40 to-transparent" />
                  </div>

                  <div className="relative group/filter">
                    <div className="flex items-center justify-between px-6 py-3 bg-white/[0.05] border border-[#C6A75E]/20 rounded-xl cursor-pointer hover:border-[#C6A75E]/60 transition-all duration-300">
                      <span className="text-[9px] tracking-[2px] uppercase font-bold text-[#F5F5F5]">{activeCategory}</span>
                      <ChevronDown className="w-3 h-3 text-[#C6A75E]" />
                    </div>
                    <div className="absolute top-full left-0 mt-2 w-full min-w-[220px] bg-[#111113]/95 border border-[#C6A75E]/30 rounded-xl opacity-0 invisible group-hover/filter:opacity-100 group-hover/filter:visible transition-all duration-500 z-[100] shadow-2xl p-2 flex flex-col backdrop-blur-3xl">
                      <div className="p-2 border-b border-white/5 mb-1 relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-3 h-3 text-[#C6A75E]/40" />
                        <input
                          type="text"
                          placeholder="Search Type..."
                          value={categorySearch}
                          onChange={(e) => setCategorySearch(e.target.value)}
                          className="w-full bg-white/[0.03] border border-white/5 rounded-lg py-1.5 pl-8 pr-3 text-[8px] tracking-[1px] text-[#F5F5F5] focus:outline-none focus:border-[#C6A75E]/20"
                        />
                      </div>
                      <div className="overflow-y-auto custom-scrollbar flex-grow p-1">
                        {categories.filter(c => c.toLowerCase().includes(categorySearch.toLowerCase())).map((cat) => (
                          <button
                            key={cat}
                            onClick={() => {
                              setActiveCategory(cat);
                              setCategorySearch('');
                            }}
                            className={`w-full text-left px-5 py-2.5 rounded-lg text-[9px] tracking-[2px] uppercase font-bold transition-all ${activeCategory === cat ? 'bg-[#C6A75E] text-black shadow-lg' : 'text-[#7A7A7A] hover:bg-white/5 hover:text-[#C6A75E]'}`}
                          >
                            {cat}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-5">
                  <div className="flex items-center gap-3">
                    <span className="text-[#C6A75E] text-[11px] tracking-[5px] uppercase font-black">Budget :</span>
                    <div className="h-[1px] flex-grow bg-gradient-to-r from-[#C6A75E]/40 to-transparent" />
                  </div>

                  <div className="relative group/filter">
                    <div className="flex items-center justify-between px-6 py-3 bg-white/[0.05] border border-[#C6A75E]/20 rounded-xl cursor-pointer hover:border-[#C6A75E]/60 transition-all duration-300">
                      <span className="text-[9px] tracking-[2px] uppercase font-bold text-[#F5F5F5]">{selectedSort.label}</span>
                      <ChevronDown className="w-3 h-3 text-[#C6A75E]" />
                    </div>
                    <div className="absolute top-full left-0 mt-2 w-full min-w-[200px] bg-[#111113]/95 border border-[#C6A75E]/30 rounded-xl opacity-0 invisible group-hover/filter:opacity-100 group-hover/filter:visible transition-all duration-500 z-[100] shadow-2xl p-2 flex flex-col backdrop-blur-3xl">
                      {sortOptions.map((option) => (
                        <button
                          key={option.label}
                          onClick={() => setSelectedSort(option)}
                          className={`w-full text-left px-5 py-3 rounded-lg text-[9px] tracking-[2px] uppercase font-bold transition-all ${selectedSort.label === option.label ? 'bg-[#C6A75E] text-black' : 'text-[#7A7A7A] hover:bg-white/5 hover:text-[#C6A75E]'}`}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* SEARCH & ACTION GROUP */}
              <div className="lg:col-span-12 flex flex-col gap-5 mt-4">
                <div className="flex items-center gap-3">
                  <span className="text-[#C6A75E] text-[11px] tracking-[5px] uppercase font-black">Search Estates :</span>
                  <div className="h-[1px] flex-grow bg-gradient-to-r from-[#C6A75E]/40 to-transparent" />
                </div>


                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-grow">
                    <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#C6A75E]/60" />
                    <input
                      type="text"
                      placeholder="Name or landmark..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-white/[0.05] border border-[#C6A75E]/20 rounded-xl py-4 pl-14 pr-10 text-[10px] tracking-[2px] text-[#F5F5F5] focus:outline-none focus:border-[#C6A75E] transition-all duration-300 placeholder:text-[#333] font-bold uppercase"
                    />
                    {searchQuery && (
                      <button onClick={() => setSearchQuery('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#7A7A7A] hover:text-[#C6A75E]">
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  <div className="flex gap-3">
                    <button className="flex-1 flex items-center justify-center px-8 md:px-12 py-4 bg-gradient-to-r from-[#C6A75E] to-[#B8964B] text-black text-[10px] tracking-[4px] font-black rounded-xl hover:scale-[1.02] active:scale-95 transition-all duration-300 shadow-[0_10px_30px_rgba(198,167,94,0.2)] uppercase whitespace-nowrap">
                      Search
                    </button>

                    <button
                      onClick={() => {
                        setSelectedState('Andhra Pradesh');
                        setSelectedDistrict('All Districts');
                        setSelectedCity('All Cities');
                        setSelectedPincode('All');
                        setActiveCategory('All');
                        setSelectedSort(sortOptions[0]);
                        setSearchQuery('');
                      }}
                      className="p-4 border border-[#C6A75E]/20 rounded-xl text-[#7A7A7A] hover:text-[#C6A75E] hover:border-[#C6A75E]/60 transition-all group"
                      title="Reset Filters"
                    >
                      <RotateCcw className="w-5 h-5 group-hover:rotate-[-180deg] transition-transform duration-700" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>


        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="mb-10 pl-4"
        >
          <span className="text-[#C6A75E] text-[11px] tracking-[5px] uppercase font-black px-6 py-2 border-l border-[#C6A75E]/40 bg-white/[0.02]">
            Showing Results : {filteredAndSortedProjects.length}
          </span>
        </motion.div>



        <AnimatePresence mode='popLayout'>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {filteredAndSortedProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <Link
                  to={project.link}
                  className="group relative block bg-[#161618] border border-[#C6A75E]/30 p-4 transition-all duration-700 hover:border-[#C6A75E] hover:shadow-[0_0_40px_rgba(198,167,94,0.25)] hover:-translate-y-2 rounded-[2rem] overflow-hidden"
                >
                  {/* Card Media */}
                  <div className="relative h-[320px] overflow-hidden">
                    <ImageWithFallback
                      src={project.image}
                      alt={project.name}
                      className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-110"
                    />

                    {/* Category Overlay */}
                    <div className="absolute top-6 left-6 z-20">
                      <span className="px-4 py-1.5 bg-black/60 backdrop-blur-md border border-[#C6A75E]/30 text-[#C6A75E] text-[9px] tracking-[3px] uppercase font-bold">
                        {project.type}
                      </span>
                    </div>

                    {/* Gradient Overlay */}
                    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0B0B0D] via-[#0B0B0D]/60 to-transparent z-10" />

                    {/* Price Badge */}
                    {(project.name === 'Astra Valley Phase 1' || project.name === 'Astra Valley Phase 2' || project.name === 'Goutam Valley') ? (
                      <div className="absolute bottom-6 right-6 z-20">
                        <span className="px-5 py-2 bg-[#C6A75E] text-black text-[12px] tracking-[2px] font-black shadow-xl">
                          {project.priceDisplay}
                        </span>
                      </div>
                    ) : (
                      <div className="absolute bottom-6 right-6 z-20">
                        <span className="px-5 py-2 bg-[#C6A75E] text-black text-[11px] tracking-[3px] font-black shadow-xl uppercase italic">
                          Coming Soon
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Content Panel */}
                  <div className="pt-8 pb-4 px-4">
                    <h3 className="text-3xl mb-4 text-[#F5F5F5] group-hover:text-[#C6A75E] transition-colors duration-500 font-medium" style={{ fontFamily: "'Playfair Display', serif" }}>
                      {project.name}
                    </h3>

                    {/* Location Detail */}
                    <div className="flex items-center gap-6 text-[#7A7A7A] mb-8">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-[#C6A75E]" />
                        <span className="text-[10px] tracking-[2px] uppercase font-medium">
                          {project.location.city}, {project.location.district}
                        </span>
                      </div>
                      {(project.name === 'Astra Valley' || project.name === 'Goutam Valley') && (
                        <div className="flex items-center gap-2">
                          <Ruler className="w-3.5 h-3.5 text-[#C6A75E]" />
                          <span className="text-[10px] tracking-[2px] uppercase font-medium">{project.sqft}</span>
                        </div>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-between border-t border-white/5 pt-6">
                      <span className="text-[9px] tracking-[4px] font-bold text-[#F5F5F5] group-hover:text-[#C6A75E] transition-all duration-500">
                        {(project.name === 'Astra Valley Phase 1' || project.name === 'Astra Valley Phase 2' || project.name === 'Goutam Valley') ? 'Click here to Know ABout the Project' : 'COMING SOON'}
                      </span>
                      <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:border-[#C6A75E] transition-all duration-500">
                        <ArrowIcon className="w-4 h-4 text-[#7A7A7A] group-hover:text-[#C6A75E] transition-all duration-500" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </AnimatePresence>

        {/* Empty State */}
        {filteredAndSortedProjects.length === 0 && (
          <div className="py-40 text-center">
            <h3 className="text-2xl text-[#C6A75E] font-serif mb-4">No Matching Estates</h3>
            <p className="text-[#7A7A7A] text-sm uppercase tracking-[4px]">Adjust your filters to refine your search</p>
          </div>
        )}

        {/* Global Action CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-20 text-center"
        >
          <button className="px-16 py-5 border border-[#C6A75E]/30 text-[#C6A75E] font-bold tracking-[6px] text-[10px] transition-all duration-500 hover:bg-[#C6A75E] hover:text-black uppercase">
            EXPLORE ALL PROJECTS
          </button>
        </motion.div>
      </div>
    </section>
  );
}
