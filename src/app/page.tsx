'use client'
import { useEffect, useRef } from 'react';
import createGlobe from 'cobe';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Play, MapPin, Calendar, Clock, ChevronRight, Quote, Heart, CreditCard, User } from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer'; 
import { cn } from './lib/utils';

// --- 1. Globe Component ---
const GlobeHero = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerInteracting = useRef<number | null>(null);
  const lastXRef = useRef<number | null>(null);
  const dragPhiRef = useRef(0);

  useEffect(() => {
    let phi = 0;
    let width = 0;
    const onResize = () => canvasRef.current && (width = canvasRef.current.offsetWidth);
    window.addEventListener('resize', onResize);
    onResize();
    
    if (!canvasRef.current) return;

    const globe = createGlobe(canvasRef.current, {
      devicePixelRatio: 2,
      width: width * 2,
      height: width * 2,
      phi: 0,
      theta: 0.3,
      dark: 0,
      diffuse: 1.2,
      mapSamples: 12000,
      mapBrightness: 2,
      baseColor: [1, 1, 1], 
      markerColor: [0, 0.65, 0.3], 
      glowColor: [0.8, 1, 0.9], 
      opacity: 0.8,
      markers: [{ location: [6.5244, 3.3792], size: 0.1 }],
      onRender: (state) => {
        if (!pointerInteracting.current) phi += 0.003;
        state.phi = phi + dragPhiRef.current;
        state.width = width * 2;
        state.height = width * 2;
      },
    });

    return () => { globe.destroy(); window.removeEventListener('resize', onResize); };
  }, []);

  return (
    <div className="absolute inset-0 z-0 flex items-center justify-center opacity-40 mix-blend-multiply pointer-events-auto">
       <div 
         className="w-full max-w-[600px] md:max-w-[800px] aspect-square cursor-grab active:cursor-grabbing relative"
         onPointerDown={(e) => {
            pointerInteracting.current = e.clientX;
            lastXRef.current = e.clientX;
            document.body.style.cursor = 'grabbing';
         }}
         onPointerUp={() => {
            pointerInteracting.current = null;
            document.body.style.cursor = 'default';
         }}
         onPointerLeave={() => {
            pointerInteracting.current = null;
            lastXRef.current = null;
            document.body.style.cursor = 'default';
         }}
         onPointerEnter={(e) => {
            lastXRef.current = e.clientX;
         }}
         onPointerMove={(e) => {
            if (lastXRef.current === null) {
                lastXRef.current = e.clientX;
                return;
            }
            const dx = e.clientX - lastXRef.current;
            lastXRef.current = e.clientX;
            dragPhiRef.current += dx / 200;
         }}
       >
         <canvas ref={canvasRef} className="w-full h-full opacity-0 animate-fade-in transition-opacity duration-1000" />
       </div>
    </div>
  );
};

// --- 2. Marquee Component ---
const Marquee = () => {
  return (
    <div className="py-4 bg-[#022c22] text-[#F0FDF4] overflow-hidden border-y border-[#00A651]/30">
      <motion.div 
        animate={{ x: [0, -1000] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="flex whitespace-nowrap gap-12"
      >
        {[...Array(4)].map((_, i) => (
            <div key={i} className="flex gap-12 items-center">
                 <span className="text-xs md:text-sm tracking-[0.4em] uppercase font-light opacity-80">Faith • Foundation • Future • Family</span>
                 <span className="w-2 h-2 rounded-full bg-[#00A651]" />
                 <span className="text-xs md:text-sm tracking-[0.4em] uppercase font-light opacity-80">Join The Movement</span>
                 <span className="w-2 h-2 rounded-full bg-[#00AEEF]" />
            </div>
        ))}
      </motion.div>
    </div>
  );
};

// --- 3. Story Section Wrapper (Fixed for Sticky Behavior) ---
const StorySection = ({ children, className, index }: { children: React.ReactNode, className?: string, index: number }) => {
    return (
        <div 
            className={cn(
                "min-h-screen flex flex-col justify-center md:sticky md:top-0 md:shadow-[0_-5px_40px_rgba(0,0,0,0.1)]",
                className
            )}
            style={{ zIndex: index + 10 }}
        >
            {children}
        </div>
    )
}

// --- Main Layout ---

export default function GraceRockChurch() {
    const { scrollY } = useScroll();
    const yHero = useTransform(scrollY, [0, 500], [0, 200]);
    const opacityHero = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    // FIX: Removed 'overflow-x-hidden' from main to fix position:sticky
    <main className="text-[#022c22] selection:bg-[#00A651]/30 selection:text-[#022c22] font-sans relative">
      <Navbar />

      {/* HERO SECTION 
         This scrolls away naturally to reveal the first card 
      */}
      <section className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden pt-20 bg-[#F0FDF4]">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 z-0 pointer-events-none mix-blend-overlay" />
        <GlobeHero />

        <motion.div 
            style={{ y: yHero, opacity: opacityHero }}
            className="relative z-10 text-center px-6 pointer-events-none"
        >
            <div className="overflow-hidden mb-2">
                <motion.p 
                    initial={{ y: 50 }} animate={{ y: 0 }} transition={{ delay: 0.2, duration: 1 }}
                    className="text-xs md:text-sm font-medium tracking-[0.4em] text-[#00A651] uppercase"
                >
                    Est. 2024 • Lagos, Nigeria
                </motion.p>
            </div>

            <div className="relative">
                <motion.h1 
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
                    className="font-serif text-[12vw] md:text-[10vw] leading-[0.85] text-[#022c22] mix-blend-multiply"
                >
                    <span className="block italic font-light text-[8vw]">The</span>
                    <span className="block font-black">GRACE</span>
                </motion.h1>
                
                <motion.h1 
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
                    className="font-serif text-[12vw] md:text-[10vw] leading-[0.85] text-[#022c22]/90 mix-blend-multiply mt-[-1vw]"
                >
                    ROCK
                </motion.h1>

                <motion.h1 
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.7 }}
                    className="font-serif text-[12vw] md:text-[10vw] leading-[0.85] text-[#022c22]/90 mix-blend-multiply mt-[-1vw]"
                >
                    CHURCH
                </motion.h1>
            </div>

            <motion.p 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 1 }}
                className="mt-8 text-stone-500 max-w-md mx-auto leading-relaxed"
            >
                A sanctuary for the modern believer. Where ancient faith meets contemporary life.
            </motion.p>
        </motion.div>

        <motion.div 
             initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}
             className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
            <div className="h-12 w-8 rounded-full border border-stone-300 flex justify-center pt-2">
                <motion.div 
                    animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}
                    className="w-1 h-1 rounded-full bg-[#00A651]" 
                />
            </div>
        </motion.div>
      </section>

      <Marquee />

      {/* SECTION 1: WELCOME (Card 1) */}
      <StorySection index={1} className="bg-white px-6 md:px-12 py-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="relative h-[400px] md:h-[600px] rounded-t-[10rem] md:rounded-t-[15rem] rounded-b-lg overflow-hidden bg-stone-100"
            >
                <div className="absolute inset-0 bg-stone-200 animate-pulse" /> 
                <div className="absolute bottom-8 left-8 bg-white/90 backdrop-blur p-6 rounded-lg max-w-xs shadow-lg">
                    <p className="font-serif text-xl italic text-[#022c22]">"Welcome Home"</p>
                    <p className="text-xs text-stone-500 mt-2 uppercase tracking-wider">Sunday Service: 9:00 AM</p>
                </div>
            </motion.div>

            <div className="space-y-8">
                <span className="text-xs font-bold tracking-[0.3em] text-[#00A651] uppercase">Our Philosophy</span>
                <h2 className="font-serif text-4xl md:text-7xl text-[#022c22] leading-[0.9]">
                    Faith that <br/> <span className="italic text-stone-400">Moves.</span>
                </h2>
                <div className="w-12 h-[1px] bg-[#00A651]/20" />
                <p className="text-stone-600 text-lg leading-relaxed font-light">
                    Grace Rock is not just a building; it is a living ecosystem. Born from a desire to see God's love expressed in tangible ways, we are building a community that is intellectually honest, spiritually vibrant, and socially active.
                </p>
                <button className="text-xs font-bold tracking-widest uppercase border-b border-[#00A651] pb-1 hover:text-[#00A651] transition-colors">
                    Read Our Story
                </button>
            </div>
        </div>
      </StorySection>

      {/* SECTION 2: LATEST SERMON (Card 2) */}
      <StorySection index={2} className="bg-[#F0FDF4] px-4 md:px-12 py-24 overflow-hidden">
         <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#00AEEF]/10 rounded-full blur-[100px] pointer-events-none" />
         
         <div className="max-w-7xl mx-auto w-full">
             <div className="mb-8 md:mb-12 flex items-end justify-between">
                <div>
                   <span className="text-xs font-bold tracking-[0.3em] text-[#00AEEF] uppercase">The Word</span>
                   <h2 className="font-serif text-4xl md:text-5xl text-[#022c22] mt-4">Latest Message</h2>
                </div>
                <button className="hidden md:flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-stone-500 hover:text-[#00A651]">
                    Archive <ArrowRight className="w-4 h-4" />
                </button>
             </div>

             {/* RESPONSIVE FIX: aspect-video for mobile,flex-col layout */}
             <motion.div 
                initial={{ y: 40, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                className="relative w-full aspect-video md:aspect-[21/9] bg-[#022c22] rounded-3xl overflow-hidden shadow-2xl group cursor-pointer flex flex-col justify-end"
             >
                 <div className="absolute inset-0 opacity-60 bg-gradient-to-t md:bg-gradient-to-r from-[#022c22] to-transparent z-10" />
                 <div className="absolute inset-0 bg-stone-800" /> {/* Video Thumbnail Goes Here */}
                 
                 <div className="relative z-20 p-6 md:p-16 w-full">
                     <div className="flex justify-between items-start mb-8 md:mb-0 md:absolute md:top-16 md:left-16 md:right-16">
                         <span className="px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-white text-[10px] font-bold tracking-widest uppercase border border-white/10">
                            Sunday Service
                         </span>
                         <span className="text-white/60 font-mono text-sm">NOV 19, 2025</span>
                     </div>

                     <div className="flex flex-col md:flex-row md:items-end gap-6 md:gap-8">
                         <div className="h-16 w-16 md:h-24 md:w-24 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center group-hover:bg-[#00A651] group-hover:border-[#00A651] transition-all duration-300 flex-shrink-0">
                             <Play className="w-6 h-6 md:w-8 md:h-8 text-white fill-white ml-1" />
                         </div>
                         <div className="mb-2">
                             <h3 className="text-2xl md:text-5xl font-serif text-white italic leading-tight">"The Architecture of Faith"</h3>
                             <p className="text-white/70 mt-2 font-medium">Pastor John Doe</p>
                         </div>
                     </div>
                 </div>
             </motion.div>
         </div>
      </StorySection>

      {/* SECTION 3: UPCOMING EVENTS (Card 3) */}
      <StorySection index={3} className="bg-white px-6 md:px-12 py-24">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-16 w-full">
              <div className="lg:col-span-1">
                  <span className="text-xs font-bold tracking-[0.3em] text-[#00A651] uppercase">Calendar</span>
                  <h2 className="font-serif text-4xl text-[#022c22] mt-4 mb-6">Upcoming <br/> Gatherings</h2>
                  <p className="text-stone-500 mb-8 leading-relaxed">
                      We believe life happens in circles, not just rows. Join us for fellowship, learning, and community impact.
                  </p>
                  <button className="px-8 py-4 bg-[#022c22] text-white text-xs font-bold tracking-widest uppercase rounded-full hover:bg-[#00A651] transition-colors">
                      Full Calendar
                  </button>
              </div>

              <div className="lg:col-span-2 grid gap-4">
                  {[
                      { day: "24", month: "NOV", title: "Worship Night: Deep Calls", time: "6:00 PM", loc: "Main Auditorium" },
                      { day: "27", month: "NOV", title: "Community Outreach", time: "10:00 AM", loc: "Agege Center" },
                      { day: "01", month: "DEC", title: "First Sunday Communion", time: "9:00 AM", loc: "Main Auditorium" }
                  ].map((event, i) => (
                      <motion.div 
                        key={i}
                        initial={{ x: 50, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-center gap-6 p-6 rounded-2xl bg-[#F0FDF4] hover:bg-[#F0FDF4]/80 transition-colors border border-transparent hover:border-[#00A651]/20 group cursor-pointer"
                      >
                          <div className="flex-shrink-0 w-20 h-20 bg-white rounded-xl flex flex-col items-center justify-center border border-[#00A651]/10 shadow-sm">
                              <span className="text-xs font-bold text-[#00A651] uppercase tracking-wider">{event.month}</span>
                              <span className="text-2xl font-serif font-bold text-[#022c22]">{event.day}</span>
                          </div>
                          <div className="flex-grow">
                              <h3 className="text-xl font-bold text-[#022c22] group-hover:text-[#00A651] transition-colors">{event.title}</h3>
                              <div className="flex gap-4 mt-2 text-xs font-medium text-stone-500 uppercase tracking-wide">
                                  <span className="flex items-center gap-1"><Clock className="w-3 h-3"/> {event.time}</span>
                                  <span className="flex items-center gap-1"><MapPin className="w-3 h-3"/> {event.loc}</span>
                              </div>
                          </div>
                          <div className="hidden md:block">
                              <div className="w-10 h-10 rounded-full border border-stone-200 flex items-center justify-center group-hover:bg-[#00A651] group-hover:border-[#00A651] transition-all">
                                  <ChevronRight className="w-5 h-5 text-stone-400 group-hover:text-white" />
                              </div>
                          </div>
                      </motion.div>
                  ))}
              </div>
          </div>
      </StorySection>

      {/* SECTION 4: LEADERSHIP (Card 4) */}
      <StorySection index={4} className="bg-[#F5F5F4] px-6 md:px-12 py-24">
        <div className="max-w-7xl mx-auto w-full">
            <div className="text-center mb-16">
                <span className="text-xs font-bold tracking-[0.3em] text-[#00A651] uppercase">Leadership</span>
                <h2 className="font-serif text-4xl md:text-5xl text-[#022c22] mt-4">Shepherds of the House</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                    { name: "Pastor John Doe", role: "Senior Pastor", image: "/api/placeholder/400/500" },
                    { name: "Pastor Jane Doe", role: "Co-Pastor", image: "/api/placeholder/400/501" },
                    { name: "Rev. Michael Smith", role: "Associate Pastor", image: "/api/placeholder/400/502" }
                ].map((leader, i) => (
                    <motion.div 
                        key={i}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="group relative"
                    >
                        <div className="relative h-[450px] w-full overflow-hidden rounded-2xl bg-stone-200">
                             <div className="absolute inset-0 bg-stone-300 animate-pulse" /> 
                             <div className="absolute inset-0 bg-gradient-to-t from-[#022c22] to-transparent opacity-0 group-hover:opacity-80 transition-opacity duration-500" />
                        </div>
                        <div className="mt-6 text-center">
                            <h3 className="text-xl font-serif font-bold text-[#022c22]">{leader.name}</h3>
                            <p className="text-xs text-stone-500 uppercase tracking-widest mt-1">{leader.role}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
      </StorySection>

      {/* SECTION 5: TESTIMONIALS (Card 5) */}
      <StorySection index={5} className="bg-[#022c22] text-white px-6 py-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none" />
        <div className="max-w-5xl mx-auto relative z-10 w-full">
            <div className="text-center mb-16">
                <Quote className="w-12 h-12 text-[#00A651] mx-auto mb-6 opacity-80" />
                <h2 className="font-serif text-4xl md:text-5xl italic">Voices of Grace</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <motion.div 
                    whileHover={{ y: -5 }}
                    className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm"
                >
                    <p className="text-lg text-stone-300 leading-relaxed italic">"I walked in looking for a place to sit, but I found a family to stand with. Grace Rock has completely transformed how I view community and faith."</p>
                    <div className="mt-8 flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-[#00A651] flex items-center justify-center text-xs font-bold">OA</div>
                        <div>
                            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Oluwaseun A.</h4>
                            <p className="text-xs text-stone-500">Member since 2023</p>
                        </div>
                    </div>
                </motion.div>
                <motion.div 
                    whileHover={{ y: -5 }}
                    className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm"
                >
                    <p className="text-lg text-stone-300 leading-relaxed italic">"The teaching here is profound yet practical. It's not just about Sunday morning; it's about equipping us for Monday morning."</p>
                    <div className="mt-8 flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-[#00AEEF] flex items-center justify-center text-xs font-bold">CN</div>
                        <div>
                            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Chidinma N.</h4>
                            <p className="text-xs text-stone-500">Volunteer Lead</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
      </StorySection>

      {/* SECTION 6: MINISTRIES (Card 6) */}
      <StorySection index={6} className="bg-[#F0FDF4] px-6 md:px-12 py-24">
        <div className="max-w-7xl mx-auto w-full">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16">
                <div>
                    <span className="text-xs font-bold tracking-[0.3em] text-[#00A651] uppercase">Connect</span>
                    <h2 className="font-serif text-4xl md:text-5xl text-[#022c22] mt-4">Find Your People</h2>
                </div>
                <button className="hidden md:block text-xs font-bold tracking-widest uppercase border-b border-stone-300 pb-1">View All Ministries</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    { title: "Grace Kids", subtitle: "Next Gen", color: "bg-emerald-100" },
                    { title: "Worship", subtitle: "Creative Arts", color: "bg-stone-200" },
                    { title: "Outreach", subtitle: "Community Impact", color: "bg-cyan-100" }
                ].map((item, i) => (
                    <motion.div 
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        whileHover={{ y: -10 }}
                        className="group cursor-pointer relative h-[400px] rounded-2xl overflow-hidden bg-white shadow-sm"
                    >
                        <div className={`absolute inset-0 ${item.color} opacity-20 group-hover:opacity-30 transition-opacity`} />
                        <div className="absolute inset-4 rounded-xl bg-stone-100 overflow-hidden">
                             <div className="w-full h-full opacity-0 group-hover:scale-110 transition-transform duration-700 bg-cover bg-center" style={{ backgroundImage: `url('/api/placeholder/400/600')`}}/>
                        </div>
                        
                        <div className="absolute bottom-0 left-0 w-full p-8 bg-white/80 backdrop-blur-md translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                            <p className="text-[10px] tracking-widest uppercase text-stone-500 mb-1">{item.subtitle}</p>
                            <div className="flex justify-between items-center">
                                <h3 className="font-serif text-2xl text-[#022c22]">{item.title}</h3>
                                <ArrowRight className="w-4 h-4 text-[#00A651] -translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all" />
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
      </StorySection>

      {/* SECTION 7: GIVING (Card 7) */}
      <StorySection index={7} className="bg-white px-6 md:px-12 py-24">
          <div className="max-w-7xl mx-auto rounded-[3rem] bg-[#022c22] overflow-hidden text-white relative w-full">
              <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#00A651] rounded-full blur-[150px] opacity-20 pointer-events-none" />
              <div className="grid grid-cols-1 md:grid-cols-2">
                  <div className="p-12 md:p-20 flex flex-col justify-center">
                      <span className="text-xs font-bold tracking-[0.3em] text-[#00A651] uppercase mb-6">Partner With Us</span>
                      <h2 className="font-serif text-4xl md:text-6xl mb-6 leading-tight">Generosity Changes Everything.</h2>
                      <p className="text-stone-300 text-lg mb-8 max-w-md">Your giving helps us continue our mission of reaching the lost and serving our community in Lagos and beyond.</p>
                      
                      <div className="flex gap-4">
                          <button className="px-8 py-4 bg-[#00A651] text-white text-xs font-bold tracking-widest uppercase rounded-full hover:bg-[#00A651]/90 transition-colors shadow-lg shadow-[#00A651]/30">
                              Give Online
                          </button>
                          <button className="px-8 py-4 border border-white/20 text-white text-xs font-bold tracking-widest uppercase rounded-full hover:bg-white/10 transition-colors">
                              Other Ways
                          </button>
                      </div>
                  </div>
                  <div className="bg-[#033a2d] p-12 md:p-20 flex flex-col justify-center border-l border-white/5">
                        <div className="grid grid-cols-1 gap-8">
                            <div className="flex items-start gap-4">
                                <div className="p-3 rounded-full bg-white/5 text-[#00AEEF]"><Heart className="w-6 h-6"/></div>
                                <div>
                                    <h4 className="font-bold text-lg">Community Care</h4>
                                    <p className="text-sm text-stone-400 mt-1">Supporting families in need through our food bank and welfare initiatives.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="p-3 rounded-full bg-white/5 text-[#00AEEF]"><User className="w-6 h-6"/></div>
                                <div>
                                    <h4 className="font-bold text-lg">Youth Development</h4>
                                    <p className="text-sm text-stone-400 mt-1">Scholarships and skill acquisition programs for the next generation.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="p-3 rounded-full bg-white/5 text-[#00AEEF]"><CreditCard className="w-6 h-6"/></div>
                                <div>
                                    <h4 className="font-bold text-lg">Secure Giving</h4>
                                    <p className="text-sm text-stone-400 mt-1">All transactions are encrypted and secure. Manage your recurring gifts easily.</p>
                                </div>
                            </div>
                        </div>
                  </div>
              </div>
          </div>
      </StorySection>

      {/* Footer (Last Card) */}
      <div className="md:min-h-screen md:flex md:flex-col md:justify-end md:sticky md:top-0 z-50 pointer-events-none">
        <div className="pointer-events-auto w-full bg-white">
            <Footer />
        </div>
      </div>
      
    </main>
  );
}