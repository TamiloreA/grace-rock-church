'use client'
import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="bg-white pt-24 pb-12 px-6 md:px-12 border-t border-stone-100">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-24">
          <div className="col-span-1 md:col-span-2">
            <h3 className="font-serif text-2xl text-[#022c22] mb-6">Stay Connected</h3>
            <div className="flex gap-0 border-b border-stone-200 pb-2 max-w-md">
              <input type="email" placeholder="Email Address" className="bg-transparent w-full outline-none text-stone-600 placeholder:text-stone-300" />
              <button className="text-xs font-bold tracking-widest uppercase text-[#00A651]">Subscribe</button>
            </div>
          </div>
          <div>
            <h4 className="text-xs font-bold tracking-widest uppercase text-stone-400 mb-6">Sitemap</h4>
            <ul className="space-y-4 text-sm text-stone-600 font-medium">
              <li><a href="#" className="hover:text-[#00A651]">Our Story</a></li>
              <li><a href="#" className="hover:text-[#00A651]">Ministries</a></li>
              <li><a href="#" className="hover:text-[#00A651]">Events</a></li>
              <li><a href="#" className="hover:text-[#00A651]">Give</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-bold tracking-widest uppercase text-stone-400 mb-6">Visit</h4>
            <address className="not-italic text-sm text-stone-600 font-medium leading-relaxed">
              12 Grace Avenue,<br />
              Agege, Lagos,<br />
              Nigeria
            </address>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center border-t border-stone-100 pt-12">
          <h1 className="font-serif text-[12vw] leading-none text-stone-100 select-none">GRACE ROCK</h1>
          <div className="flex gap-8 text-[10px] uppercase tracking-widest text-stone-400 mt-[-2vw]">
            <span>© 2024 Grace Rock Church</span>
            <span>Privacy Policy</span>
          </div>
        </div>
      </div>
    </footer>
  );
}