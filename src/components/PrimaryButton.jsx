import React from 'react';
import { useTheme } from '@/hooks/useTheme';
import { motion } from 'framer-motion';

const PrimaryButton = ({ children, onClick, icon: Icon, className = '', disabled = false, fullWidth = false }) => {
  const { theme } = useTheme();

  return (
    <motion.button
      whileHover={disabled ? {} : { scale: 1.02, y: -1, boxShadow: theme.shadowGlow }}
      whileTap={disabled ? {} : { scale: 0.98 }}
      onClick={onClick}
      disabled={disabled}
      className={`h-12 px-8 rounded-full font-semibold flex items-center justify-center gap-2 transition-all duration-200 relative overflow-hidden ${fullWidth ? 'w-full' : ''} ${className}`}
      style={{
        background: disabled ? theme.surface : `linear-gradient(135deg, ${theme.accentGradientFrom}, ${theme.accentGradientTo})`,
        color: '#ffffff',
        opacity: disabled ? 0.5 : 1,
        cursor: disabled ? 'not-allowed' : 'pointer',
        boxShadow: disabled ? 'none' : '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
      }}
    >
      {/* Glossy overlay effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent opacity-50 pointer-events-none" />
      
      {Icon && <Icon size={20} className="relative z-10" />}
      <span className="relative z-10 tracking-wide">{children}</span>
    </motion.button>
  );
};

export default PrimaryButton;