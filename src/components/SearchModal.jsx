import React, { useState } from 'react';
import { X, Search, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '@/hooks/useTheme';
import { useData } from '@/context/DataContext';

const SearchModal = ({ isOpen, onClose }) => {
  const { theme } = useTheme();
  const { tareas, inbox, reuniones, compromisos } = useData();
  const [searchTerm, setSearchTerm] = useState('');

  const searchResults = () => {
    if (!searchTerm.trim()) return [];

    const term = searchTerm.toLowerCase();
    const results = [];

    tareas.forEach(t => {
      if (t.titulo.toLowerCase().includes(term)) {
        results.push({ type: 'Tarea', title: t.titulo, data: t, color: '#10B981' });
      }
    });

    inbox.forEach(m => {
      if (m.titulo.toLowerCase().includes(term) || (m.contenido && m.contenido.toLowerCase().includes(term))) {
        results.push({ type: 'Inbox', title: m.titulo, data: m, color: '#3B82F6' });
      }
    });

    reuniones.forEach(r => {
      if (r.titulo.toLowerCase().includes(term)) {
        results.push({ type: 'Reunión', title: r.titulo, data: r, color: '#EF4444' });
      }
    });

    return results;
  };

  const results = searchResults();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-md z-50"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="fixed top-24 left-4 right-4 md:left-1/2 md:-translate-x-1/2 md:w-full md:max-w-2xl z-50"
          >
            <div 
              className="rounded-3xl overflow-hidden shadow-2xl border border-white/10"
              style={{ 
                backgroundColor: theme.glassBg,
                backdropFilter: `blur(${theme.glassBlur})`
              }}
            >
              <div className="p-4 flex items-center gap-3 border-b border-white/10">
                <Search size={20} className="text-gray-400" />
                <input
                  type="text"
                  placeholder="Buscar en Futametric..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  autoFocus
                  className="flex-1 bg-transparent outline-none text-lg placeholder-gray-500"
                  style={{ color: theme.text }}
                />
                <button 
                  onClick={onClose}
                  className="p-1.5 rounded-full hover:bg-white/10 transition-colors"
                >
                  <X size={20} className="text-gray-400" />
                </button>
              </div>

              <div className="max-h-[60vh] overflow-y-auto p-2">
                {results.length === 0 && searchTerm && (
                  <div className="p-12 text-center">
                    <div className="inline-block p-4 rounded-full bg-white/5 mb-4">
                       <Search size={32} className="text-gray-600" />
                    </div>
                    <p className="text-gray-400">No encontramos resultados para "{searchTerm}"</p>
                  </div>
                )}
                
                {results.length === 0 && !searchTerm && (
                  <div className="p-12 text-center">
                     <p className="text-gray-500 text-sm">Empieza a escribir para buscar tareas, reuniones o notas...</p>
                  </div>
                )}

                {results.map((result, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="p-4 rounded-xl mb-2 cursor-pointer transition-all hover:bg-white/5 group border border-transparent hover:border-white/5"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-1 h-8 rounded-full" style={{ backgroundColor: result.color }}></div>
                        <div>
                          <p className="font-semibold text-sm" style={{ color: theme.text }}>
                            {result.title}
                          </p>
                          <span className="text-xs opacity-60 uppercase tracking-wide font-medium" style={{ color: result.color }}>
                            {result.type}
                          </span>
                        </div>
                      </div>
                      <ArrowRight size={16} className="text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default SearchModal;