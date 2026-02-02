import React from 'react';
import { useTheme } from '@/hooks/useTheme';
import { motion } from 'framer-motion';

const CategoryBreakdownCard = ({ categoryData }) => {
  const { theme } = useTheme();

  if (!categoryData || categoryData.length === 0) {
    return (
      <div className="text-center py-4" style={{ color: theme.textSecondary }}>
        No hay datos suficientes para mostrar el desglose.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {categoryData.map((data, index) => (
        <motion.div 
          key={data.name}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
          className="flex items-center gap-3"
        >
          <div className="flex-1">
            <div className="flex justify-between items-end mb-1">
              <span className="text-sm font-medium truncate pr-2" style={{ color: theme.text }}>
                {data.name}
              </span>
              <div className="text-xs flex gap-2" style={{ color: theme.textSecondary }}>
                <span>{data.completed}/{data.total} completadas</span>
                <span className="font-bold" style={{ color: theme.accent }}>{data.percentage}%</span>
              </div>
            </div>
            
            <div className="w-full h-2.5 rounded-full overflow-hidden" style={{ backgroundColor: `${theme.text}10` }}>
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${data.percentage}%` }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="h-full rounded-full"
                style={{ 
                  backgroundColor: data.percentage === 100 ? '#10B981' : theme.accent 
                }}
              />
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default CategoryBreakdownCard;