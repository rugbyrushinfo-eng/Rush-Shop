import React from 'react';
import { Zap, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function TopBanner() {
  const [isVisible, setIsVisible] = React.useState(true);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div 
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="bg-rugby-red relative z-[60] overflow-hidden"
        >
          <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-center gap-4">
            <span className="flex items-center gap-2 text-[10px] sm:text-xs font-black uppercase tracking-[0.2em] text-white">
              <Zap className="w-4 h-4 fill-current animate-pulse" />
              Matchday Special: Get a FREE Rugby Rush Tee with every Springboks Jersey!
              <Zap className="w-4 h-4 fill-current animate-pulse" />
            </span>
            <button 
              onClick={() => setIsVisible(false)}
              className="absolute right-4 p-1 hover:bg-black/10 rounded-full transition-colors"
            >
              <X className="w-4 h-4 text-white" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
