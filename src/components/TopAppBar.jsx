import React from 'react';
import { Search, Plus, Settings } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const TopAppBar = ({ onSearchClick, onQuickAddClick }) => {
  const { theme } = useTheme();
  const navigate = useNavigate();

  return (
    <motion.div 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="fixed top-4 left-4 right-4 z-50 rounded-2xl backdrop-blur-md px-6 py-3 shadow-xl border border-white/10 bg-slate-900/50"
    >
      <div className="flex items-center justify-between w-full">
        {/* LEFT SIDE: Logo + Text */}
        <div className="flex items-center gap-3">
          <img 
            src="https://horizons-cdn.hostinger.com/8b7dca5f-4cfc-45ae-9810-ac340c4babf1/a1e9ee0c8ecc0e753090d546accc0f0c.png" 
            alt="Hernandez Logo" 
            className="h-8 w-auto object-contain"
          />
          <div className="hidden md:flex flex-col justify-center">
            <h1 className="text-sm font-bold tracking-wider uppercase text-white leading-none">
              Futametric
            </h1>
            <p className="text-xs uppercase tracking-widest text-white/60 leading-none mt-1">
              Hernández
            </p>
          </div>
        </div>
        
        {/* RIGHT SIDE: Actions */}
        <div className="flex items-center gap-2">
          {/* Search Button */}
          <motion.button
            whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.1)' }}
            whileTap={{ scale: 0.95 }}
            onClick={onSearchClick}
            className="h-10 w-10 flex items-center justify-center rounded-full transition-all border border-white/10 bg-white/5 text-slate-200 hover:text-white"
            aria-label="Buscar"
          >
            <Search size={18} />
          </motion.button>
          
          {/* Quick Add Button - Primary Action */}
          <motion.button
            whileHover={{ scale: 1.05, brightness: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={onQuickAddClick}
            className="h-10 w-10 flex items-center justify-center rounded-full transition-all shadow-lg text-black font-bold border border-amber-400/50 bg-amber-500 hover:bg-amber-400"
            style={{ 
              boxShadow: '0 0 15px rgba(245, 158, 11, 0.3)'
            }}
            aria-label="Crear nuevo"
          >
            <Plus size={22} className="text-slate-900" />
          </motion.button>
          
          {/* Settings Button */}
          <motion.button
            whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.1)' }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/configuracion')}
            className="h-10 w-10 flex items-center justify-center rounded-full transition-all border border-white/10 bg-white/5 text-slate-200 hover:text-white"
            aria-label="Configuración"
          >
            <Settings size={18} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default TopAppBar;