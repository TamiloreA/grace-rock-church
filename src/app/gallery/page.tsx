'use client'
import { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Filter, Maximize2, ArrowUpRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { cn } from '../lib/utils';

// --- Dummy Data for Gallery ---
const CATEGORIES = ["All", "Sunday Service", "Outreach", "Grace Kids", "Worship"];

const GALLERY_ITEMS = [
  { id: 1, category: "Sunday Service", title: "The Altar Call", size: "tall", image: "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?q=80&w=1000&auto=format&fit=crop" },
  { id: 2, category: "Worship", title: "Deep Calls", size: "wide", image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?q=80&w=1000&auto=format&fit=crop" },
  { id: 3, category: "Grace Kids", title: "Next Gen Rising", size: "small", image: "https://images.unsplash.com/photo-1489710437720-ebb67ec84dd2?q=80&w=1000&auto=format&fit=crop" },
  { id: 4, category: "Outreach", title: "Agege Food Drive", size: "tall", image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=1000&auto=format&fit=crop" },
  { id: 5, category: "Sunday Service", title: "Communion", size: "small", image: "https://images.unsplash.com/photo-1544427920-c49ccfb85579?q=80&w=1000&auto=format&fit=crop" },
  { id: 6, category: "Community", title: "Men's Fellowship", size: "wide", image: "https://images.unsplash.com/photo-1529070538774-1843cb3265df?q=80&w=1000&auto=format&fit=crop" },
  { id: 7, category: "Worship", title: "Night of Songs", size: "tall", image: "https://images.unsplash.com/photo-1525203135335-74d272fc8d9c?q=80&w=1000&auto=format&fit=crop" },
  { id: 8, category: "Outreach", title: "Medical Fair", size: "wide", image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1000&auto=format&fit=crop" },
  { id: 9, category: "Grace Kids", title: "Bible Study", size: "small", image: "https://images.unsplash.com/photo-1606092195730-5d7b9af1ef4d?q=80&w=1000&auto=format&fit=crop" },
];

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll();
  
  // Parallax for the hero text
  const yHero = useTransform(scrollYProgress, [0, 0.5], [0, 100]);
  const opacityHero = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  const filteredItems = activeFilter === "All" 
    ? GALLERY_ITEMS 
    : GALLERY_ITEMS.filter(item => item.category === activeFilter);

  return (
    <main className="min-h-screen bg-[#FAFAF9] text-[#022c22] selection:bg-[#00A651]/30 font-sans">
      <Navbar />

      {/* --- HERO SECTION --- */}
      <section className="relative h-[60vh] md:h-[70vh] flex flex-col items-center justify-center overflow-hidden bg-white">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none mix-blend-multiply" />
        
        {/* Abstract Background Elements */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#00AEEF]/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#00A651]/10 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2" />

        <motion.div 
            style={{ y: yHero, opacity: opacityHero }}
            className="relative z-10 text-center px-6"
        >
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1 }}
                className="mb-6 inline-flex items-center gap-2 px-4 py-1 rounded-full border border-[#00A651]/20 bg-[#F0FDF4] text-[#00A651] text-xs font-bold tracking-widest uppercase"
            >
                <Filter className="w-3 h-3" />
                Visual Archive
            </motion.div>
            
            <h1 className="font-serif text-6xl md:text-9xl text-[#022c22] leading-[0.85]">
                CAPTURED <br /> 
                <span className="italic text-[#00A651] opacity-80">GRACE</span>
            </h1>
            
            <p className="mt-8 text-stone-500 max-w-lg mx-auto text-lg font-light leading-relaxed">
                A glimpse into the life, worship, and community of Grace Rock. Every photo tells a story of faith in motion.
            </p>
        </motion.div>
      </section>

      {/* --- GALLERY SECTION --- */}
      <section className="py-12 px-4 md:px-12 max-w-[1600px] mx-auto min-h-screen">
        
        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-16 sticky top-24 z-30 py-4 bg-[#FAFAF9]/80 backdrop-blur-md w-fit mx-auto rounded-full px-2 border border-transparent">
            {CATEGORIES.map((cat) => (
                <button
                    key={cat}
                    onClick={() => setActiveFilter(cat)}
                    className={cn(
                        "px-6 py-2 rounded-full text-xs font-bold tracking-widest uppercase transition-all duration-300 border",
                        activeFilter === cat 
                            ? "bg-[#022c22] text-white border-[#022c22] shadow-lg" 
                            : "bg-white text-stone-500 border-stone-200 hover:border-[#00A651] hover:text-[#00A651]"
                    )}
                >
                    {cat}
                </button>
            ))}
        </div>

        {/* The Grid */}
        <motion.div 
            layout 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[300px]"
        >
            <AnimatePresence mode='popLayout'>
                {filteredItems.map((item) => (
                    <motion.div
                        layout
                        key={item.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.4 }}
                        className={cn(
                            "group relative rounded-3xl overflow-hidden bg-stone-200 cursor-zoom-in",
                            // Bento Grid Logic
                            item.size === "tall" ? "md:row-span-2" : "",
                            item.size === "wide" ? "md:col-span-2" : "",
                        )}
                    >
                        {/* Image */}
                        <img 
                            src={item.image} 
                            alt={item.title} 
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        
                        {/* Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#022c22]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                            <span className="text-[#00AEEF] text-xs font-bold tracking-widest uppercase mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                                {item.category}
                            </span>
                            <div className="flex justify-between items-end translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100">
                                <h3 className="text-white font-serif text-2xl">{item.title}</h3>
                                <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
                                    <ArrowUpRight className="w-5 h-5" />
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </AnimatePresence>
        </motion.div>

        {/* Load More Button (Visual Only) */}
        <div className="mt-24 text-center">
            <button className="group inline-flex items-center gap-2 px-8 py-4 bg-white border border-stone-200 text-[#022c22] rounded-full text-xs font-bold tracking-widest uppercase hover:bg-[#022c22] hover:text-white hover:border-[#022c22] transition-all duration-300">
                Load More Memories
                <Maximize2 className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300" />
            </button>
        </div>

      </section>

      <Footer />
    </main>
  );
}