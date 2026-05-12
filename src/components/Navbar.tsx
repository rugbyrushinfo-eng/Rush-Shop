import React from 'react';
import { ShoppingCart, Menu, Search, User, Zap } from 'lucide-react';
import { motion } from 'motion/react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <div className="flex items-center gap-2">
            <motion.div 
              initial={{ rotate: -10 }}
              animate={{ rotate: 0 }}
              whileHover={{ scale: 1.1, rotate: 10 }}
              className="bg-rugby-gold p-1 rounded-sm"
            >
              <Zap className="w-6 h-6 text-black fill-current" />
            </motion.div>
            <span className="text-2xl font-display uppercase tracking-tighter text-white">
              Rugby<span className="text-rugby-gold">Rush</span>
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <NavLink href="#shop">Shop</NavLink>
            <NavLink href="#trending">Trending</NavLink>
            <NavLink href="#picks">Picks</NavLink>
            <NavLink href="#blog">Blog</NavLink>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-white/10 rounded-full transition-colors text-white/70 hover:text-white">
              <Search className="w-5 h-5" />
            </button>
            <button className="p-2 hover:bg-white/10 rounded-full transition-colors text-white/70 hover:text-white relative">
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-rugby-red rounded-full"></span>
            </button>
            <button className="md:hidden p-2 hover:bg-white/10 rounded-full transition-colors text-white">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a 
      href={href} 
      className="text-sm font-bold uppercase tracking-widest text-white/70 hover:text-rugby-gold transition-colors"
    >
      {children}
    </a>
  );
}
