'use client'
import { useState, useEffect } from 'react';
import { motion, useScroll, AnimatePresence } from 'framer-motion';
import { ArrowRight, Menu, X, ChevronDown } from 'lucide-react';
import Link from 'next/link'; // Import Next.js Link
import { cn } from '../lib/utils'; // Adjust path as needed

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredTab, setHoveredTab] = useState<string | null>(null);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const { scrollY } = useScroll();

  useEffect(() => {
    return scrollY.onChange((latest) => setIsScrolled(latest > 50));
  }, [scrollY]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [mobileMenuOpen]);

  const navItems = [
    { 
      label: 'About', 
      id: 'about',
      path: '/about', // Base path for About
      hasDropdown: true,
      subItems: ['Profile', 'History', 'Mission Statement', 'Vision Statement', 'Core Values'] 
    },
    { label: 'Ministries', id: 'ministries', path: '/#ministries' }, // Absolute path to Home
    { label: 'Gallery', id: 'gallery', path: '/gallery' }, // Replaced Sermons
    { label: 'Giving', id: 'giving', path: '/#giving' }
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-6 pointer-events-none"
      >
        <motion.div
          layout
          initial={{ width: "90%", borderRadius: "2rem" }}
          animate={{
            width: isScrolled ? "auto" : "90%",
            y: isScrolled ? 10 : 0,
          }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className={cn(
            "pointer-events-auto flex items-center justify-between px-6 py-3 border transition-all duration-500",
            isScrolled
              ? "bg-white/80 backdrop-blur-xl border-emerald-900/10 shadow-lg rounded-full gap-4 md:gap-8"
              : "bg-transparent border-transparent gap-0"
          )}
        >
          {/* LOGO SECTION */}
          <Link href="/" className="flex items-center gap-3 relative z-50 group">
             <motion.div 
               className="relative h-10 w-10 overflow-hidden rounded-full bg-white shadow-sm ring-1 ring-emerald-100 group-hover:scale-110 transition-transform duration-300"
             >
                <img src="/church-logo.jpg" alt="Grace Rock Logo" className="h-full w-full object-cover"/>
             </motion.div>

             <span className={cn(
               "font-serif font-bold tracking-wider text-sm transition-all duration-500",
               mobileMenuOpen ? "text-white delay-300" : "text-[#022c22]",
               !mobileMenuOpen && !isScrolled ? "text-lg mix-blend-multiply" : ""
             )}>
               GRACE ROCK
             </span>
          </Link>
          
          {/* DESKTOP LINKS */}
          <div className="hidden md:flex items-center bg-white/40 rounded-full px-1 p-1 border border-white/20 backdrop-blur-sm" onMouseLeave={() => setHoveredTab(null)}>
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setHoveredTab(item.label)}
              >
                <Link
                  href={item.hasDropdown ? '/about' : item.path} // Link About to main page, others to anchors
                  className="relative px-5 py-2 text-[11px] font-bold tracking-[0.15em] text-stone-500 uppercase transition-colors hover:text-[#00A651] flex items-center gap-1 cursor-pointer"
                >
                  {hoveredTab === item.label && (
                    <motion.div
                      layoutId="nav-pill"
                      className="absolute inset-0 bg-white rounded-full shadow-sm z-0"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  <span className="relative z-10 mix-blend-multiply flex items-center gap-1">
                      {item.label}
                      {item.hasDropdown && (
                          <ChevronDown className={cn("w-3 h-3 transition-transform duration-300", hoveredTab === item.label ? "rotate-180" : "rotate-0")} />
                      )}
                  </span>
                </Link>

                {/* DESKTOP DROPDOWN */}
                {item.hasDropdown && (
                    <AnimatePresence>
                        {hoveredTab === item.label && (
                            <motion.div
                                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                transition={{ duration: 0.2 }}
                                className="absolute top-full left-0 mt-2 w-48 bg-white/90 backdrop-blur-xl border border-emerald-900/10 rounded-2xl shadow-xl overflow-hidden p-2 z-50"
                            >
                                <div className="flex flex-col gap-1">
                                    {item.subItems?.map((sub) => (
                                        <Link 
                                            key={sub} 
                                            // Navigate to /about page AND specific section ID
                                            href={`/about#${sub.toLowerCase().replace(/\s+/g, '-')}`}
                                            className="px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-stone-500 hover:bg-[#F0FDF4] hover:text-[#00A651] rounded-xl transition-colors text-left"
                                        >
                                            {sub}
                                        </Link>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                )}
              </div>
            ))}
          </div>
          
          {/* ACTION BUTTONS */}
          <div className="flex items-center gap-4">
              <Link href="/#giving">
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={cn(
                    "hidden md:flex text-white rounded-full font-bold tracking-widest uppercase items-center gap-2 transition-all bg-gradient-to-r from-[#00A651] to-[#00AEEF]",
                    isScrolled ? "px-5 py-2.5 text-[10px]" : "px-8 py-3 text-xs shadow-xl shadow-emerald-500/20"
                    )}
                >
                    Visit <span className={isScrolled ? "hidden" : "inline"}>Us</span> 
                    <ArrowRight className="w-3 h-3" />
                </motion.button>
              </Link>

              {/* MOBILE HAMBURGER */}
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden relative z-50 w-10 h-10 rounded-full bg-[#022c22] text-white flex items-center justify-center shadow-lg"
              >
                 <AnimatePresence mode='wait'>
                    {mobileMenuOpen ? (
                        <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
                            <X className="w-5 h-5" />
                        </motion.div>
                    ) : (
                        <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
                            <Menu className="w-5 h-5" />
                        </motion.div>
                    )}
                 </AnimatePresence>
              </button>
          </div>

        </motion.div>
      </motion.nav>

      {/* FULL SCREEN MOBILE MENU OVERLAY */}
      <AnimatePresence>
        {mobileMenuOpen && (
            <motion.div
                initial={{ y: "-100%" }}
                animate={{ y: "0%" }}
                exit={{ y: "-100%" }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} 
                className="fixed inset-0 z-40 bg-[#022c22] text-[#F0FDF4] flex flex-col justify-between pt-28 pb-12 px-8 md:hidden overflow-y-auto"
            >
                {/* Background Pattern */}
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 z-0 pointer-events-none" />
                <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-[#00A651] rounded-full blur-[150px] opacity-20 pointer-events-none" />

                {/* Mobile Navigation Links */}
                <div className="flex flex-col gap-6 relative z-10">
                    {navItems.map((item, i) => (
                        <div key={item.label}>
                            {/* Main Item */}
                            <motion.div 
                                initial={{ y: 50, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.3 + (i * 0.1), duration: 0.5, ease: "easeOut" }}
                                className="flex flex-col"
                            >
                                <button 
                                    onClick={() => {
                                        if (item.hasDropdown) {
                                            setMobileAboutOpen(!mobileAboutOpen);
                                        } else {
                                            setMobileMenuOpen(false);
                                            // Using window.location ensures full navigation if Link doesn't trigger from inside a handler easily
                                            // But strictly using Link is better for SPA feel. 
                                            // Here we keep button logic for accordion, Link for direct pages.
                                        }
                                    }}
                                    className="font-serif text-5xl italic font-light hover:text-[#00A651] transition-colors flex items-center justify-between group w-full text-left"
                                >
                                    <div className="flex items-center gap-4">
                                        <span className="text-xs font-sans font-bold tracking-widest opacity-30 mt-2 group-hover:text-[#00A651]">0{i+1}</span>
                                        {/* If no dropdown, wrap text in Link, otherwise just text trigger */}
                                        {!item.hasDropdown ? (
                                            <Link href={item.path} onClick={() => setMobileMenuOpen(false)}>
                                                {item.label}
                                            </Link>
                                        ) : (
                                            <span>{item.label}</span>
                                        )}
                                    </div>
                                    {item.hasDropdown && (
                                        <ChevronDown className={cn("w-6 h-6 opacity-50 transition-transform duration-300", mobileAboutOpen ? "rotate-180" : "rotate-0")} />
                                    )}
                                </button>

                                {/* Mobile Accordion for Subitems */}
                                <AnimatePresence>
                                    {item.hasDropdown && mobileAboutOpen && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            className="overflow-hidden pl-12 flex flex-col gap-4 pt-4 border-l border-white/10 ml-2"
                                        >
                                            {item.subItems?.map((sub) => (
                                                <Link 
                                                    key={sub}
                                                    href={`/about#${sub.toLowerCase().replace(/\s+/g, '-')}`}
                                                    onClick={() => setMobileMenuOpen(false)}
                                                    className="text-lg font-light text-stone-400 hover:text-[#00A651] transition-colors"
                                                >
                                                    {sub}
                                                </Link>
                                            ))}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        </div>
                    ))}
                </div>

                {/* Footer Info */}
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="relative z-10 border-t border-white/10 pt-8 space-y-6 mt-8"
                >
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#00A651] mb-2">Service</h4>
                            <p className="text-sm text-stone-300 font-light">Sundays @ 9:00 AM</p>
                            <p className="text-sm text-stone-300 font-light">Wednesdays @ 6:00 PM</p>
                        </div>
                        <div>
                            <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#00A651] mb-2">Location</h4>
                            <p className="text-sm text-stone-300 font-light">12 Grace Avenue,</p>
                            <p className="text-sm text-stone-300 font-light">Agege, Lagos</p>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}