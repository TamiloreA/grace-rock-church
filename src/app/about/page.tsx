'use client'
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Target, Lightbulb, Heart, Shield, Users, Sparkles, Quote } from 'lucide-react';
import Navbar from '../components/Navbar'; 
import Footer from '../components/Footer';

// --- Components ---

// 1. Core Value Card
const ValueCard = ({ icon: Icon, title, desc, delay }: { icon: any, title: string, desc: string, delay: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.5 }}
    viewport={{ once: true }}
    className="group p-8 rounded-3xl bg-white border border-stone-100 shadow-sm hover:shadow-xl hover:border-emerald-100 transition-all duration-300"
  >
    <div className="w-12 h-12 rounded-full bg-[#F0FDF4] flex items-center justify-center text-[#00A651] mb-6 group-hover:scale-110 transition-transform">
      <Icon className="w-6 h-6" />
    </div>
    <h3 className="font-serif text-2xl text-[#022c22] mb-3">{title}</h3>
    <p className="text-stone-500 leading-relaxed text-sm">{desc}</p>
  </motion.div>
);

// 2. Timeline Item
const TimelineItem = ({ year, title, desc }: { year: string, title: string, desc: string }) => (
  <div className="relative pl-12 md:pl-0 md:grid md:grid-cols-5 md:gap-16 items-center">
    {/* Year (Left on Desktop) */}
    <div className="md:col-span-1 md:text-right mb-2 md:mb-0">
      <span className="text-3xl font-serif font-bold text-[#00A651]">{year}</span>
    </div>
    
    {/* Dot & Line */}
    <div className="absolute left-0 md:left-auto md:relative md:col-span-1 flex justify-center h-full">
        <div className="absolute top-2 w-3 h-3 rounded-full bg-[#022c22] ring-4 ring-white" />
        <div className="w-px h-full bg-stone-200" />
    </div>

    {/* Content (Right on Desktop) */}
    <div className="md:col-span-3 pb-12">
      <h4 className="text-xl font-bold text-[#022c22] mb-2">{title}</h4>
      <p className="text-stone-500 leading-relaxed">{desc}</p>
    </div>
  </div>
);

// --- Main Page ---

export default function AboutPage() {
  const containerRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  const yParallax = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <main ref={containerRef} className="min-h-screen bg-[#FAFAF9] text-[#022c22] selection:bg-[#00A651]/30 font-sans">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative h-[80vh] flex flex-col items-center justify-center overflow-hidden bg-[#022c22] text-white">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 pointer-events-none mix-blend-overlay" />
        {/* Abstract Green Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#00A651] rounded-full blur-[180px] opacity-20" />
        
        <div className="relative z-10 text-center px-6">
            <motion.p 
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                className="text-xs font-bold tracking-[0.3em] text-[#00A651] uppercase mb-6"
            >
                Who We Are
            </motion.p>
            <motion.h1 
                initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.8 }}
                className="font-serif text-5xl md:text-8xl leading-tight"
            >
                The Heart of <br/> <span className="italic text-stone-400">The House.</span>
            </motion.h1>
        </div>
      </section>

      {/* 1. PROFILE SECTION (ID: #profile) */}
      <section id="profile" className="scroll-mt-32 py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Image Side */}
            <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative aspect-[3/4] rounded-[2rem] overflow-hidden bg-stone-200"
            >
                {/* Replace with Pastor's Image */}
                <div className="absolute inset-0 bg-stone-300 animate-pulse" /> 
                <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-[#022c22]/80 to-transparent text-white">
                    <h3 className="font-serif text-2xl">Pastor John & Jane Doe</h3>
                    <p className="text-sm tracking-widest uppercase opacity-80">Lead Pastors</p>
                </div>
            </motion.div>

            {/* Text Side */}
            <div className="space-y-8">
                <h2 className="font-serif text-4xl md:text-6xl text-[#022c22]">
                    Grace Rock <br/> <span className="text-[#00A651]">Profile</span>
                </h2>
                <div className="w-20 h-1 bg-[#00A651]" />
                <p className="text-lg text-stone-600 leading-relaxed">
                    Grace Rock Church is an apostolic center located in the heart of Agege, Lagos. We are not just a denomination; we are a movement of grace, called to restore dignity to humanity through the revelation of Christ.
                </p>
                <p className="text-lg text-stone-600 leading-relaxed">
                    Founded on the principles of unadulterated truth and fervent worship, we are a home for the broken, a training ground for the called, and a launching pad for world changers.
                </p>
                
                <div className="p-6 bg-[#F0FDF4] rounded-2xl border border-[#00A651]/20">
                    <Quote className="w-8 h-8 text-[#00A651] mb-4 opacity-50" />
                    <p className="font-serif italic text-xl text-[#022c22]">
                        "We are building a church that looks like heaven and feels like home."
                    </p>
                </div>
            </div>
        </div>
      </section>

      {/* 2. HISTORY SECTION (ID: #history) */}
      <section id="history" className="scroll-mt-32 py-24 px-6 md:px-12 bg-white relative overflow-hidden">
        <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
                <span className="text-xs font-bold tracking-[0.3em] text-[#00A651] uppercase">Our Journey</span>
                <h2 className="font-serif text-4xl md:text-5xl text-[#022c22] mt-4">How It Started</h2>
            </div>

            <div className="relative">
                <TimelineItem 
                    year="2024" 
                    title="The Inception" 
                    desc="Grace Rock began as a small prayer fellowship in a living room in Agege with just 7 members hungry for a move of God." 
                />
                <TimelineItem 
                    year="2024" 
                    title="First Public Service" 
                    desc="We launched our first public service at the Community Hall. Over 50 people gave their lives to Christ on day one." 
                />
                <TimelineItem 
                    year="2025" 
                    title="The Expansion" 
                    desc="God opened the door for our permanent facility. We launched Grace Kids and our Community Outreach arm." 
                />
            </div>
        </div>
      </section>

      {/* 3. MISSION & VISION (IDs: #mission-statement, #vision-statement) */}
      <section className="py-24 px-6 md:px-12 bg-[#022c22] text-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
            
            {/* MISSION */}
            <motion.div 
                id="mission-statement" 
                className="scroll-mt-32 p-10 rounded-[2.5rem] bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors"
            >
                <Target className="w-12 h-12 text-[#00A651] mb-6" />
                <h2 className="font-serif text-3xl md:text-4xl mb-6">Mission Statement</h2>
                <p className="text-stone-300 text-lg leading-relaxed">
                    To raise a generation of believers who are spiritually vibrant, intellectually sound, and socially relevant, taking the culture of the Kingdom into every sphere of influence.
                </p>
            </motion.div>

            {/* VISION */}
            <motion.div 
                id="vision-statement" 
                className="scroll-mt-32 p-10 rounded-[2.5rem] bg-gradient-to-br from-[#00A651] to-[#008f45] text-white shadow-2xl"
            >
                <Lightbulb className="w-12 h-12 text-white mb-6" />
                <h2 className="font-serif text-3xl md:text-4xl mb-6">Vision Statement</h2>
                <p className="text-white/90 text-lg leading-relaxed">
                    To see the glory of God cover the earth as the waters cover the sea, starting from our community and extending to the nations.
                </p>
            </motion.div>

        </div>
      </section>

      {/* 4. CORE VALUES (ID: #core-values) */}
      <section id="core-values" className="scroll-mt-32 py-24 px-6 md:px-12 bg-[#F0FDF4]">
        <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
                <span className="text-xs font-bold tracking-[0.3em] text-[#00A651] uppercase">The Code</span>
                <h2 className="font-serif text-4xl md:text-5xl text-[#022c22] mt-4">Core Values</h2>
                <p className="text-stone-500 mt-4 max-w-lg mx-auto">
                    These are the pillars that hold up our house. We don't just teach them; we live them.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <ValueCard 
                    icon={Heart}
                    title="Love"
                    desc="We love God passionately and love people purposefully. People are our priority."
                    delay={0.1}
                />
                <ValueCard 
                    icon={Shield}
                    title="Integrity"
                    desc="We are who we say we are. We value character over gifting and truth over trend."
                    delay={0.2}
                />
                <ValueCard 
                    icon={Sparkles}
                    title="Excellence"
                    desc="We bring our best because our God deserves the best. Excellence is worship."
                    delay={0.3}
                />
                <ValueCard 
                    icon={Users}
                    title="Family"
                    desc="We are not just an organization; we are a family. We serve, grow, and do life together."
                    delay={0.4}
                />
            </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-24 px-6 text-center">
        <h2 className="font-serif text-4xl md:text-5xl text-[#022c22] mb-8">Ready to call this home?</h2>
        <button className="px-10 py-4 bg-[#022c22] text-white text-xs font-bold tracking-widest uppercase rounded-full hover:bg-[#00A651] transition-colors shadow-lg">
            Plan Your Visit
        </button>
      </section>

      <Footer />
    </main>
  );
}