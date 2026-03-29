import React, { useState, useEffect, useRef } from 'react';
import {
  Menu, X, ArrowRight, ArrowLeft, MapPin,
  Wind, Droplets, Leaf, Shield, Play,
  Home, Calendar, Tag, ChevronRight, ChevronLeft,
  CheckCircle2, Phone, Mail, Globe, Clock, Quote, Users
} from 'lucide-react';

// --- SUBTLE, ELEGANT ANIMATION COMPONENT ---
const AnimatedElement = ({ children, delay = 0, className = "" }) => {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (domRef.current) observer.unobserve(domRef.current);
        }
      },
      { threshold: 0.1 }
    );
    if (domRef.current) observer.observe(domRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={domRef}
      className={`transform transition-all duration-[1200ms] ease-[cubic-bezier(0.25,1,0.5,1)] ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

// --- DATA ---
const propertyTypes = [
  {
    id: "signature-villa",
    title: "Signature Villas",
    description: "Expansive standalone homes offering unparalleled privacy, private pools, and panoramic views of the central lagoons.",
    specs: "4 - 6 Bedrooms | 450 - 620 Sqm",
    price: "Starting from $2.5M",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200",
    features: ["Private Infinity Pool", "Smart Home Integration", "Rooftop Terrace", "Maid & Driver Quarters", "Floor-to-Ceiling Windows", "Custom Italian Kitchens"],
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=1200"
    ],
    agent: { name: "Sarah Sterling", role: "Senior Estate Director", phone: "+1 (800) 555-0199", email: "sarah@monarch.com", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400" }
  },
  {
    id: "twin-house",
    title: "Twin Houses",
    description: "Symmetrically perfect twin villas featuring double-height ceilings, private gardens, and seamless indoor-outdoor living.",
    specs: "3 - 4 Bedrooms | 320 - 400 Sqm",
    price: "Starting from $1.8M",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=1200",
    features: ["Double-Height Ceilings", "Private Landscaped Garden", "2-Car Covered Garage", "Open-Plan Living", "Premium Marble Flooring"],
    gallery: [
      "https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1600566752229-2508216c02fa?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1200"
    ],
    agent: { name: "David Chen", role: "Property Consultant", phone: "+1 (800) 555-0188", email: "david@monarch.com", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400" }
  },
  {
    id: "townhouse",
    title: "Luxury Townhouses",
    description: "Modern, multi-level living spaces designed for young families, featuring smart-home technology and rooftop terraces.",
    specs: "3 Bedrooms | 240 - 280 Sqm",
    price: "Starting from $1.2M",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200",
    features: ["Rooftop Entertainment Area", "Smart Energy Management", "Community Pool Access", "Modern Minimalist Facade"],
    gallery: [
      "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1600585154526-990dcf4e48ea?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1600566753086-00f18efc2291?auto=format&fit=crop&q=80&w=1200"
    ],
    agent: { name: "Elena Rostova", role: "Residential Specialist", phone: "+1 (800) 555-0177", email: "elena@monarch.com", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400" }
  },
  {
    id: "garden-duplex",
    title: "Garden Duplexes",
    description: "Spacious ground-level duplexes featuring private botanical gardens, plunge pools, and expansive entertainment areas.",
    specs: "3 - 4 Bedrooms | 280 - 350 Sqm",
    price: "Starting from $1.4M",
    image: "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&q=80&w=1200",
    features: ["Private Botanical Garden", "Personal Plunge Pool", "Direct Lagoon Access", "Expansive Entertainment Deck"],
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=1200"
    ],
    agent: { name: "David Chen", role: "Property Consultant", phone: "+1 (800) 555-0188", email: "david@monarch.com", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400" }
  },
  {
    id: "penthouse",
    title: "The Penthouse Collection",
    description: "Crowning our mid-rise structures, these penthouses offer 360-degree views, sky gardens, and dedicated private elevator access.",
    specs: "4 Bedrooms | 400 - 550 Sqm",
    price: "Starting from $3.2M",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200",
    features: ["360-Degree Panoramic Views", "Private Elevator Access", "Sky Garden", "Master Suite with Walk-in Closets", "Bespoke Finishing Options"],
    gallery: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=1200"
    ],
    agent: { name: "Sarah Sterling", role: "Senior Estate Director", phone: "+1 (800) 555-0199", email: "sarah@monarch.com", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400" }
  },
  {
    id: "estate-homes",
    title: "The Estate Homes",
    description: "Our most exclusive offering. Multi-acre lots providing a blank canvas for architectural legacy building with total seclusion.",
    specs: "Custom Build | 1000+ Sqm",
    price: "Starting from $10M",
    image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=1200",
    features: ["Multi-Acre Private Lots", "Total Architectural Freedom", "Secluded VIP Entrance", "Helipad Capability", "Unmatched Exclusivity"],
    gallery: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=1200"
    ],
    agent: { name: "Sarah Sterling", role: "Senior Estate Director", phone: "+1 (800) 555-0199", email: "sarah@monarch.com", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400" }
  }
];

// Extended properties ONLY shown on the dedicated Residences Page
const extendedPropertyTypes = [
  ...propertyTypes,
  {
    id: "lakefront-mansions",
    title: "Lakefront Mansions",
    description: "Palatial homes situated directly on the Crystal Lagoons, offering private docks, sweeping water views, and ultimate prestige.",
    specs: "5 - 7 Bedrooms | 750 - 900 Sqm",
    price: "Starting from $5.5M",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=1200",
    features: ["Private Lagoon Dock", "Home Theater Room", "Wine Cellar", "Dual Kitchens", "Panoramic Water Views"],
    gallery: [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=1200"
    ],
    agent: { name: "Sarah Sterling", role: "Senior Estate Director", phone: "+1 (800) 555-0199", email: "sarah@monarch.com", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400" }
  },
  {
    id: "sky-lofts",
    title: "Sky Lofts",
    description: "Ultra-modern, double-height apartments positioned on the upper tiers, capturing immense natural light and sprawling urban vistas.",
    specs: "2 - 3 Bedrooms | 180 - 240 Sqm",
    price: "Starting from $2.1M",
    image: "https://images.unsplash.com/photo-1600607688969-a5bfcd64bd40?auto=format&fit=crop&q=80&w=1200",
    features: ["20ft Ceiling Heights", "Mezzanine Master Suite", "Smart Automated Blinds", "Open Concept Living"],
    gallery: [
      "https://images.unsplash.com/photo-1600607688969-a5bfcd64bd40?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200"
    ],
    agent: { name: "Elena Rostova", role: "Residential Specialist", phone: "+1 (800) 555-0177", email: "elena@monarch.com", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400" }
  },
  {
    id: "courtyard-villas",
    title: "Courtyard Villas",
    description: "Architectural gems wrapped around a central, open-air atrium that fills the entire home with natural breeze and botanical serenity.",
    specs: "4 Bedrooms | 380 - 450 Sqm",
    price: "Starting from $2.8M",
    image: "https://images.unsplash.com/photo-1600585154526-990dcf4e48ea?auto=format&fit=crop&q=80&w=1200",
    features: ["Central Zen Courtyard", "Indoor/Outdoor Kitchen", "Guest Casita", "Shaded Pergola"],
    gallery: [
      "https://images.unsplash.com/photo-1600585154526-990dcf4e48ea?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1600566752229-2508216c02fa?auto=format&fit=crop&q=80&w=1200"
    ],
    agent: { name: "David Chen", role: "Property Consultant", phone: "+1 (800) 555-0188", email: "david@monarch.com", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400" }
  },
  {
    id: "golf-course-estates",
    title: "Golf Course Estates",
    description: "Front-row seats to our 18-hole championship golf course. These massive estates blend resort-style amenities with home comfort.",
    specs: "6+ Bedrooms | 800 - 1200 Sqm",
    price: "Starting from $8.5M",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=1200",
    features: ["Direct Golf Course Access", "Golf Cart Garage", "Resort Pool & Spa", "Clubhouse Membership Included"],
    gallery: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200"
    ],
    agent: { name: "Sarah Sterling", role: "Senior Estate Director", phone: "+1 (800) 555-0199", email: "sarah@monarch.com", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400" }
  },
  {
    id: "royal-compound",
    title: "The Royal Compound",
    description: "A walled, private fortress within the estate. Features a primary mansion, two guest houses, staff quarters, and a private sports complex.",
    specs: "Bespoke Design | 3000+ Sqm",
    price: "Starting from $18M",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200",
    features: ["Multiple Guest Houses", "Private Tennis/Basketball Court", "Armored Security Gates", "Commercial Grade Kitchen", "Showroom Garage"],
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=1200"
    ],
    agent: { name: "Sarah Sterling", role: "Senior Estate Director", phone: "+1 (800) 555-0199", email: "sarah@monarch.com", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400" }
  }
];

const amenitiesData = [
  {
    icon: Droplets,
    title: "Crystal Lagoons",
    desc: "Swimmable pristine waters stretching across the community, offering private cabanas, white-sand shores, and exclusive non-motorized water sports.",
    image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&q=80&w=1600"
  },
  {
    icon: Wind,
    title: "Botanical Trails",
    desc: "Over 15 kilometers of shaded jogging, cycling, and equestrian tracks winding through lush, expertly landscaped gardens and nature reserves.",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=1600"
  },
  {
    icon: Leaf,
    title: "The Organic Farm",
    desc: "A sprawling community farm and greenhouse providing fresh, farm-to-table produce exclusive to residents and our signature restaurants.",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=1600"
  },
  {
    icon: Shield,
    title: "The Signature Club",
    desc: "An architectural masterpiece serving as the community hub. Featuring Michelin-star dining, a holistic wellness spa, and infinity pools.",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=1600"
  }
];

const featuredProjects = [
  {
    id: "p1",
    title: "The Esse",
    location: "New Cairo District",
    unitType: "Apartments",
    paymentPlan: "5% Down / 8 Years",
    price: "$1,200,000",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=2000",
    status: "Under Construction - 60% Complete",
    completion: "Q4 2026"
  },
  {
    id: "p2",
    title: "Lumiere Villas",
    location: "North Coast",
    unitType: "Signature Villas",
    paymentPlan: "10% Down / 6 Years",
    price: "$3,450,000",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=2000",
    status: "Recently Launched",
    completion: "Q2 2027"
  },
  {
    id: "p3",
    title: "Aura Heights",
    location: "Downtown",
    unitType: "Penthouses",
    paymentPlan: "15% Down / 5 Years",
    price: "$2,800,000",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=2000",
    status: "Final Phase Available",
    completion: "Q1 2026"
  }
];

// --- HOME PAGE ONLY COMPONENTS (Untouched Layouts, Enhanced Animations) ---
const InteractiveAmenities = ({ isDark }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
      <AnimatedElement className={`relative w-full h-[450px] md:h-[600px] lg:h-[750px] rounded-[2rem] overflow-hidden shadow-2xl order-2 lg:order-1 transition-colors duration-700 ${isDark ? 'bg-stone-900' : 'bg-stone-200'}`}>
        {amenitiesData.map((amenity, idx) => (
          <div key={idx} className={`absolute inset-0 w-full h-full transition-all duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)] ${activeIndex === idx ? 'opacity-100 z-10 scale-100' : 'opacity-0 z-0 scale-105 pointer-events-none'}`}>
            <img
              src={amenity.image}
              alt={amenity.title}
              onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1600"; }}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
        <div className={`absolute inset-0 z-20 transition-colors duration-700 pointer-events-none ${isDark ? 'bg-stone-950/20' : 'bg-black/5'}`}></div>
        <div className="absolute top-8 left-8 z-30 bg-white/90 backdrop-blur-md px-5 py-2.5 rounded-full shadow-xl">
          <span className="text-stone-900 text-[10px] font-bold uppercase tracking-[0.2em] flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#8B1D3B] animate-pulse"></span>
            Facility 0{activeIndex + 1}
          </span>
        </div>
      </AnimatedElement>

      <AnimatedElement delay={200} className={`flex flex-col gap-0 order-1 lg:order-2 pl-2 md:pl-8 border-l-2 transition-colors duration-700 relative ${isDark ? 'border-stone-800' : 'border-stone-200'}`}>
        <div className="mb-12 lg:mb-16">
          <span className="text-[#8B1D3B] uppercase tracking-[0.2em] text-xs font-bold block mb-4">Elevated Living</span>
          <h2 className={`text-4xl md:text-5xl lg:text-6xl font-serif leading-[1.1] transition-colors duration-700 tracking-tight ${isDark ? 'text-white' : 'text-stone-900'}`}>Curated for the<br />Extraordinary.</h2>
        </div>

        {amenitiesData.map((amenity, idx) => {
          const isActive = activeIndex === idx;
          const Icon = amenity.icon;

          return (
            <div key={idx} onMouseEnter={() => setActiveIndex(idx)} onClick={() => setActiveIndex(idx)} className="group cursor-pointer py-6 md:py-8 border-b transition-colors duration-700 border-stone-200 dark:border-stone-800 relative">
              <div className="absolute -left-[4px] md:-left-[34px] top-0 w-[4px] bg-[#8B1D3B] transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]" style={{ height: isActive ? '100%' : '0%', opacity: isActive ? 1 : 0 }}></div>
              <div className="flex items-center gap-6">
                <div className={`w-14 h-14 rounded-full flex items-center justify-center shrink-0 transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] ${isActive ? 'bg-[#8B1D3B] text-white shadow-[0_0_20px_rgba(139,29,59,0.4)] scale-110' : (isDark ? 'bg-stone-900 text-stone-500 group-hover:bg-stone-800' : 'bg-stone-100 text-stone-400 group-hover:bg-stone-200')}`}>
                  <Icon size={24} strokeWidth={isActive ? 2 : 1.5} />
                </div>
                <h3 className={`text-2xl md:text-3xl lg:text-4xl font-serif transition-colors duration-500 tracking-tight ${isActive ? (isDark ? 'text-white' : 'text-stone-900') : (isDark ? 'text-stone-600' : 'text-stone-400')}`}>{amenity.title}</h3>
              </div>
              <div className={`grid transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] ${isActive ? 'grid-rows-[1fr] opacity-100 mt-6' : 'grid-rows-[0fr] opacity-0 mt-0'}`}>
                <div className="overflow-hidden">
                  <p className={`pl-20 pr-4 font-light text-base md:text-lg leading-relaxed transition-colors duration-700 ${isDark ? 'text-stone-400' : 'text-stone-500'}`}>{amenity.desc}</p>
                </div>
              </div>
            </div>
          );
        })}
      </AnimatedElement>
    </div>
  );
};

const ProjectsCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isHoveringButton, setIsHoveringButton] = useState(false);
  const carouselRef = useRef(null);

  const project = featuredProjects[currentIndex];

  const handleMouseMove = (e) => {
    if (!carouselRef.current) return;
    const rect = carouselRef.current.getBoundingClientRect();
    setCursorPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    if (isDragging) setDragOffset(e.clientX - dragStart);
  };

  const handleTouchMove = (e) => {
    if (isDragging) setDragOffset(e.touches[0].clientX - dragStart);
  };

  const handleDragStart = (clientX) => {
    setIsDragging(true);
    setDragStart(clientX);
  };

  const handleDragEnd = () => {
    if (!isDragging) return;
    setIsDragging(false);
    if (dragOffset < -50) setCurrentIndex((prev) => (prev + 1) % featuredProjects.length);
    else if (dragOffset > 50) setCurrentIndex((prev) => (prev === 0 ? featuredProjects.length - 1 : prev - 1));
    setDragOffset(0);
  };

  return (
    <AnimatedElement delay={200} className="relative w-full h-[65vh] lg:h-[75vh] min-h-[500px] select-none">
      <div
        ref={carouselRef}
        className="relative w-full h-full rounded-[2rem] overflow-hidden shadow-2xl lg:cursor-none"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => { setIsHovering(false); handleDragEnd(); }}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
        onMouseDown={(e) => handleDragStart(e.clientX)}
        onMouseUp={handleDragEnd}
        onTouchStart={(e) => handleDragStart(e.touches[0].clientX)}
        onTouchEnd={handleDragEnd}
      >
        {isHovering && (
          <div className="hidden lg:flex absolute z-[60] pointer-events-none w-[90px] h-[90px] bg-white/90 backdrop-blur-md rounded-full shadow-xl items-center justify-center text-stone-900 transition-all duration-200 ease-out" style={{ transform: `translate(${cursorPos.x - 45}px, ${cursorPos.y - 45}px) scale(${isHoveringButton ? 0 : (isDragging ? 0.8 : 1)})`, opacity: isHoveringButton ? 0 : 1, left: 0, top: 0 }}>
            <ArrowLeft size={16} className="absolute left-3 opacity-60" /><span className="text-[10px] font-bold uppercase tracking-widest text-[#8B1D3B]">Drag</span><ArrowRight size={16} className="absolute right-3 opacity-60" />
          </div>
        )}
        <div className="flex w-full h-full will-change-transform" style={{ transform: `translateX(calc(-${currentIndex * 100}% + ${dragOffset}px))`, transition: isDragging ? 'none' : 'transform 0.6s cubic-bezier(0.25, 1, 0.5, 1)' }}>
          {featuredProjects.map(p => <img key={p.id} src={p.image} alt={p.title} draggable={false} className="min-w-full h-full object-cover pointer-events-none" />)}
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-stone-900/70 via-stone-900/10 to-stone-900/60 lg:to-transparent pointer-events-none"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-transparent to-transparent pointer-events-none"></div>
        <div className={`absolute bottom-10 lg:bottom-10 left-4 right-4 lg:right-auto lg:left-10 bg-white/95 backdrop-blur-md rounded-2xl lg:rounded-full p-4 lg:py-5 lg:px-8 shadow-2xl flex flex-row items-center justify-between lg:justify-start divide-x divide-stone-200 pointer-events-auto cursor-auto transition-opacity duration-300 ${isDragging ? 'opacity-40' : 'opacity-100'}`} onMouseEnter={() => setIsHoveringButton(true)} onMouseLeave={() => setIsHoveringButton(false)}>
          <div className="w-1/3 lg:w-auto px-1 md:px-4 lg:px-8 flex flex-col items-center text-center"><Home className="text-[#8B1D3B] mb-1 lg:mb-2 w-5 h-5 lg:w-6 lg:h-6" /><span className="text-[9px] md:text-[10px] lg:text-xs uppercase tracking-widest text-stone-500 mb-1">Unit Type</span><span className="text-[11px] md:text-sm lg:text-base font-bold text-stone-900 whitespace-nowrap">{project.unitType}</span></div>
          <div className="w-1/3 lg:w-auto px-1 md:px-4 lg:px-8 flex flex-col items-center text-center"><Calendar className="text-[#8B1D3B] mb-1 lg:mb-2 w-5 h-5 lg:w-6 lg:h-6" /><span className="text-[9px] md:text-[10px] lg:text-xs uppercase tracking-widest text-stone-500 mb-1">Payment Plan</span><span className="text-[11px] md:text-sm lg:text-base font-bold text-stone-900 whitespace-nowrap">{project.paymentPlan}</span></div>
          <div className="w-1/3 lg:w-auto px-1 md:px-4 lg:px-8 flex flex-col items-center text-center"><Tag className="text-[#8B1D3B] mb-1 lg:mb-2 w-5 h-5 lg:w-6 lg:h-6" /><span className="text-[9px] md:text-[10px] lg:text-xs uppercase tracking-widest text-stone-500 mb-1">Starting From</span><span className="text-[11px] md:text-sm lg:text-base font-bold text-[#8B1D3B] whitespace-nowrap">{project.price}</span></div>
        </div>
        <div className={`absolute top-6 left-6 lg:top-auto lg:left-auto lg:bottom-12 lg:right-12 text-left lg:text-right text-white pointer-events-auto cursor-auto transition-opacity duration-300 ${isDragging ? 'opacity-40' : 'opacity-100'}`}>
          <div className="flex items-center justify-start lg:justify-end gap-2 text-xs md:text-sm font-medium mb-2 opacity-90"><MapPin size={16} /><span>{project.location}</span></div>
          <h3 className="text-4xl md:text-5xl lg:text-6xl font-serif mb-6 drop-shadow-md">{project.title}</h3>
          <div className="hidden lg:flex justify-end gap-4">
            <button onMouseEnter={() => setIsHoveringButton(true)} onMouseLeave={() => setIsHoveringButton(false)} className="bg-stone-900/30 hover:bg-stone-900/60 backdrop-blur border border-white/30 px-6 py-3 rounded-full flex items-center gap-2 transition-colors cursor-pointer"><ChevronRight size={18} /> Discover More</button>
            <button onMouseEnter={() => setIsHoveringButton(true)} onMouseLeave={() => setIsHoveringButton(false)} className="bg-[#8B1D3B] hover:bg-[#6A1624] text-white px-8 py-3 rounded-full font-bold uppercase tracking-widest text-xs transition-colors shadow-lg shadow-[#8B1D3B]/30 cursor-pointer">I'm Interested</button>
          </div>
        </div>
        <div className="absolute bottom-4 lg:bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20 pointer-events-auto" onMouseEnter={() => setIsHoveringButton(true)} onMouseLeave={() => setIsHoveringButton(false)}>
          {featuredProjects.map((_, idx) => <button key={idx} onClick={(e) => { e.stopPropagation(); setCurrentIndex(idx); }} className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer shadow-sm ${currentIndex === idx ? 'w-8 bg-white' : 'w-2 bg-white/50 hover:bg-white/80'}`} />)}
        </div>
      </div>
    </AnimatedElement>
  );
};

const ResidenceCard = ({ type, index, isDark, onSelectProperty }) => {
  const containerRef = useRef(null);
  const [parallaxY, setParallaxY] = useState(0);
  const [inViewProgress, setInViewProgress] = useState(0);

  useEffect(() => {
    let animationFrameId;
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      if (rect.top < windowHeight && rect.bottom > 0) {
        const totalDist = windowHeight + rect.height;
        const currentDist = windowHeight - rect.top;
        const progress = currentDist / totalDist;
        animationFrameId = requestAnimationFrame(() => {
          setParallaxY((progress - 0.5) * 100); // Increased parallax
          setInViewProgress(progress);
        });
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => { window.removeEventListener('scroll', handleScroll); cancelAnimationFrame(animationFrameId); };
  }, []);

  return (
    <div ref={containerRef} className={`flex flex-col ${index % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-16 lg:gap-20 xl:gap-32 items-center relative z-10`}>
      <div className="w-full lg:w-3/5">
        <div className="overflow-hidden relative group aspect-[16/10] rounded-[2rem] lg:rounded-[3rem] shadow-2xl">
          <img
            src={type.image} alt={type.title}
            className="w-full h-full object-cover will-change-transform transition-transform duration-[1200ms] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-110"
            style={{ transform: `scale(${1.15 + (inViewProgress * 0.05)}) translateY(${parallaxY}px)` }}
          />
          <div className={`absolute inset-0 transition-colors duration-700 ${isDark ? 'bg-stone-950/40' : 'bg-stone-900/10'} group-hover:bg-transparent`}></div>
        </div>
      </div>

      <AnimatedElement className="w-full lg:w-2/5 flex flex-col justify-center relative">
        <span className={`absolute -top-12 lg:-top-24 -left-4 lg:-left-12 text-[8rem] lg:text-[14rem] font-serif leading-none select-none transition-colors duration-700 z-0 pointer-events-none ${isDark ? 'text-stone-900/60' : 'text-stone-100'}`}>
          0{index + 1}
        </span>
        <div className="relative z-10 pl-2 lg:pl-0">
          <h3 className={`text-4xl md:text-5xl lg:text-6xl font-serif mb-6 transition-colors duration-700 tracking-tight ${isDark ? 'text-white' : 'text-stone-900'}`}>{type.title}</h3>
          <p className={`mb-10 font-light text-lg leading-relaxed transition-colors duration-700 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>{type.description}</p>
          <div className="flex flex-col gap-6 mb-12">
            <div className={`flex justify-between items-end border-b pb-4 transition-colors duration-700 ${isDark ? 'border-stone-800' : 'border-stone-200'}`}>
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-stone-500">Specifications</span>
              <span className={`text-sm md:text-base font-medium transition-colors duration-700 text-right ${isDark ? 'text-stone-300' : 'text-stone-900'}`}>{type.specs}</span>
            </div>
            <div className={`flex justify-between items-end border-b pb-4 transition-colors duration-700 ${isDark ? 'border-stone-800' : 'border-stone-200'}`}>
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-stone-500">Guide Price</span>
              <span className="text-xl md:text-2xl font-serif text-[#8B1D3B] text-right">{type.price}</span>
            </div>
          </div>

          <button
            onClick={() => onSelectProperty(type)}
            className="group flex items-center gap-6 cursor-pointer w-fit"
          >
            <div className="w-16 h-16 rounded-full bg-[#8B1D3B] text-white flex items-center justify-center transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-110 group-hover:bg-[#6A1624] shadow-[0_0_20px_rgba(139,29,59,0.3)] shrink-0">
              <ArrowRight size={20} strokeWidth={1.5} className="transform group-hover:translate-x-2 transition-transform duration-500 ease-out" />
            </div>
            <div className="flex flex-col items-start">
              <span className={`uppercase tracking-[0.2em] text-[10px] font-bold transition-colors ${isDark ? 'text-stone-500' : 'text-stone-400'}`}>Discover</span>
              <span className={`uppercase tracking-[0.2em] text-xs font-bold transition-colors ${isDark ? 'text-white group-hover:text-[#8B1D3B]' : 'text-stone-900 group-hover:text-[#8B1D3B]'}`}>{type.title}</span>
            </div>
          </button>
        </div>
      </AnimatedElement>
    </div>
  );
};


// --- PROJECT DETAILS VIEW (Shown when a property is clicked) ---
const PropertyDetailsView = ({ property, onBack }) => {
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 animate-in fade-in duration-700 ease-out font-sans selection:bg-[#8B1D3B] selection:text-white">

      <header className="fixed top-0 w-full z-50 bg-gradient-to-b from-stone-950/90 to-transparent py-6">
        <div className="container mx-auto px-6 max-w-[90rem] flex justify-between items-center">
          <button onClick={onBack} className="flex items-center gap-4 text-white/70 hover:text-white transition-colors group cursor-pointer">
            <div className="w-12 h-12 rounded-full backdrop-blur-md bg-white/10 border border-white/20 flex items-center justify-center group-hover:bg-[#8B1D3B] group-hover:border-[#8B1D3B] transition-colors shadow-lg">
              <ArrowLeft size={18} className="transform group-hover:-translate-x-1 transition-transform" />
            </div>
            <span className="text-[10px] uppercase tracking-[0.2em] font-bold hidden sm:block">Back to Estates</span>
          </button>
          <div className="flex items-center space-x-3">
            <span className="text-xl font-serif tracking-[0.2em] uppercase text-white drop-shadow-md">The Monarch</span>
          </div>
        </div>
      </header>

      <div className="fixed top-0 left-0 w-full h-screen z-0">
        <img src={property.image} alt={property.title} className="w-full h-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-stone-950/40"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center w-full px-6">
          <AnimatedElement>
            <span className="text-[#8B1D3B] text-[10px] md:text-xs font-bold uppercase tracking-[0.4em] mb-6 block drop-shadow-lg">The Signature Collection</span>
            <h1 className="text-6xl md:text-8xl lg:text-[8rem] font-serif leading-none tracking-tight text-white drop-shadow-2xl">{property.title}</h1>
          </AnimatedElement>
        </div>
      </div>

      <div className="relative z-10 mt-[85vh] bg-stone-950 rounded-t-[3rem] shadow-[0_-20px_50px_rgba(0,0,0,0.5)] pt-16 md:pt-24 pb-24">

        <div className="container mx-auto px-6 max-w-6xl mb-24">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 border-y border-stone-800 py-10">
            <div className="flex-1 text-center md:text-left">
              <p className="text-[10px] uppercase tracking-widest text-stone-500 font-bold mb-2">Guide Price</p>
              <p className="text-3xl md:text-4xl font-serif text-[#8B1D3B]">{property.price}</p>
            </div>
            <div className="hidden md:block w-[1px] h-12 bg-stone-800"></div>
            <div className="flex-1 text-center">
              <p className="text-[10px] uppercase tracking-widest text-stone-500 font-bold mb-2">Layout Details</p>
              <p className="text-xl text-stone-200 font-medium">{property.specs.split(' | ')[0]}</p>
            </div>
            <div className="hidden md:block w-[1px] h-12 bg-stone-800"></div>
            <div className="flex-1 text-center md:text-right">
              <p className="text-[10px] uppercase tracking-widest text-stone-500 font-bold mb-2">Total Area</p>
              <p className="text-xl text-stone-200 font-medium">{property.specs.split(' | ')[1]}</p>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-6 max-w-6xl mb-32">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
            <div>
              <h2 className="text-3xl md:text-5xl font-serif mb-8 text-white leading-tight tracking-tight">Architectural <br /><span className="italic text-stone-400 font-light">Brilliance.</span></h2>
              <p className="text-stone-400 font-light text-lg md:text-xl leading-relaxed mb-6">{property.description}</p>
              <p className="text-stone-500 font-light text-base md:text-lg leading-relaxed">
                Designed for the most discerning buyers, every inch of this property has been meticulously crafted. From the grand entryways that welcome the morning light to the expansive entertainment decks designed for sunset gatherings, no detail has been overlooked.
              </p>
            </div>
            <div className="bg-stone-900/50 rounded-[2rem] p-8 md:p-12 border border-stone-800/50">
              <h3 className="text-xs uppercase tracking-[0.2em] font-bold text-stone-400 mb-8 border-b border-stone-800 pb-4">Premium Finishes & Features</h3>
              <ul className="space-y-6">
                {property.features?.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-4">
                    <div className="w-6 h-6 rounded-full bg-stone-800 flex items-center justify-center shrink-0 mt-0.5"><CheckCircle2 size={12} className="text-[#8B1D3B]" /></div>
                    <span className="text-stone-300 text-sm md:text-base font-medium">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-6 max-w-[90rem] mb-32">
          <div className="mb-12 border-b border-stone-800 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="text-[#8B1D3B] text-[10px] uppercase tracking-[0.2em] font-bold block mb-3">Visual Exploration</span>
              <h2 className="text-3xl md:text-5xl font-serif text-white tracking-tight">The Collection</h2>
            </div>
            <div className="text-stone-500 font-light text-sm uppercase tracking-widest max-w-xs text-left md:text-right">
              <span className="hidden md:inline">Interactive gallery. Hover to expand perspectives.</span>
              <span className="md:hidden">Tap to expand perspectives.</span>
            </div>
          </div>

          <div className="flex flex-col md:flex-row w-full h-[60vh] md:h-[75vh] gap-3 md:gap-5">
            {property.gallery.map((img, idx) => {
              const isActive = activeImage === idx;
              return (
                <div
                  key={idx}
                  onMouseEnter={() => setActiveImage(idx)}
                  onClick={() => setActiveImage(idx)}
                  className={`relative rounded-[2rem] overflow-hidden transition-all duration-[800ms] ease-[cubic-bezier(0.25,1,0.5,1)] cursor-pointer border border-stone-800/50 ${isActive ? 'flex-[4] md:flex-[5] shadow-[0_0_40px_rgba(0,0,0,0.6)]' : 'flex-1 md:flex-1 shadow-md'}`}
                >
                  <img src={img} alt={`Gallery view ${idx + 1}`} className={`absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] ease-out ${isActive ? 'scale-100' : 'scale-110'}`} />
                  <div className={`absolute inset-0 bg-stone-950/60 transition-opacity duration-700 ${isActive ? 'opacity-0' : 'opacity-100'}`}></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-transparent to-transparent opacity-80 pointer-events-none"></div>
                  <div className={`absolute bottom-6 md:bottom-10 left-6 md:left-10 right-6 md:right-10 flex justify-between items-end transition-all duration-700 delay-100 pointer-events-none ${isActive ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                    <div>
                      <div className="w-10 h-[1px] bg-[#8B1D3B] mb-3"></div>
                      <h3 className="text-white text-2xl md:text-4xl font-serif drop-shadow-lg">Perspective 0{idx + 1}</h3>
                    </div>
                    <div className="hidden md:flex w-14 h-14 rounded-full backdrop-blur-md bg-white/10 border border-white/20 items-center justify-center text-white shadow-xl"><ChevronRight size={20} /></div>
                  </div>
                  <div className={`hidden md:flex absolute inset-0 items-center justify-center transition-opacity duration-700 delay-200 pointer-events-none ${isActive ? 'opacity-0' : 'opacity-100'}`}>
                    <span className="text-white/60 text-xs font-bold uppercase tracking-[0.4em] -rotate-90 whitespace-nowrap">View 0{idx + 1}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="container mx-auto px-6 max-w-6xl">
          <div className="bg-stone-900 rounded-[3rem] overflow-hidden border border-stone-800 shadow-2xl">
            <div className="grid lg:grid-cols-2">
              <div className="p-10 md:p-16 flex flex-col justify-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-10"><img src={property.agent.image} className="w-full h-full object-cover blur-md pointer-events-none" alt="" /></div>
                <div className="relative z-10">
                  <span className="text-[#8B1D3B] text-[10px] uppercase tracking-[0.2em] font-bold block mb-4">Your Dedicated Concierge</span>
                  <h2 className="text-3xl md:text-4xl font-serif text-white mb-10 tracking-tight">Book a Private Viewing.</h2>
                  <div className="flex items-center gap-6 mb-10 bg-stone-950/50 p-6 rounded-2xl border border-stone-800/50 backdrop-blur-sm">
                    <img src={property.agent.image} alt={property.agent.name} className="w-20 h-20 rounded-full object-cover border-2 border-stone-700" />
                    <div><p className="text-white font-serif text-2xl">{property.agent.name}</p><p className="text-stone-400 text-[10px] uppercase tracking-widest font-bold mt-1">{property.agent.role}</p></div>
                  </div>
                  <div className="space-y-4">
                    <a href={`tel:${property.agent.phone}`} className="flex items-center gap-5 text-stone-300 hover:text-white transition-colors text-sm group"><div className="w-10 h-10 rounded-full bg-stone-950 flex items-center justify-center border border-stone-800 group-hover:bg-[#8B1D3B] group-hover:border-[#8B1D3B] transition-colors"><Phone size={14} /></div><span className="font-light tracking-wide">{property.agent.phone}</span></a>
                    <a href={`mailto:${property.agent.email}`} className="flex items-center gap-5 text-stone-300 hover:text-white transition-colors text-sm group"><div className="w-10 h-10 rounded-full bg-stone-950 flex items-center justify-center border border-stone-800 group-hover:bg-[#8B1D3B] group-hover:border-[#8B1D3B] transition-colors"><Mail size={14} /></div><span className="font-light tracking-wide">{property.agent.email}</span></a>
                  </div>
                </div>
              </div>
              <div className="bg-stone-950 p-10 md:p-16 border-l border-stone-800 flex flex-col justify-center">
                <h3 className="text-xl font-serif text-white mb-8 tracking-tight">Inquire about {property.title}</h3>
                <form className="space-y-6">
                  <div><input type="text" placeholder="Full Name" className="w-full bg-transparent border-b border-stone-800 py-4 text-white placeholder-stone-600 focus:outline-none focus:border-[#8B1D3B] transition-colors font-light cursor-text" /></div>
                  <div><input type="email" placeholder="Email Address" className="w-full bg-transparent border-b border-stone-800 py-4 text-white placeholder-stone-600 focus:outline-none focus:border-[#8B1D3B] transition-colors font-light cursor-text" /></div>
                  <div><input type="tel" placeholder="Phone Number" className="w-full bg-transparent border-b border-stone-800 py-4 text-white placeholder-stone-600 focus:outline-none focus:border-[#8B1D3B] transition-colors font-light cursor-text" /></div>
                  <div><textarea placeholder="How can we help you?" rows="3" className="w-full bg-transparent border-b border-stone-800 py-4 text-white placeholder-stone-600 focus:outline-none focus:border-[#8B1D3B] transition-colors font-light resize-none cursor-text"></textarea></div>
                  <button type="button" className="w-full bg-[#8B1D3B] hover:bg-[#6A1624] text-white py-5 rounded-full font-bold uppercase tracking-[0.2em] text-[10px] md:text-xs transition-colors shadow-[0_0_20px_rgba(139,29,59,0.3)] mt-4 cursor-pointer">Send Inquiry</button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


// --- STANDALONE PAGE COMPONENTS ---

const ProjectsPage = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <div className="bg-stone-950 min-h-screen text-white pt-32 pb-24 animate-in fade-in duration-700">
      <div className="container mx-auto px-6 max-w-7xl mb-24">
        <AnimatedElement className="text-center max-w-3xl mx-auto">
          <span className="text-[#8B1D3B] text-[10px] uppercase tracking-[0.3em] font-bold mb-6 block">Our Legacy in the Making</span>
          <h1 className="text-5xl md:text-7xl font-serif mb-6 tracking-tight">Current Developments.</h1>
          <p className="text-stone-400 font-light text-lg">Explore the master-planned communities currently transforming the skyline and redefining luxury living across the region.</p>
        </AnimatedElement>
      </div>

      {featuredProjects.map((project, idx) => (
        <AnimatedElement key={project.id} delay={idx * 150} className={`relative w-full min-h-[90vh] flex items-center overflow-hidden sticky top-0 ${idx === 0 ? 'mt-0' : 'mt-[-10vh]'}`}>
          <div className="absolute inset-0 z-0">
            <img src={project.image} alt={project.title} className="w-full h-full object-cover opacity-60" />
            <div className="absolute inset-0 bg-stone-950/40"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-stone-950/80"></div>
          </div>
          <div className="container mx-auto px-6 max-w-7xl relative z-10">
            <div className="max-w-2xl bg-stone-900/80 backdrop-blur-xl border border-white/10 p-10 md:p-16 rounded-[3rem] shadow-[0_30px_60px_rgba(0,0,0,0.8)] transform transition-transform duration-700 hover:-translate-y-2">
              <div className="flex items-center gap-2 mb-6">
                <MapPin size={16} className="text-[#8B1D3B]" />
                <span className="text-stone-300 text-xs font-bold uppercase tracking-widest">{project.location}</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-serif mb-8 text-white tracking-tight">{project.title}</h2>

              <div className="grid grid-cols-2 gap-6 mb-10 border-y border-stone-800 py-6">
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-stone-500 font-bold mb-1">Status</p>
                  <p className="text-sm font-medium text-stone-200">{project.status}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-stone-500 font-bold mb-1">Completion</p>
                  <p className="text-sm font-medium text-stone-200">{project.completion}</p>
                </div>
              </div>

              <div className="space-y-4 mb-10">
                <div className="flex justify-between text-sm">
                  <span className="text-stone-400 font-light">Unit Types</span>
                  <span className="text-white font-medium">{project.unitType}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-stone-400 font-light">Starting From</span>
                  <span className="text-[#8B1D3B] font-serif text-lg">{project.price}</span>
                </div>
              </div>

              <button className="w-full py-4 rounded-full border border-white/20 text-white hover:bg-white hover:text-stone-900 transition-all duration-300 uppercase tracking-widest text-[10px] font-bold cursor-pointer hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]">
                Download Masterplan
              </button>
            </div>
          </div>
        </AnimatedElement>
      ))}
    </div>
  );
};

const ConceptPage = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <div className="pt-32 pb-24 min-h-screen bg-stone-950 text-stone-100 animate-in fade-in duration-700">
      <div className="container mx-auto px-6 max-w-7xl mb-24">
        <AnimatedElement className="text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-4 mb-6">
            <div className="w-12 h-[1px] bg-[#8B1D3B]"></div>
            <span className="text-[#8B1D3B] uppercase tracking-[0.2em] text-xs font-bold">The Philosophy</span>
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-[7rem] font-serif mb-12 text-white leading-none tracking-tight">Masterplan <br className="hidden md:block" /><span className="italic font-light text-stone-500">& Vision.</span></h1>
        </AnimatedElement>

        <AnimatedElement delay={200} className="w-full h-[50vh] md:h-[70vh] rounded-[3rem] overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.5)] relative mb-24">
          <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000" className="w-full h-full object-cover" alt="Masterplan Vision" />
          <div className="absolute inset-0 bg-stone-950/20"></div>

          <div className="absolute bottom-10 right-10 bg-stone-900/80 backdrop-blur-md p-6 rounded-2xl border border-white/10 hidden lg:block max-w-xs">
            <p className="text-white font-serif text-xl mb-2">Designed for life.</p>
            <p className="text-stone-400 text-xs leading-relaxed">Where architectural geometry meets the fluid beauty of untouched nature.</p>
          </div>
        </AnimatedElement>

        <div className="grid md:grid-cols-2 gap-16 lg:gap-24 mb-32">
          <AnimatedElement delay={400}>
            <h3 className="text-3xl md:text-4xl font-serif text-white mb-6 tracking-tight">Harmony with Nature</h3>
            <p className="text-stone-400 font-light leading-relaxed mb-6 text-lg">
              The Monarch was conceived not merely as a residential development, but as a living ecosystem. We believed that true luxury stems from space, light, and the seamless integration of indoor comforts with outdoor majesty.
            </p>
            <p className="text-stone-400 font-light leading-relaxed text-lg">
              By dedicating 85% of our land exclusively to botanical gardens, crystal lagoons, and organic farms, we ensure that every resident experiences the tranquility of an untouched reserve, right at their doorstep. The landscape isn't an afterthought; it is the foundation.
            </p>
          </AnimatedElement>

          <AnimatedElement delay={600}>
            <h3 className="text-3xl md:text-4xl font-serif text-white mb-6 tracking-tight">Sustainable Architecture</h3>
            <p className="text-stone-400 font-light leading-relaxed mb-8 text-lg">
              Our commitment to the future is reflected in every stone laid. We employ cutting-edge ecological practices to ensure The Monarch leaves a positive footprint on the earth, operating with intelligence and efficiency.
            </p>
            <ul className="space-y-6 text-stone-300 font-light">
              <li className="flex items-start gap-4 border-b border-stone-800 pb-4"><CheckCircle2 className="mt-1 text-[#8B1D3B] shrink-0" size={18} /> <span>Net-zero ready infrastructure and intelligent smart grid energy management.</span></li>
              <li className="flex items-start gap-4 border-b border-stone-800 pb-4"><CheckCircle2 className="mt-1 text-[#8B1D3B] shrink-0" size={18} /> <span>Locally sourced, sustainable building materials with superior thermal mass.</span></li>
              <li className="flex items-start gap-4 border-b border-stone-800 pb-4"><CheckCircle2 className="mt-1 text-[#8B1D3B] shrink-0" size={18} /> <span>Advanced water recycling networks and natural filtration lagoons.</span></li>
            </ul>
          </AnimatedElement>
        </div>
      </div>

      <AnimatedElement className="w-full bg-stone-900 py-32 border-y border-stone-800 mb-32 relative overflow-hidden">
        <Quote className="absolute top-10 left-10 lg:top-20 lg:left-20 text-[#8B1D3B] opacity-10 w-48 h-48 lg:w-96 lg:h-96" />
        <div className="container mx-auto px-6 max-w-5xl text-center relative z-10">
          <p className="text-3xl md:text-5xl font-serif text-white leading-relaxed mb-10 tracking-tight">"We are not simply building homes. We are curating environments that elevate the human spirit and stand as monuments to sustainable luxury."</p>
          <p className="text-stone-400 uppercase tracking-widest text-xs font-bold">— Alexander Sterling, Lead Architect</p>
        </div>
      </AnimatedElement>

      <div className="container mx-auto px-6 max-w-7xl">
        <AnimatedElement className="mb-16 text-center max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-serif text-white mb-6 tracking-tight">The Masterplan Zoning</h2>
          <p className="text-stone-400 text-lg font-light">The estate is thoughtfully divided into three distinct enclaves, ensuring every lifestyle finds its perfect setting while remaining intimately connected.</p>
        </AnimatedElement>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "The Lakeside Promenade",
              desc: "The vibrant heart of the community. Featuring cascading townhouses and twin homes that wrap around the crystal lagoons, offering immediate access to the Signature Club and waterfront dining.",
              img: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&q=80&w=800"
            },
            {
              title: "The Botanical Reserve",
              desc: "A sanctuary of tranquility. Deeply shaded by ancient trees and meandering equestrian paths, this zone houses our signature villas and garden duplexes, prioritizing absolute quiet and privacy.",
              img: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=800"
            },
            {
              title: "The Crown Elevation",
              desc: "The pinnacle of The Monarch. Elevated on the natural topography of the land, this exclusive gated enclave is reserved for our multi-acre estate homes and penthouses, providing unmatched 360-degree panoramas.",
              img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800"
            }
          ].map((zone, idx) => (
            <AnimatedElement key={idx} delay={idx * 150} className="bg-stone-900 rounded-[2rem] overflow-hidden border border-stone-800 flex flex-col group shadow-xl hover:-translate-y-2 transition-transform duration-500">
              <div className="h-64 overflow-hidden pointer-events-none">
                <img src={zone.img} alt={zone.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2s] ease-out" />
              </div>
              <div className="p-8 flex flex-col flex-1">
                <h4 className="text-2xl font-serif text-white mb-4 tracking-tight">{zone.title}</h4>
                <p className="text-stone-400 font-light leading-relaxed text-sm flex-1">{zone.desc}</p>
                <div className="mt-8 flex items-center text-[#8B1D3B] text-xs font-bold uppercase tracking-widest group-hover:text-white transition-colors cursor-pointer">
                  Explore Zone <ArrowRight size={14} className="ml-2" />
                </div>
              </div>
            </AnimatedElement>
          ))}
        </div>
      </div>
    </div>
  );
};

const AmenitiesPage = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <div className="pt-32 pb-24 min-h-screen bg-stone-950 text-stone-100 animate-in fade-in duration-700">
      <div className="container mx-auto px-6 max-w-7xl mb-20 text-center">
        <AnimatedElement>
          <h1 className="text-5xl md:text-7xl font-serif mb-6 text-white">Unrivaled Facilities.</h1>
          <p className="text-xl text-stone-500 font-light max-w-2xl mx-auto">A curated collection of world-class amenities designed to elevate every aspect of your daily life.</p>
        </AnimatedElement>
      </div>

      <div className="space-y-0">
        {amenitiesData.map((amenity, idx) => (
          <div key={idx} className="relative w-full min-h-[80vh] flex items-center overflow-hidden border-t border-stone-900">
            <div className="absolute inset-0 z-0">
              <img src={amenity.image} alt={amenity.title} className="w-full h-full object-cover opacity-40" />
              <div className={`absolute inset-0 bg-gradient-to-${idx % 2 === 0 ? 'r' : 'l'} from-stone-950 via-stone-950/90 to-transparent`}></div>
            </div>

            <div className="container mx-auto px-6 max-w-7xl relative z-10 flex">
              <AnimatedElement className={`w-full lg:w-1/2 flex flex-col ${idx % 2 !== 0 ? 'ml-auto' : ''}`}>
                <div className="w-16 h-16 rounded-full bg-[#8B1D3B] flex items-center justify-center text-white mb-8 shadow-xl">
                  <amenity.icon size={28} />
                </div>
                <h2 className="text-4xl md:text-6xl font-serif text-white mb-6">{amenity.title}</h2>
                <p className="text-stone-400 font-light text-lg md:text-xl leading-relaxed mb-8">{amenity.desc}</p>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-stone-900/50 backdrop-blur-sm p-6 rounded-2xl border border-stone-800">
                    <p className="text-2xl font-serif text-white mb-1">Exclusive</p>
                    <p className="text-[10px] uppercase tracking-widest text-stone-500 font-bold">Residents Only</p>
                  </div>
                  <div className="bg-stone-900/50 backdrop-blur-sm p-6 rounded-2xl border border-stone-800">
                    <p className="text-2xl font-serif text-white mb-1">24/7</p>
                    <p className="text-[10px] uppercase tracking-widest text-stone-500 font-bold">Concierge Access</p>
                  </div>
                </div>
              </AnimatedElement>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const ResidencesPage = ({ onSelectProperty }) => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#FAF9F6] text-stone-900 animate-in fade-in duration-700">
      <div className="container mx-auto px-6 max-w-7xl mb-16">
        <AnimatedElement>
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-[1px] bg-[#8B1D3B]"></div>
            <span className="text-[#8B1D3B] uppercase tracking-[0.2em] text-xs font-bold">Portfolio</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-serif mb-6 text-stone-900">The Extended Collection.</h1>
          <p className="text-xl text-stone-500 font-light max-w-2xl leading-relaxed">
            Discover our complete portfolio of masterfully crafted estates, designed for those who appreciate uncompromising luxury, immense privacy, and expansive living.
          </p>
        </AnimatedElement>

        <AnimatedElement delay={200} className="flex flex-wrap gap-4 mt-12 pb-6 border-b border-stone-200">
          <button className="px-6 py-2 rounded-full bg-stone-900 text-white text-xs uppercase tracking-widest font-bold">All Estates</button>
          <button className="px-6 py-2 rounded-full bg-transparent border border-stone-300 text-stone-500 hover:border-stone-900 hover:text-stone-900 text-xs uppercase tracking-widest font-bold transition-all">Villas & Mansions</button>
          <button className="px-6 py-2 rounded-full bg-transparent border border-stone-300 text-stone-500 hover:border-stone-900 hover:text-stone-900 text-xs uppercase tracking-widest font-bold transition-all">Townhouses</button>
          <button className="px-6 py-2 rounded-full bg-transparent border border-stone-300 text-stone-500 hover:border-stone-900 hover:text-stone-900 text-xs uppercase tracking-widest font-bold transition-all">Penthouses</button>
        </AnimatedElement>
      </div>

      <div className="container mx-auto px-6 max-w-7xl grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {extendedPropertyTypes.map((prop, idx) => (
          <AnimatedElement key={idx} delay={(idx % 3) * 100} className="bg-white rounded-[2rem] overflow-hidden shadow-[0_10px_40px_-15px_rgba(0,0,0,0.1)] border border-stone-100 flex flex-col group hover:-translate-y-2 transition-all duration-500">
            <div className="h-72 overflow-hidden relative cursor-pointer" onClick={() => onSelectProperty(prop)}>
              <img src={prop.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" alt={prop.title} />
              <div className="absolute inset-0 bg-stone-900/10 group-hover:bg-transparent transition-colors"></div>
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                <span className="text-[9px] uppercase tracking-widest font-bold text-stone-900">Available</span>
              </div>
            </div>
            <div className="p-8 flex flex-col flex-1">
              <h3 className="text-2xl font-serif mb-3 text-stone-900">{prop.title}</h3>
              <p className="text-stone-500 text-sm font-light mb-6 flex-1 line-clamp-3 leading-relaxed">{prop.description}</p>

              <div className="grid grid-cols-2 gap-4 border-t border-stone-100 pt-6 mb-8">
                <div>
                  <p className="text-[9px] uppercase tracking-widest text-stone-400 font-bold mb-1">Layout</p>
                  <p className="text-sm font-semibold text-stone-800">{prop.specs.split(' | ')[0]}</p>
                </div>
                <div>
                  <p className="text-[9px] uppercase tracking-widest text-stone-400 font-bold mb-1">Starting Price</p>
                  <p className="text-lg font-serif text-[#8B1D3B]">{prop.price}</p>
                </div>
              </div>

              <button onClick={() => onSelectProperty(prop)} className="w-full py-4 bg-stone-50 text-stone-900 border border-stone-200 rounded-full text-xs uppercase tracking-widest font-bold hover:bg-[#8B1D3B] hover:text-white hover:border-[#8B1D3B] transition-colors shadow-sm">
                View Full Details
              </button>
            </div>
          </AnimatedElement>
        ))}
      </div>
    </div>
  );
};

const AboutPage = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <div className="pt-32 pb-24 min-h-screen bg-stone-950 text-stone-100 animate-in fade-in duration-700">
      <div className="container mx-auto px-6 max-w-7xl">
        <AnimatedElement className="text-center max-w-3xl mx-auto mb-24">
          <div className="flex items-center gap-4 mb-4 justify-center">
            <div className="w-8 h-[1px] bg-[#8B1D3B]"></div>
            <span className="text-[#8B1D3B] uppercase tracking-[0.2em] text-xs font-bold">Our Legacy</span>
            <div className="w-8 h-[1px] bg-[#8B1D3B]"></div>
          </div>
          <h1 className="text-5xl md:text-7xl font-serif mb-6 text-white tracking-tight">Sterling Properties.</h1>
          <p className="font-light text-lg md:text-xl text-stone-400 leading-relaxed">For over two decades, we have redefined the landscape of luxury real estate, crafting environments that transcend the ordinary and establish new benchmarks in architectural excellence.</p>
        </AnimatedElement>

        <div className="grid md:grid-cols-2 gap-16 lg:gap-24 items-center mb-32">
          <AnimatedElement delay={200} className="relative rounded-[3rem] overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.5)] aspect-[4/5]">
            <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200" alt="Sterling Corporate" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-stone-950/20"></div>
          </AnimatedElement>

          <AnimatedElement delay={400}>
            <h3 className="text-3xl md:text-5xl font-serif mb-8 text-white leading-tight tracking-tight">Visionaries of the Built Environment.</h3>
            <div className="space-y-6 text-lg font-light leading-relaxed mb-12 text-stone-400">
              <p>At Sterling Properties, our philosophy is rooted in the belief that true luxury is found in the seamless integration of sublime design and the natural world. A space should not just be lived in; it should inspire.</p>
              <p>Every development we undertake is a testament to uncompromising quality, meticulous attention to detail, and a profound respect for the communities we build in. Over the last 25 years, we have pushed boundaries in engineering and sustainable design to ensure our projects are not just homes; they are enduring legacies.</p>
            </div>

            <div className="grid grid-cols-2 gap-8 border-t border-stone-800 pt-10">
              <div>
                <h4 className="text-5xl font-serif mb-2 text-white">25<span className="text-[#8B1D3B]">+</span></h4>
                <p className="text-[10px] uppercase tracking-widest text-stone-500 font-bold">Years of Excellence</p>
              </div>
              <div>
                <h4 className="text-5xl font-serif mb-2 text-white">$2B<span className="text-[#8B1D3B]">+</span></h4>
                <p className="text-[10px] uppercase tracking-widest text-stone-500 font-bold">Delivered Projects</p>
              </div>
            </div>
          </AnimatedElement>
        </div>

        <AnimatedElement delay={200} className="mb-32">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-serif text-white mb-4 tracking-tight">Our Core Values</h2>
            <p className="text-stone-400 font-light text-lg">The principles that guide every foundation we lay.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Shield, title: "Integrity", text: "We operate with absolute transparency, ensuring that every promise made is a promise delivered to our clients." },
              { icon: Leaf, title: "Sustainability", text: "Pioneering eco-friendly building techniques to preserve our planet for future generations while offering ultimate luxury." },
              { icon: Users, title: "Community", text: "Building more than structures, we foster vibrant, secure, and thriving neighborhoods where families flourish." }
            ].map((value, i) => (
              <div key={i} className="bg-stone-900 p-10 rounded-[2rem] border border-stone-800 text-center flex flex-col items-center hover:bg-stone-800/50 transition-colors duration-500">
                <div className="w-16 h-16 rounded-full bg-stone-950 flex items-center justify-center border border-stone-800 mb-6 text-[#8B1D3B] shadow-inner">
                  <value.icon size={24} />
                </div>
                <h4 className="text-xl font-serif text-white mb-4">{value.title}</h4>
                <p className="text-stone-400 font-light text-sm leading-relaxed">{value.text}</p>
              </div>
            ))}
          </div>
        </AnimatedElement>

        <AnimatedElement delay={300} className="border-t border-stone-800 pt-32 mb-10">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-serif text-white mb-4 tracking-tight">Leadership & Visionaries</h2>
            <p className="text-stone-400 font-light text-lg leading-relaxed">The Monarch is spearheaded by a coalition of award-winning architects, engineers, and estate directors committed to perfection.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {[
              { name: "Alexander Sterling", role: "Founder & CEO", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800" },
              { name: "Victoria Chen", role: "Principal Architect", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800" },
              { name: "Marcus Thorne", role: "Director of Development", img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=800" }
            ].map((leader, i) => (
              <div key={i} className="group">
                <div className="w-full aspect-[3/4] rounded-[2rem] overflow-hidden shadow-xl mb-6 border border-stone-800 relative pointer-events-none">
                  <img src={leader.img} alt={leader.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)] grayscale group-hover:grayscale-0" />
                  <div className="absolute inset-0 bg-stone-950/20 transition-opacity duration-700 group-hover:opacity-0"></div>
                </div>
                <div className="text-center">
                  <h4 className="text-2xl font-serif text-white">{leader.name}</h4>
                  <p className="text-[#8B1D3B] text-[10px] font-bold uppercase tracking-widest mt-2">{leader.role}</p>
                </div>
              </div>
            ))}
          </div>
        </AnimatedElement>

      </div>
    </div>
  );
};

const RegisterPage = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 flex flex-col lg:flex-row animate-in fade-in duration-700">
      <div className="hidden lg:block lg:w-1/2 relative h-screen sticky top-0 overflow-hidden">
        <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1600" className="w-full h-full object-cover transform scale-105" alt="Monarch Estate" />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950/40 to-stone-950/90"></div>
        <div className="absolute inset-0 flex flex-col justify-end p-16">
          <div className="w-16 h-[1px] bg-[#8B1D3B] mb-6"></div>
          <h2 className="text-5xl font-serif text-white leading-tight mb-4 tracking-tight">Secure Your Place <br /> in the Legacy.</h2>
          <p className="text-stone-300 font-light text-lg max-w-md">Join an exclusive community of visionaries. Register your interest to receive private floorplans, pre-market pricing, and VIP launch invitations.</p>
        </div>
      </div>

      <div className="w-full lg:w-1/2 min-h-screen bg-stone-950 flex flex-col justify-center px-6 py-32 lg:px-20 xl:px-24">
        <AnimatedElement>
          <h1 className="text-4xl md:text-5xl font-serif text-white mb-4 tracking-tight">Register Interest</h1>
          <p className="text-stone-400 font-light mb-12">Please provide your details below. A dedicated concierge will be in touch within 24 hours to assist you.</p>

          <form className="space-y-8">
            <div className="grid sm:grid-cols-2 gap-8">
              <div>
                <label className="block text-[10px] uppercase tracking-widest text-stone-500 font-bold mb-3">First Name *</label>
                <input type="text" className="w-full bg-stone-900 border border-stone-800 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-[#8B1D3B] transition-colors font-light cursor-text" />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-widest text-stone-500 font-bold mb-3">Last Name *</label>
                <input type="text" className="w-full bg-stone-900 border border-stone-800 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-[#8B1D3B] transition-colors font-light cursor-text" />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-8">
              <div>
                <label className="block text-[10px] uppercase tracking-widest text-stone-500 font-bold mb-3">Email Address *</label>
                <input type="email" className="w-full bg-stone-900 border border-stone-800 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-[#8B1D3B] transition-colors font-light cursor-text" />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-widest text-stone-500 font-bold mb-3">Phone Number *</label>
                <input type="tel" className="w-full bg-stone-900 border border-stone-800 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-[#8B1D3B] transition-colors font-light cursor-text" />
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-widest text-stone-500 font-bold mb-4">Property of Interest</label>
              <select className="w-full bg-stone-900 border border-stone-800 rounded-xl px-4 py-4 text-stone-300 focus:outline-none focus:border-[#8B1D3B] transition-colors font-light appearance-none cursor-pointer">
                <option value="">Please select an option...</option>
                <option value="signature">Signature Villas (Starting $2.5M)</option>
                <option value="lakefront">Lakefront Mansions (Starting $5.5M)</option>
                <option value="twin">Twin Houses (Starting $1.8M)</option>
                <option value="penthouse">The Penthouse Collection (Starting $3.2M)</option>
                <option value="estate">The Estate Homes (Starting $10M)</option>
                <option value="undecided">Not Sure Yet</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-widest text-stone-500 font-bold mb-4">Preferred Move-In Timeline</label>
              <div className="flex flex-wrap gap-4">
                {['Within 6 Months', '6-12 Months', '1-2 Years', 'Just Browsing'].map(opt => (
                  <label key={opt} className="flex items-center gap-2 cursor-pointer group">
                    <input type="radio" name="timeline" className="accent-[#8B1D3B] w-4 h-4 cursor-pointer" />
                    <span className="text-sm text-stone-400 group-hover:text-white transition-colors">{opt}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-widest text-stone-500 font-bold mb-3">Additional Comments</label>
              <textarea rows="3" className="w-full bg-stone-900 border border-stone-800 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-[#8B1D3B] transition-colors font-light resize-none cursor-text"></textarea>
            </div>

            <button type="button" className="w-full bg-[#8B1D3B] hover:bg-[#6A1624] text-white py-5 rounded-full font-bold uppercase tracking-[0.2em] text-xs transition-colors shadow-[0_0_20px_rgba(139,29,59,0.3)] cursor-pointer">
              Submit Registration
            </button>
          </form>
        </AnimatedElement>
      </div>
    </div>
  );
};


const ContactPage = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#FAF9F6] text-stone-900 animate-in fade-in duration-700">
      <div className="container mx-auto px-6 max-w-7xl">

        <AnimatedElement className="mb-16">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-[1px] bg-[#8B1D3B]"></div>
            <span className="text-[#8B1D3B] uppercase tracking-[0.2em] text-xs font-bold">Get In Touch</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-serif mb-6 text-stone-900">Contact Us.</h1>
        </AnimatedElement>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">

          <div className="lg:col-span-5 space-y-12">
            <AnimatedElement delay={200} className="w-full h-64 md:h-80 rounded-[2rem] overflow-hidden shadow-xl mb-12 relative">
              <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover grayscale opacity-80 mix-blend-multiply" alt="Map Location" />
              <div className="absolute inset-0 bg-[#8B1D3B]/10"></div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-[#8B1D3B] rounded-full border-4 border-white shadow-2xl flex items-center justify-center text-white animate-bounce"><MapPin size={20} /></div>
            </AnimatedElement>

            <AnimatedElement delay={300} className="space-y-8">
              <div>
                <h3 className="text-xl font-serif mb-4 flex items-center gap-3"><Home className="text-[#8B1D3B]" size={20} /> Sales Gallery</h3>
                <p className="text-stone-500 font-light leading-relaxed">100 Luxury Avenue,<br />Downtown District, 10012</p>
              </div>
              <div>
                <h3 className="text-xl font-serif mb-4 flex items-center gap-3"><Clock className="text-[#8B1D3B]" size={20} /> Operating Hours</h3>
                <p className="text-stone-500 font-light leading-relaxed">Monday - Friday: 9:00 AM - 6:00 PM<br />Weekend: By Appointment Only</p>
              </div>
              <div className="border-t border-stone-200 pt-8 mt-8 space-y-4">
                <a href="tel:+18005550199" className="flex items-center gap-4 text-stone-600 hover:text-[#8B1D3B] transition-colors"><Phone size={18} /> <span className="font-medium">+1 (800) 555-0199</span></a>
                <a href="mailto:inquiries@monarch.com" className="flex items-center gap-4 text-stone-600 hover:text-[#8B1D3B] transition-colors"><Mail size={18} /> <span className="font-medium">inquiries@monarch.com</span></a>
              </div>
            </AnimatedElement>
          </div>

          <AnimatedElement delay={400} className="lg:col-span-7">
            <div className="bg-white p-10 md:p-16 rounded-[3rem] shadow-[0_20px_50px_-15px_rgba(0,0,0,0.1)] border border-stone-100">
              <h2 className="text-3xl font-serif mb-8 text-stone-900">Send an Inquiry</h2>
              <form className="space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-stone-500 font-bold mb-2">First Name *</label>
                    <input type="text" className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-4 focus:outline-none focus:border-[#8B1D3B] focus:ring-1 focus:ring-[#8B1D3B] transition-all" />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-stone-500 font-bold mb-2">Last Name *</label>
                    <input type="text" className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-4 focus:outline-none focus:border-[#8B1D3B] focus:ring-1 focus:ring-[#8B1D3B] transition-all" />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-stone-500 font-bold mb-2">Email Address *</label>
                    <input type="email" className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-4 focus:outline-none focus:border-[#8B1D3B] focus:ring-1 focus:ring-[#8B1D3B] transition-all" />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-stone-500 font-bold mb-2">Phone Number</label>
                    <input type="tel" className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-4 focus:outline-none focus:border-[#8B1D3B] focus:ring-1 focus:ring-[#8B1D3B] transition-all" />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-stone-500 font-bold mb-4">Topic of Interest</label>
                  <div className="flex flex-wrap gap-4">
                    {['Sales', 'Media', 'Careers', 'Other'].map(opt => (
                      <label key={opt} className="flex items-center gap-2 cursor-pointer group">
                        <input type="radio" name="topic" className="accent-[#8B1D3B] w-4 h-4" />
                        <span className="text-sm text-stone-600 group-hover:text-stone-900 transition-colors">{opt}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-stone-500 font-bold mb-2">Message</label>
                  <textarea rows="4" className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-4 focus:outline-none focus:border-[#8B1D3B] focus:ring-1 focus:ring-[#8B1D3B] transition-all resize-none"></textarea>
                </div>
                <button type="button" className="w-full md:w-auto bg-stone-900 hover:bg-[#8B1D3B] text-white px-12 py-5 rounded-full font-bold uppercase tracking-[0.2em] text-xs transition-colors shadow-xl">
                  Submit Message
                </button>
              </form>
            </div>
          </AnimatedElement>

        </div>
      </div>
    </div>
  );
};


// --- MAIN APP ENTRY ---
export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [menuMounted, setMenuMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(false);

  // Archway Parallax State
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const [selectedProperty, setSelectedProperty] = useState(null);
  const [currentView, setCurrentView] = useState('home');
  const residencesRef = useRef(null);

  const navLinks = [
    { id: 'projects', name: 'Projects' },
    { id: 'concept', name: 'Concept' },
    { id: 'residences', name: 'Residences' },
    { id: 'amenities', name: 'Amenities' },
    { id: 'about', name: 'About Us' },
    { id: 'contact', name: 'Contact' }
  ];

  useEffect(() => {
    if (isMobileMenuOpen) {
      setTimeout(() => setMenuMounted(true), 10);
    } else {
      setMenuMounted(false);
    }
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (selectedProperty) return;

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      if (currentView === 'home' && residencesRef.current) {
        const rect = residencesRef.current.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        const isInView = rect.top <= windowHeight * 0.6 && rect.bottom >= windowHeight * 0.4;
        setIsDark(isInView);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    if (currentView === 'concept' || currentView === 'amenities' || currentView === 'about' || currentView === 'projects' || currentView === 'register') {
      setIsDark(true);
    } else if (currentView === 'residences' || currentView === 'contact') {
      setIsDark(false);
    } else {
      handleScroll();
    }

    return () => window.removeEventListener('scroll', handleScroll);
  }, [selectedProperty, currentView]);

  const handleHeroMouseMove = (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 15; // Max 15 deg tilt
    const y = (e.clientY / window.innerHeight - 0.5) * -15;
    setMousePos({ x, y });
  };

  const handleHeroMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  if (selectedProperty) {
    return (
      <PropertyDetailsView property={selectedProperty} onBack={() => setSelectedProperty(null)} />
    );
  }

  const isHeaderSolid = scrolled || isMobileMenuOpen;
  const isNavTextDark = !isDark && (currentView !== 'home' || isHeaderSolid);

  return (
    <div className={`min-h-screen font-sans selection:bg-[#8B1D3B] selection:text-white transition-colors duration-700 ease-out ${isDark ? 'bg-stone-950 text-stone-100' : 'bg-[#FAF9F6] text-stone-900'}`}>

      {/* --- SHARED NAVIGATION --- */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-500 border-b ${isHeaderSolid ? (isDark ? 'bg-stone-950/95 border-stone-800 py-4 shadow-sm' : 'bg-[#FAF9F6]/95 backdrop-blur-md border-stone-200 py-4 shadow-sm') : 'bg-transparent border-transparent py-6'}`}>
        <div className="container mx-auto px-6 max-w-7xl flex justify-between items-center relative z-[60]">
          <div className="flex items-center space-x-3 cursor-pointer group" onClick={() => { setCurrentView('home'); window.scrollTo(0, 0); }}>
            <svg width="32" height="32" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${isNavTextDark ? 'text-stone-900' : 'text-white'} transition-colors duration-500 group-hover:text-[#8B1D3B]`}>
              <path d="M20 0L37.3205 10V30L20 40L2.67949 30V10L20 0Z" stroke="currentColor" strokeWidth="1.5" />
              <path d="M20 10L28.6603 15V25L20 30L11.3397 25V15L20 10Z" fill="currentColor" />
            </svg>
            <span className={`text-2xl font-serif tracking-[0.2em] uppercase ${isNavTextDark ? 'text-stone-900' : 'text-white'} transition-colors duration-500 group-hover:text-[#8B1D3B]`}>The Monarch</span>
          </div>
          <nav className="hidden lg:flex space-x-8 items-center text-xs font-semibold uppercase tracking-[0.15em]">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => { setCurrentView(link.id); window.scrollTo(0, 0); }}
                className={`relative group py-2 ${isNavTextDark ? 'text-stone-600 hover:text-[#8B1D3B]' : 'text-white/80 hover:text-white'} transition-colors duration-300 cursor-pointer`}
              >
                {link.name}
                <span className={`absolute bottom-0 left-0 h-[2px] bg-[#8B1D3B] transition-all duration-300 ease-out ${currentView === link.id ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
              </button>
            ))}
            <button onClick={() => { setCurrentView('register'); window.scrollTo(0, 0); }} className={`ml-4 px-8 py-3.5 border rounded-full transition-all duration-500 hover:scale-105 cursor-pointer ${isNavTextDark ? 'border-stone-900 text-stone-900 hover:bg-stone-900 hover:text-white shadow-[0_0_0_0_rgba(28,25,23,0)] hover:shadow-[0_4px_20px_0_rgba(28,25,23,0.15)]' : 'border-white text-white hover:bg-white hover:text-stone-900 shadow-[0_0_0_0_rgba(255,255,255,0)] hover:shadow-[0_0_20px_0_rgba(255,255,255,0.2)]'}`}>Register Interest</button>
          </nav>
          <button className={`lg:hidden focus:outline-none transition-transform duration-300 hover:scale-110 cursor-pointer ${isNavTextDark ? 'text-stone-900' : 'text-white'}`} onClick={() => setIsMobileMenuOpen(true)}><Menu size={32} strokeWidth={1} /></button>
        </div>
      </header>

      {/* MOBILE MENU */}
      {isMobileMenuOpen && (
        <div className={`fixed inset-0 z-[70] flex flex-col px-8 pt-24 pb-8 overflow-y-auto transition-all duration-500 ${isDark ? 'bg-stone-950/95 backdrop-blur-xl text-white' : 'bg-[#FAF9F6]/95 backdrop-blur-xl text-stone-900'}`}>
          <button className="absolute top-8 right-6 p-2 focus:outline-none transition-transform hover:scale-110 cursor-pointer" onClick={() => setIsMobileMenuOpen(false)} aria-label="Close menu"><X size={32} strokeWidth={1.5} /></button>
          <nav className="flex flex-col space-y-6 text-3xl font-serif mt-12">
            {navLinks.map((link, idx) => (
              <button
                key={link.id}
                onClick={() => { setCurrentView(link.id); setIsMobileMenuOpen(false); window.scrollTo(0, 0); }}
                className={`text-left border-b pb-4 transform transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] hover:text-[#8B1D3B] hover:translate-x-4 cursor-pointer ${menuMounted ? 'translate-x-0 opacity-100' : '-translate-x-12 opacity-0'} ${isDark ? 'border-stone-800' : 'border-stone-200'} ${currentView === link.id ? 'text-[#8B1D3B]' : ''}`}
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                {link.name}
              </button>
            ))}
          </nav>
          <button onClick={() => { setCurrentView('register'); setIsMobileMenuOpen(false); window.scrollTo(0, 0); }} className={`mt-auto w-full py-5 text-sm uppercase tracking-widest font-bold shadow-xl transform transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] rounded-full hover:scale-105 cursor-pointer ${menuMounted ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'} ${isDark ? 'bg-white text-stone-900 shadow-white/10' : 'bg-stone-900 text-white shadow-stone-900/20'}`} style={{ transitionDelay: `${navLinks.length * 100}ms` }}>Register Your Interest</button>
        </div>
      )}

      {/* --- ROUTER: RENDERING THE CORRECT VIEW --- */}

      {currentView === 'concept' ? (
        <ConceptPage />
      ) : currentView === 'residences' ? (
        <ResidencesPage onSelectProperty={setSelectedProperty} />
      ) : currentView === 'amenities' ? (
        <AmenitiesPage />
      ) : currentView === 'about' ? (
        <AboutPage />
      ) : currentView === 'contact' ? (
        <ContactPage />
      ) : currentView === 'register' ? (
        <RegisterPage />
      ) : currentView === 'projects' ? (
        <ProjectsPage />
      ) : (
        /* --- HOME PAGE --- */
        <>
          {/* --- NEW: CINEMATIC VISTA HERO --- */}
          <section className="relative h-screen w-full flex flex-col justify-between overflow-hidden bg-stone-950 z-10">

            {/* Full-Bleed Atmospheric Background */}
            <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
              <img
                src="https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&q=80&w=2500"
                alt="The Monarch Estate"
                className="w-full h-full object-cover scale-105 animate-[pulse_20s_ease-in-out_infinite_alternate]"
              />
              {/* Sophisticated Dark Gradient Overlays for Text Readability */}
              <div className="absolute inset-0 bg-gradient-to-b from-stone-950/70 via-stone-950/20 to-stone-950/90"></div>
              <div className="absolute inset-0 bg-stone-950/20"></div>
            </div>

            {/* Main Typography (Centered) */}
            <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-6 mt-24 pointer-events-none">
              <AnimatedElement delay={200} className="flex flex-col items-center">
                <div className="flex items-center justify-center gap-4 mb-6 md:mb-10">
                  <div className="w-12 md:w-24 h-[1px] bg-[#8B1D3B]"></div>
                  <span className="text-white/90 text-[10px] md:text-xs font-bold uppercase tracking-[0.4em]">The Masterpiece</span>
                  <div className="w-12 md:w-24 h-[1px] bg-[#8B1D3B]"></div>
                </div>

                <h1 className="text-[4rem] sm:text-[6rem] md:text-[8rem] lg:text-[10rem] font-serif leading-[0.9] tracking-tighter text-white drop-shadow-2xl">
                  NATURE'S <br /> <span className="italic font-light text-stone-300">Sanctuary.</span>
                </h1>

                <p className="mt-8 md:mt-12 text-stone-300 font-light text-sm md:text-lg max-w-xl mx-auto leading-relaxed drop-shadow-md">
                  An architectural triumph where absolute luxury seamlessly integrates with the untamed beauty of the natural world.
                </p>
              </AnimatedElement>
            </div>

            {/* Bottom Architectural Info Bar */}
            <AnimatedElement delay={600} className="relative z-20 w-full border-t border-white/10 bg-stone-950/40 backdrop-blur-md">
              <div className="container mx-auto px-6 max-w-[90rem]">
                <div className="flex flex-col lg:flex-row justify-between items-center py-6 md:py-8 gap-8 lg:gap-0">

                  {/* Left Real Estate Stats */}
                  <div className="flex flex-wrap justify-center lg:justify-start items-center gap-8 md:gap-16">
                    <div>
                      <p className="text-[#8B1D3B] text-[9px] uppercase tracking-[0.2em] font-bold mb-1">Scale</p>
                      <p className="text-white font-serif text-lg md:text-xl">120 Acres</p>
                    </div>
                    <div className="w-[1px] h-8 bg-white/10 hidden sm:block"></div>
                    <div>
                      <p className="text-[#8B1D3B] text-[9px] uppercase tracking-[0.2em] font-bold mb-1">Status</p>
                      <p className="text-white font-serif text-lg md:text-xl">Under Development</p>
                    </div>
                    <div className="w-[1px] h-8 bg-white/10 hidden sm:block"></div>
                    <div>
                      <p className="text-[#8B1D3B] text-[9px] uppercase tracking-[0.2em] font-bold mb-1">Exclusivity</p>
                      <p className="text-white font-serif text-lg md:text-xl flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> Private
                      </p>
                    </div>
                  </div>

                  {/* Right Actions */}
                  <div className="flex items-center gap-6 md:gap-8">
                    <button className="flex items-center gap-3 text-white hover:text-[#8B1D3B] transition-colors text-[10px] uppercase tracking-[0.2em] font-bold cursor-pointer group">
                      <div className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center group-hover:border-[#8B1D3B] transition-colors shadow-lg">
                        <Play size={14} className="ml-1 text-white group-hover:text-[#8B1D3B] transition-colors" />
                      </div>
                      <span className="hidden sm:block">Watch Film</span>
                    </button>

                    <button
                      onClick={() => { setCurrentView('residences'); window.scrollTo(0, 0); }}
                      className="bg-[#8B1D3B] hover:bg-[#6A1624] text-white px-8 py-4 md:py-5 rounded-full font-bold uppercase tracking-[0.15em] text-[10px] md:text-xs transition-all shadow-[0_0_30px_rgba(139,29,59,0.4)] cursor-pointer hover:-translate-y-1"
                    >
                      Explore Collection
                    </button>
                  </div>

                </div>
              </div>
            </AnimatedElement>
          </section>

          {/* PROJECTS (Home Page Version) */}
          <section id="projects" className="py-20 md:py-32 relative z-10">
            <div className="container mx-auto max-w-[90rem] px-4 md:px-8">
              <AnimatedElement className="flex flex-col md:flex-row justify-between items-end mb-8 px-4">
                <h2 className={`text-4xl md:text-5xl font-serif transition-colors duration-700 tracking-tight ${isDark ? 'text-white' : 'text-stone-900'}`}>Projects in Progress</h2>
                <div className="hidden md:flex gap-8 text-sm font-semibold tracking-widest uppercase text-stone-500 mt-6 md:mt-0">
                  <button className="text-[#8B1D3B] border-b-2 border-[#8B1D3B] pb-2 cursor-pointer">Residential</button>
                  <button className="hover:text-[#8B1D3B] transition-colors pb-2 cursor-pointer">Commercial</button>
                  <button className="hover:text-[#8B1D3B] transition-colors pb-2 cursor-pointer">Latest Updates</button>
                </div>
              </AnimatedElement>
              <ProjectsCarousel />
            </div>
          </section>

          {/* CONCEPT */}
          <section id="concept" className="py-24 relative overflow-hidden">
            <div className="container mx-auto max-w-7xl px-6">
              <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
                <AnimatedElement className="relative mb-12 lg:mb-0 w-full flex justify-center lg:block">
                  <div className="relative w-full max-w-sm md:max-w-md lg:max-w-none aspect-[4/5] rounded-t-full overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.15)] bg-stone-200">
                    <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1000" alt="Concept 1" className="w-full h-full object-cover hover:scale-105 transition-transform duration-[2s] ease-out" />
                  </div>
                  <div className={`absolute -bottom-6 right-0 md:-bottom-10 md:-right-8 w-2/3 max-w-[280px] aspect-square overflow-hidden shadow-2xl border-[6px] md:border-8 transition-colors duration-700 ${isDark ? 'border-stone-950' : 'border-[#FAF9F6]'} bg-stone-200 z-10`}>
                    <img src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=800" alt="Concept 2" className="w-full h-full object-cover hover:scale-105 transition-transform duration-[2s] ease-out" />
                  </div>
                </AnimatedElement>
                <AnimatedElement delay={200} className="lg:pl-10 pt-12 lg:pt-0">
                  <div className="flex items-center gap-4 mb-6 md:mb-8"><div className="w-12 h-[1px] bg-[#8B1D3B]"></div><span className="text-[#8B1D3B] uppercase tracking-[0.2em] text-xs font-bold">The Concept</span></div>
                  <h2 className={`text-4xl md:text-5xl font-serif mb-8 leading-[1.1] tracking-tight transition-colors duration-700 ${isDark ? 'text-white' : 'text-stone-900'}`}>A sanctuary designed in <br /> perfect harmony with the earth.</h2>
                  <div className={`space-y-6 text-lg font-light leading-relaxed transition-colors duration-700 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
                    <p>Inspired by the delicate balance of an ecosystem, The Monarch is a visionary residential project that blurs the boundaries between indoor luxury and outdoor majesty.</p>
                    <p>Here, architectural brilliance yields to nature. Every villa, twin house, and townhouse is meticulously crafted to capture natural light, harness prevailing breezes, and frame unobstructed views of our sprawling botanical gardens and crystal lagoons.</p>
                  </div>
                  <div className={`mt-12 grid grid-cols-2 gap-8 border-t pt-10 transition-colors duration-700 ${isDark ? 'border-stone-800' : 'border-stone-200'}`}>
                    <div><h4 className={`text-3xl font-serif mb-2 transition-colors duration-700 ${isDark ? 'text-white' : 'text-stone-900'}`}>120</h4><p className="text-xs uppercase tracking-widest text-stone-500 font-bold">Acres of Greenscapes</p></div>
                    <div><h4 className={`text-3xl font-serif mb-2 transition-colors duration-700 ${isDark ? 'text-white' : 'text-stone-900'}`}>15<span className="text-[#8B1D3B] text-2xl">%</span></h4><p className="text-xs uppercase tracking-widest text-stone-500 font-bold">Built-up Area Only</p></div>
                  </div>
                </AnimatedElement>
              </div>
            </div>
          </section>

          {/* AMENITIES */}
          <section id="amenities" className="py-32">
            <div className="container mx-auto max-w-[90rem] px-6 lg:px-12">
              <InteractiveAmenities isDark={isDark} />
            </div>
          </section>

          {/* RESIDENCES (Home Page Version) */}
          <section id="residences" ref={residencesRef} className="py-32">
            <div className="w-full mx-auto max-w-[105rem] px-6 lg:px-12 xl:px-16">
              <AnimatedElement className="flex flex-col items-center text-center mb-20 max-w-3xl mx-auto">
                <div className="flex items-center gap-4 mb-4 justify-center"><div className="w-8 h-[1px] bg-[#8B1D3B]"></div><span className="text-[#8B1D3B] uppercase tracking-[0.2em] text-xs font-bold">Portfolio</span><div className="w-8 h-[1px] bg-[#8B1D3B]"></div></div>
                <h2 className={`text-4xl md:text-6xl font-serif mb-6 transition-colors duration-700 tracking-tight ${isDark ? 'text-white' : 'text-stone-900'}`}>The Residences</h2>
                <p className={`font-light text-lg transition-colors duration-700 ${isDark ? 'text-stone-400' : 'text-stone-500'}`}>Choose from a refined collection of architectural masterpieces, each offering a distinct lifestyle and unparalleled luxury.</p>
              </AnimatedElement>
              <div className="space-y-24 xl:space-y-32">
                {propertyTypes.map((type, index) => (
                  <ResidenceCard
                    key={type.id}
                    type={type}
                    index={index}
                    isDark={isDark}
                    onSelectProperty={setSelectedProperty}
                  />
                ))}
              </div>
            </div>
          </section>

          {/* LEAD CAPTURE */}
          <section className="py-24 relative overflow-hidden">
            <AnimatedElement className="container mx-auto max-w-5xl px-6 relative z-10">
              <div className={`p-10 md:p-16 shadow-2xl relative transition-colors duration-700 rounded-[3rem] ${isDark ? 'bg-stone-900 border border-stone-800' : 'bg-white border border-stone-100'}`}>
                <div className="absolute top-0 left-0 w-10 h-10 border-t-2 border-l-2 border-[#8B1D3B] rounded-tl-[3rem] opacity-50"></div>
                <div className="absolute top-0 right-0 w-10 h-10 border-t-2 border-r-2 border-[#8B1D3B] rounded-tr-[3rem] opacity-50"></div>
                <div className="absolute bottom-0 left-0 w-10 h-10 border-b-2 border-l-2 border-[#8B1D3B] rounded-bl-[3rem] opacity-50"></div>
                <div className="absolute bottom-0 right-0 w-10 h-10 border-b-2 border-r-2 border-[#8B1D3B] rounded-br-[3rem] opacity-50"></div>
                <div className="text-center mb-12">
                  <h2 className={`text-3xl md:text-4xl font-serif mb-4 transition-colors duration-700 tracking-tight ${isDark ? 'text-white' : 'text-stone-900'}`}>Register Your Interest</h2>
                  <p className={`font-light transition-colors duration-700 ${isDark ? 'text-stone-400' : 'text-stone-500'}`}>Be among the first to receive exclusive masterplan details, pricing, and launch invitations.</p>
                </div>
                <form className="space-y-6 max-w-3xl mx-auto">
                  <div className="grid md:grid-cols-2 gap-6">
                    {["First Name", "Last Name"].map(l => <div key={l}><label className={`block text-[10px] uppercase tracking-widest font-bold mb-2 transition-colors ${isDark ? 'text-stone-500' : 'text-stone-400'}`}>{l} *</label><input type="text" className={`w-full border-b py-3 bg-transparent focus:outline-none focus:border-[#8B1D3B] transition-colors font-light cursor-text ${isDark ? 'border-stone-700 text-white' : 'border-stone-300 text-stone-900'}`} /></div>)}
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    {["Email Address", "Phone Number"].map(l => <div key={l}><label className={`block text-[10px] uppercase tracking-widest font-bold mb-2 transition-colors ${isDark ? 'text-stone-500' : 'text-stone-400'}`}>{l} *</label><input type={l.includes('Email') ? 'email' : 'tel'} className={`w-full border-b py-3 bg-transparent focus:outline-none focus:border-[#8B1D3B] transition-colors font-light cursor-text ${isDark ? 'border-stone-700 text-white' : 'border-stone-300 text-stone-900'}`} /></div>)}
                  </div>
                  <div>
                    <label className={`block text-[10px] uppercase tracking-widest font-bold mb-4 transition-colors ${isDark ? 'text-stone-500' : 'text-stone-400'}`}>Interested In</label>
                    <div className="flex flex-wrap gap-4">{['Signature Villa', 'Twin House', 'Townhouse', 'Undecided'].map(opt => <label key={opt} className="flex items-center gap-2 cursor-pointer group"><input type="radio" name="property_type" className="accent-[#8B1D3B] w-4 h-4 cursor-pointer" /><span className={`text-sm transition-colors duration-700 font-light ${isDark ? 'text-stone-400 group-hover:text-white' : 'text-stone-600 group-hover:text-stone-900'}`}>{opt}</span></label>)}</div>
                  </div>
                  <div className="pt-8 text-center"><button type="button" className={`px-12 py-5 text-sm uppercase tracking-[0.2em] font-bold rounded-full hover:bg-[#72152F] transition-all duration-500 shadow-[0_0_20px_rgba(139,29,59,0.3)] cursor-pointer ${isDark ? 'bg-white text-stone-900 hover:text-white hover:bg-[#8B1D3B]' : 'bg-[#8B1D3B] text-white hover:shadow-[#8B1D3B]/40 hover:-translate-y-1'}`}>Submit Inquiry</button></div>
                </form>
              </div>
            </AnimatedElement>
          </section>
        </>
      )}

      {/* --- SHARED FOOTER --- */}
      <footer id="contact" className="bg-stone-950 py-16 text-sm font-light relative z-10">
        <AnimatedElement className="container mx-auto max-w-7xl px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-stone-800 pb-12 mb-8 gap-8 transition-colors duration-700">
            <div className="flex items-center space-x-3 cursor-pointer group" onClick={() => { setCurrentView('home'); window.scrollTo(0, 0); }}>
              <svg width="24" height="24" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#8B1D3B]">
                <path d="M20 0L37.3205 10V30L20 40L2.67949 30V10L20 0Z" stroke="currentColor" strokeWidth="1.5" /><path d="M20 10L28.6603 15V25L20 30L11.3397 25V15L20 10Z" fill="currentColor" />
              </svg>
              <span className="text-xl font-serif tracking-[0.2em] uppercase text-white group-hover:text-[#8B1D3B] transition-colors">The Monarch</span>
            </div>
            <div className="flex flex-wrap gap-8 uppercase tracking-widest text-[10px] font-bold text-stone-500">
              {navLinks.map(link => (
                <button key={link.id} onClick={() => { setCurrentView(link.id); window.scrollTo(0, 0); }} className="hover:text-[#8B1D3B] transition-colors cursor-pointer">{link.name}</button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-end text-stone-400 text-xs">
            <div><p className="mb-2">A development by Sterling Properties.</p><p>Sales Gallery: 100 Luxury Avenue, Downtown District</p></div>
            <div className="md:text-right uppercase tracking-widest space-x-6">
              <a href="#" className="hover:text-white transition-colors cursor-pointer">Privacy</a><a href="#" className="hover:text-white transition-colors cursor-pointer">Terms</a><span>&copy; {new Date().getFullYear()} All Rights Reserved.</span>
            </div>
          </div>
        </AnimatedElement>
      </footer>
    </div>
  );
}