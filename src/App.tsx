/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import TopBanner from './components/TopBanner';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import SectionHeader from './components/SectionHeader';
import CountdownTimer from './components/CountdownTimer';
import Footer from './components/Footer';
import { PRODUCTS, BLOG_POSTS } from './data';
import { motion } from 'motion/react';
import { Zap, TrendingUp, Award, Newspaper, MessageSquare, ExternalLink, Image } from 'lucide-react';

export default function App() {
  const trendingProducts = PRODUCTS.filter(p => p.isTrending);
  
  // High-energy expiry date for countdown (2 days from now)
  const [expiryDate] = React.useState(() => {
    const d = new Date();
    d.setHours(d.getHours() + 48);
    return d.toISOString();
  });

  return (
    <div className="relative min-h-screen bg-[#050505]">
      <TopBanner />
      <Navbar />
      
      <main>
        <Hero />

        {/* Featured Products Grid */}
        <section id="shop" className="relative z-10 py-24 bg-black">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeader 
              title="Featured Gear" 
              subtitle="The high-performance essentials every rugby player needs in their kit bag."
            />
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {PRODUCTS.slice(0, 6).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* Dynamic CTA / Deal of the Week */}
        <section className="py-24 bg-rugby-gold overflow-hidden relative">
          <div className="absolute inset-0 gritty-overlay opacity-30" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="flex flex-col md:flex-row items-center justify-between gap-12">
              <div className="max-w-xl text-black">
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="w-6 h-6" />
                  <span className="text-xs font-black uppercase tracking-[0.3em]">Exclusive Batch</span>
                </div>
                <h2 className="text-6xl sm:text-8xl mb-6 text-black italic">Power Bundle</h2>
                <p className="text-lg font-bold mb-8 opacity-70">
                  Get a high-impact scrum cap, premium mouthguard, and 2kg whey protein for 25% off. Only for the next 48 hours.
                </p>
                <div className="mb-10">
                  <CountdownTimer expiryDate={expiryDate} />
                </div>
                <button className="bg-black text-white px-10 py-5 text-lg font-black uppercase tracking-tighter hover:bg-white hover:text-black transition-all transform hover:scale-105 active:scale-95">
                  Claim The Deal
                </button>
              </div>
              
              <div className="relative">
                <div className="w-80 h-80 sm:w-96 sm:h-96 rounded-full border-4 border-black/10 flex items-center justify-center p-8 bg-black/5 animate-pulse">
                  <div className="text-center">
                    <span className="block text-8xl font-black text-black leading-none">-25%</span>
                    <span className="block text-xl font-bold uppercase tracking-widest text-black/50">Exclusive</span>
                  </div>
                </div>
                {/* Random floating stickers */}
                <div className="absolute top-0 -left-10 bg-white text-black px-4 py-2 font-black uppercase text-xs rotate-[-15deg] shadow-lg">
                  Limited Stock
                </div>
                <div className="absolute bottom-10 -right-5 bg-rugby-red text-white px-4 py-2 font-black uppercase text-xs rotate-[10deg] shadow-lg">
                  Club Favorite
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trending This Week */}
        <section id="trending" className="py-24 bg-[#050505]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeader 
              title="Trending This Week" 
              subtitle="Most bought by club rugby players across South Africa right now."
              action={{ label: "View All Trending", href: "#" }}
            />
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {trendingProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* Picks / Editor Selection */}
        <section id="picks" className="py-24 bg-[#0a0a0a] border-y border-white/5 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
              <div className="lg:col-span-1">
                <SectionHeader 
                  title="Rugby Rush Picks" 
                  subtitle="Our editors spend hundreds of hours on the field to find what actually works."
                />
                
                <div className="space-y-8">
                  <PickCategory icon={<Zap />} title="Forward Pack Essentials" count={12} color="text-rugby-red" />
                  <PickCategory icon={<TrendingUp />} title="Backline Speed Kit" count={8} color="text-rugby-gold" />
                  <PickCategory icon={<Award />} title="Weekend Warrior Bundle" count={15} color="text-rugby-green" />
                </div>

                {/* Rugby Memes Sidebar / Accent */}
                <div className="mt-16 bg-[#141414] p-6 border border-white/5 relative group overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-rugby-gold" />
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-black uppercase tracking-widest text-white/40">Meme of the Week</span>
                    <Image className="w-4 h-4 text-white/20" />
                  </div>
                  <div className="aspect-square bg-gray-900 mb-4 overflow-hidden">
                    <img 
                      src="https://images.unsplash.com/photo-1629133170725-780962ae3493?auto=format&fit=crop&q=80&w=400" 
                      alt="Rugby Meme"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <p className="text-sm font-bold text-white/70 italic text-center">"When the scrum collapses for the 5th time and you just want to go home..."</p>
                </div>
              </div>

              <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-8">
                 {PRODUCTS.filter(p => p.isEditorPick).map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                  {/* Custom Card for Bundle */}
                  <div className="relative bg-rugby-green/10 border border-rugby-green/30 p-8 flex flex-col justify-between overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                      <Zap className="w-32 h-32 text-rugby-green" />
                    </div>
                    <div>
                      <span className="inline-block px-2 py-1 bg-rugby-green text-white text-[10px] font-black uppercase mb-4">New Bundle</span>
                      <h3 className="text-3xl font-display mb-4">The Cape Town <br />Winter Survival Pack</h3>
                      <p className="text-white/50 text-sm font-medium mb-6">Mud-grip studs, thermal base layers, and waterproof equipment bag.</p>
                      <ul className="space-y-2 mb-8">
                        <li className="flex items-center gap-2 text-xs font-bold text-white/70">
                          <Zap className="w-3 h-3 text-rugby-gold" /> Pro stud sets (Soft Ground)
                        </li>
                        <li className="flex items-center gap-2 text-xs font-bold text-white/70">
                          <Zap className="w-3 h-3 text-rugby-gold" /> Performance thermal top
                        </li>
                        <li className="flex items-center gap-2 text-xs font-bold text-white/70">
                          <Zap className="w-3 h-3 text-rugby-gold" /> Grip wax
                        </li>
                      </ul>
                    </div>
                    <button className="w-full py-4 bg-rugby-green text-white font-black uppercase tracking-widest text-xs hover:bg-white hover:text-black transition-colors">
                      View Selection
                    </button>
                  </div>
              </div>
            </div>
          </div>
        </section>

        {/* Blog / Content section */}
        <section id="blog" className="py-24 bg-[#0a0a0a]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeader 
              title="Locker Room Intel" 
              subtitle="Gear reviews, match insights, and training tips for the modern player."
              action={{ label: "Read All Articles", href: "#" }}
            />
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {BLOG_POSTS.map((post) => (
                <motion.article 
                  key={post.id}
                  whileHover={{ y: -5 }}
                  className="group bg-[#141414] border border-white/5 overflow-hidden"
                >
                  <div className="aspect-video relative overflow-hidden">
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest text-white/30 mb-4">
                      <span>{post.date}</span>
                      <span className="w-1 h-1 bg-rugby-gold rounded-full" />
                      <span>{post.author}</span>
                    </div>
                    <h3 className="text-2xl font-display mb-4 text-white hover:text-rugby-gold transition-colors cursor-pointer">
                      {post.title}
                    </h3>
                    <p className="text-white/50 text-sm mb-6 line-clamp-2 leading-relaxed">
                      {post.excerpt}
                    </p>
                    <a href={`/blog/${post.slug}`} className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-rugby-gold hover:text-white transition-colors">
                      Read More <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* Social Proof / Community Section */}
        <section className="py-24 bg-[#0a0a0a] border-t border-white/5 relative overflow-hidden">
           <div className="absolute inset-0 gritty-overlay opacity-10 pointer-events-none" />
           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full mb-8">
              <div className="flex -space-x-2">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-[#0a0a0a] bg-gray-800" />
                ))}
              </div>
              <span className="text-xs font-black uppercase tracking-widest text-white/60 ml-2">Trusted by 10k+ Fans</span>
            </div>
            
            <h2 className="text-5xl sm:text-7xl mb-16 text-white max-w-4xl mx-auto">
              Built by Players for <br />
              <span className="text-rugby-gold">The Rugby Community</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <TestimonialCard 
                name="Sipho M." 
                role="WP Club Player" 
                content="Rugby Rush is my go-to for gear reviews. The advice on wet-weather boots literally saved my season on the muddy Cape Town pitches." 
              />
              <TestimonialCard 
                name="Gareth W." 
                role="Die-Hard Fan" 
                content="Best selection of Springbok fan merch. Fast links and real recommendations that aren't just ads. Love the clubhouse vibe." 
              />
              <TestimonialCard 
                name="Jacques P." 
                role="Forward Coach" 
                content="I send all my junior players here for scrum caps and protection gear. These guys know what works in high-impact collisions." 
              />
            </div>

            {/* Newsletter is in Footer, but we can add a WhatsApp CTA here */}
            <div className="mt-20">
               <button className="bg-[#25D366] text-white flex items-center justify-center gap-3 px-10 py-5 text-lg font-black uppercase tracking-tighter mx-auto hover:bg-white hover:text-[#25D366] transition-all transform hover:scale-105 active:scale-95">
                <MessageSquare className="w-6 h-6 fill-current" />
                Join Our WhatsApp Group
              </button>
            </div>
           </div>
        </section>
      </main>

      <Footer />
      
      {/* Sticky Mobile Shop Button */}
      <div className="md:hidden fixed bottom-6 left-6 right-6 z-40">
        <button className="w-full bg-rugby-gold text-black py-4 font-black uppercase tracking-widest shadow-2xl flex items-center justify-center gap-2">
          <Zap className="w-4 h-4" />
          Shop Rugby Deals
        </button>
      </div>

      {/* Decorative vertical lines */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-0 bottom-0 left-[20%] w-[1px] bg-white/[0.03]" />
        <div className="absolute top-0 bottom-0 left-[40%] w-[1px] bg-white/[0.03]" />
        <div className="absolute top-0 bottom-0 left-[60%] w-[1px] bg-white/[0.03]" />
        <div className="absolute top-0 bottom-0 left-[80%] w-[1px] bg-white/[0.03]" />
      </div>
    </div>
  );
}

function ArrowRight({ className }: { className?: string }) {
  return (
    <svg 
      className={className} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="3" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

function PickCategory({ icon, title, count, color }: { icon: React.ReactNode; title: string; count: number; color: string }) {
  return (
    <div className="group flex items-center justify-between p-4 bg-white/5 border border-white/10 hover:border-rugby-gold transition-all cursor-pointer">
      <div className="flex items-center gap-4">
        <div className={`p-2 bg-[#0a0a0a] rounded-sm ${color}`}>
          {React.cloneElement(icon as React.ReactElement, { className: 'w-5 h-5' })}
        </div>
        <span className="font-display text-lg uppercase">{title}</span>
      </div>
      <span className="text-[10px] font-black uppercase tracking-widest text-white/30">{count} Items</span>
    </div>
  );
}

function TestimonialCard({ name, role, content }: { name: string; role: string; content: string }) {
  return (
    <div className="p-8 bg-[#141414] border border-white/5 text-left relative overflow-hidden group">
      <div className="absolute top-0 right-0 p-4 text-rugby-gold/20">
        <MessageSquare className="w-12 h-12 rotate-12 group-hover:rotate-0 transition-transform" />
      </div>
      <div className="flex items-center gap-1 mb-6">
        {[1,2,3,4,5].map(i => <Zap key={i} className="w-3 h-3 text-rugby-gold fill-current" />)}
      </div>
      <p className="text-white/70 font-medium mb-8 italic leading-relaxed text-lg">"{content}"</p>
      <div>
        <div className="font-black uppercase tracking-widest text-white text-sm mb-1">{name}</div>
        <div className="text-[10px] font-bold uppercase tracking-widest text-rugby-gold">{role}</div>
      </div>
    </div>
  );
}
