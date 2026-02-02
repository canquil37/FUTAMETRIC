import React from 'react';
import { X, FileText, Target, Users, Settings, HelpCircle, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '@/hooks/useTheme';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/SupabaseAuthContext';

const ModalSheet = ({ isOpen, onClose }) => {
  const { theme } = useTheme();
  const navigate = useNavigate();
  const { signOut } = useAuth();

  // These items are the ones NOT present in the mobile bottom bar
  const moreItems = [
    { icon: FileText, label: 'Plantillas', path: '/plantillas', color: '#8B5CF6' },
    { icon: Target, label: 'Compromisos', path: '/compromisos', color: '#10B981' },
    { icon: Users, label: 'Equipo', path: '/equipo', color: '#3B82F6' },
    { icon: Settings, label: 'Config', path: '/configuracion', color: '#9CA3AF' },
    { icon: HelpCircle, label: 'Ayuda', path: '#', color: '#F472B6' },
  ];

  const handleItemClick = (path) => {
    navigate(path);
    onClose();
  };

  const handleSignOut = async () => {
    await signOut();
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
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 z-50 rounded-t-3xl overflow-hidden shadow-2xl"
            style={{ 
              backgroundColor: theme.glassBg,
              backdropFilter: `blur(${theme.glassBlur})`,
              borderTop: `1px solid ${theme.glassBorder}`
            }}
          >
            <div className="p-6 pb-8">
              <div className="w-12 h-1.5 bg-white/20 rounded-full mx-auto mb-6" />
              
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold" style={{ color: theme.text }}>Menú Principal</h2>
                <button
                  onClick={onClose}
                  className="p-2 rounded-full transition-all hover:bg-white/10"
                  style={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
                >
                  <X size={20} style={{ color: theme.text }} />
                </button>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-6">
                {moreItems.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <motion.button
                      key={index}
                      whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.08)' }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleItemClick(item.path)}
                      className="p-4 rounded-2xl flex flex-col items-center gap-3 transition-all aspect-square justify-center"
                      style={{ 
                        backgroundColor: 'rgba(255,255,255,0.03)',
                        border: '1px solid rgba(255,255,255,0.05)'
                      }}
                    >
                      <div 
                        className="p-3 rounded-full shadow-lg"
                        style={{ 
                          backgroundColor: `${item.color}20`,
                          boxShadow: `0 0 15px ${item.color}30` 
                        }}
                      >
                        <Icon size={24} style={{ color: item.color }} />
                      </div>
                      <span className="font-medium text-xs tracking-wide" style={{ color: theme.text }}>
                        {item.label}
                      </span>
                    </motion.button>
                  );
                })}
                 <motion.button
                      whileHover={{ scale: 1.05, backgroundColor: 'rgba(239, 68, 68, 0.1)' }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleSignOut}
                      className="p-4 rounded-2xl flex flex-col items-center gap-3 transition-all aspect-square justify-center"
                      style={{ 
                        backgroundColor: 'rgba(255,255,255,0.03)',
                        border: '1px solid rgba(239, 68, 68, 0.2)'
                      }}
                    >
                      <div 
                        className="p-3 rounded-full shadow-lg"
                        style={{ 
                          backgroundColor: `#EF444420`,
                          boxShadow: `0 0 15px #EF444430` 
                        }}
                      >
                        <LogOut size={24} className="text-red-500" />
                      </div>
                      <span className="font-medium text-xs tracking-wide text-red-400">
                        Salir
                      </span>
                    </motion.button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ModalSheet;