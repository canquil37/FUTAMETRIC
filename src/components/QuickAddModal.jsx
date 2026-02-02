import React from 'react';
import { X, CheckSquare, Video, Target, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '@/hooks/useTheme';
import { useToast } from '@/components/ui/use-toast';

const QuickAddModal = ({ isOpen, onClose }) => {
  const { theme } = useTheme();
  const { toast } = useToast();

  const quickAddOptions = [
    { icon: CheckSquare, label: 'Nueva Tarea', color: '#10B981', desc: 'Organiza tu día' },
    { icon: Video, label: 'Nueva Reunión', color: '#EF4444', desc: 'Agenda una videollamada' },
    { icon: Target, label: 'Nuevo Compromiso', color: '#F59E0B', desc: 'Registra un acuerdo' }
  ];

  const handleQuickAdd = (option) => {
    toast({
      title: '🚧 Esta feature no está implementada todavía',
      description: '¡Pero no te preocupes! Puedes solicitarla en tu próximo prompt 🚀'
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-sm mx-4"
          >
            <div 
              className="rounded-3xl overflow-hidden shadow-2xl border border-white/10" 
              style={{ 
                backgroundColor: theme.glassBg,
                backdropFilter: `blur(${theme.glassBlur})`
              }}
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-2xl font-bold" style={{ color: theme.text }}>Crear</h2>
                    <p className="text-xs text-white/50">Selecciona una acción rápida</p>
                  </div>
                  <button 
                    onClick={onClose} 
                    className="p-2 rounded-full hover:bg-white/10 transition-colors" 
                    style={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
                  >
                    <X size={20} style={{ color: theme.text }} />
                  </button>
                </div>

                <div className="space-y-3">
                  {quickAddOptions.map((option, index) => {
                    const Icon = option.icon;
                    return (
                      <motion.button
                        key={index}
                        whileHover={{ scale: 1.02, backgroundColor: 'rgba(255,255,255,0.08)' }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleQuickAdd(option)}
                        className="w-full p-4 rounded-2xl flex items-center gap-4 transition-all group text-left border border-white/5"
                        style={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
                      >
                        <div 
                          className="p-3 rounded-full shadow-lg" 
                          style={{ 
                            backgroundColor: `${option.color}20`,
                            boxShadow: `0 0 10px ${option.color}20`
                          }}
                        >
                          <Icon size={24} style={{ color: option.color }} />
                        </div>
                        <div className="flex-1">
                          <span className="block font-bold" style={{ color: theme.text }}>
                            {option.label}
                          </span>
                          <span className="text-xs text-white/40">
                            {option.desc}
                          </span>
                        </div>
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-2 group-hover:translate-x-0">
                          <ArrowRight size={16} className="text-white/30" />
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default QuickAddModal;