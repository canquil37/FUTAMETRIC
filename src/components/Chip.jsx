import React from 'react';
import { useTheme } from '@/hooks/useTheme';

const Chip = ({ children, color = 'default', size = 'md' }) => {
  const { theme } = useTheme();

  const colors = {
    default: { bg: theme.surface, text: theme.text },
    primary: { bg: `${theme.accent}30`, text: theme.accent },
    success: { bg: '#10B98130', text: '#10B981' },
    warning: { bg: '#F59E0B30', text: '#F59E0B' },
    danger: { bg: '#EF444430', text: '#EF4444' },
    info: { bg: `${theme.accentBlue}30`, text: theme.accentBlue }
  };

  const sizes = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-2 text-base'
  };

  const colorStyle = colors[color] || colors.default;

  return (
    <span
      className={`rounded-full font-medium inline-flex items-center ${sizes[size]}`}
      style={{
        backgroundColor: colorStyle.bg,
        color: colorStyle.text
      }}
    >
      {children}
    </span>
  );
};

export default Chip;