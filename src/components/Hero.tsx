import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight, ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background with gritty overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=2000" 
          alt="Rugby background"
          className="w-full h-full object-cover opacity-30 mix-blend-multiply grayscale"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent" />
        <div className="absolute inset-0 gritty-overlay opacity-50" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex flex-col justify-end h-full min-h-screen">
        <div className="max-w-4xl pb-12 md:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block text-rugby-gold font-black uppercase text-sm tracking-[0.4em] mb-4">
              EDITORIAL SELECTION
            </span>
            <h1 className="text-7xl sm:text-8xl md:text-9xl mb-8 leading-[0.82] text-white uppercase italic">
              GEAR THAT <br />
              WINS <span className="text-rugby-red">COLLISIONS.</span>
            </h1>
            <p className="text-lg sm:text-xl text-white/60 mb-10 max-w-xl font-medium leading-relaxed">
              The best rugby products, boots, gym gear, recovery tools, and fan merch picked by Rugby Rush. Built for the club player, the weekend warrior, and the die-hard fan.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-rugby-gold text-black group flex items-center justify-center gap-2 px-8 py-5 text-lg font-black uppercase tracking-tighter hover:bg-white transition-all transform hover:scale-105 active:scale-95">
                Shop Rugby Essentials
                <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </button>
              <button className="border-2 border-white/20 text-white flex items-center justify-center gap-2 px-8 py-5 text-lg font-black uppercase tracking-tighter hover:bg-white/10 transition-all">
                Latest Rugby Deals
                <ArrowRight className="w-5 h-5 text-rugby-gold" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative side element */}
      <div className="hidden lg:block absolute right-0 bottom-0 top-0 w-1/4 pointer-events-none opacity-10">
        <div className="h-full border-l border-white/20 flex flex-col justify-end p-8 gap-4 overflow-hidden">
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="text-8xl font-black uppercase tracking-tighter leading-none whitespace-nowrap -rotate-90 origin-bottom-right translate-y-full select-none">
              Rugby Rush
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
