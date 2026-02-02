import React from 'react';
import { useTheme } from '@/hooks/useTheme';
import { motion } from 'framer-motion';
import GlassCard from './GlassCard';

const StatCard = ({ icon: Icon, label, value, trend }) => {
  const { theme } = useTheme();

  return (
    <GlassCard>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium mb-1" style={{ color: theme.textSecondary }}>
            {label}
          </p>
          <p className="text-3xl font-bold" style={{ color: theme.text }}>
            {value}
          </p>
          {trend && (
            <p className="text-xs mt-2" style={{ color: theme.accent }}>
              {trend}
            </p>
          )}
        </div>
        <div 
          className="p-3 rounded-lg"
          style={{ backgroundColor: `${theme.accent}20` }}
        >
          <Icon size={24} style={{ color: theme.accent }} />
        </div>
      </div>
    </GlassCard>
  );
};

export default StatCard;