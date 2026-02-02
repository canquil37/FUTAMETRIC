import React from 'react';
import { useTheme } from '@/hooks/useTheme';
import { motion } from 'framer-motion';

const SecondaryButton = ({ children, onClick, icon: Icon, className = '', disabled = false, fullWidth = false }) => {
  const { theme } = useTheme();

  return (
    <motion.button
      whileHover={disabled ? {} : { scale: 1.02, backgroundColor: 'rgba(255,255,255,0.1)' }}
      whileTap={disabled ? {} : { scale: 0.98 }}
      onClick={onClick}
      disabled={disabled}
      className={`h-12 px-8 rounded-full font-semibold flex items-center justify-center gap-2 transition-all duration-200 border ${fullWidth ? 'w-full' : ''} ${className}`}
      style={{
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderColor: 'rgba(255,255,255,0.2)',
        color: theme.text,
        opacity: disabled ? 0.5 : 1,
        cursor: disabled ? 'not-allowed' : 'pointer'
      }}
    >
      {Icon && <Icon size={20} />}
      <span className="tracking-wide">{children}</span>
    </motion.button>
  );
};

export default SecondaryButton;