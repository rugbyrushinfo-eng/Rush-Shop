import React from 'react';
import { Star, ShoppingCart, ExternalLink } from 'lucide-react';
import { Product } from '../types';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="group relative bg-[#111111] border border-white/5 overflow-hidden hover:border-rugby-gold transition-all shadow-2xl"
    >
      <div className="aspect-[4/5] relative overflow-hidden bg-[#1a1a1a]">
        <img 
          src={product.image} 
          alt={product.title}
          className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:scale-110 group-hover:grayscale-0"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent opacity-60" />
        
        {product.isTrending && (
          <div className="absolute top-4 left-4 bg-rugby-red text-white text-[10px] font-black uppercase tracking-widest px-2 py-1 italic">
            TRENDING
          </div>
        )}

        <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center translate-y-12 group-hover:translate-y-0 transition-transform duration-300">
           <a 
            href={product.affiliateUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-white text-black text-[10px] font-black uppercase py-4 flex items-center justify-center gap-2 hover:bg-rugby-gold transition-colors"
          >
            BUY NOW
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-center gap-1 mb-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star 
              key={i} 
              className={`w-3 h-3 ${i < product.rating ? 'text-rugby-gold fill-current' : 'text-white/20'}`} 
            />
          ))}
        </div>
        
        <h3 className="text-xl font-display mb-1 text-white leading-tight">
          {product.title}
        </h3>
        
        <p className="text-white/40 text-xs mb-4 line-clamp-2 font-medium">
          {product.description}
        </p>

        <div className="flex items-center justify-between">
          <span className="text-lg font-black text-white">
            {product.currency}{product.price.toFixed(2)}
          </span>
          <span className="text-[10px] font-black uppercase tracking-widest text-white/30">
            {product.category}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
