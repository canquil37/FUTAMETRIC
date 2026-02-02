import React from 'react';
import { useTheme } from '@/hooks/useTheme';
import { motion } from 'framer-motion';

const GlassCard = ({ children, className = '', onClick, hover = true }) => {
  const { theme } = useTheme();

  return (
    <motion.div
      whileHover={hover && onClick ? { y: -4, boxShadow: theme.shadowGlow } : {}}
      transition={{ duration: 0.3 }}
      onClick={onClick}
      className={`rounded-2xl p-6 backdrop-blur-md transition-all duration-300 relative overflow-hidden group ${className} ${onClick ? 'cursor-pointer' : ''}`}
      style={{
        backgroundColor: theme.glassBg,
        border: `1px solid ${theme.glassBorder}`,
        boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.3)',
      }}
    >
      {/* Subtle shine effect on hover */}
      {hover && (
        <div 
          className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        />
      )}
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
};

export default GlassCard;