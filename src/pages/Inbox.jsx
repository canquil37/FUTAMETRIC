import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '@/hooks/useTheme';
import { useData } from '@/context/DataContext';
import GlassCard from '@/components/GlassCard';
import { Mail, Lightbulb, FileText, Mic, CheckCircle, Calendar, Trash2, ArrowRight } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const Inbox = () => {
  const { theme } = useTheme();
  const { inbox, addInboxItem, convertInboxItem, deleteInboxItem } = useData();
  const { toast } = useToast();
  const [quickText, setQuickText] = useState('');

  const handleQuickCapture = (type) => {
    if (!quickText.trim()) return;
    addInboxItem({ type, titulo: quickText, contenido: '' });
    setQuickText('');
  };

  const getIcon = (type) => {
    switch (type) {
      case 'email': return <Mail size={20} className="text-blue-500" />;
      case 'idea': return <Lightbulb size={20} className="text-yellow-500" />;
      case 'audio': return <Mic size={20} className="text-red-500" />;
      default: return <FileText size={20} className="text-gray-500" />;
    }
  };

  return (
    <>
      <Helmet>
        <title>Inbox - FUTAMETRIC</title>
      </Helmet>

      <div className="pt-20 pb-24 px-4 min-h-screen" style={{ backgroundColor: theme.background }}>
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold mb-6" style={{ color: theme.text }}>Inbox</h1>

          {/* Quick Capture */}
          <GlassCard className="mb-6">
            <input 
              className="w-full bg-transparent border-none outline-none text-lg mb-4 placeholder-gray-400"
              placeholder="¿Qué hay de nuevo?"
              value={quickText}
              onChange={(e) => setQuickText(e.target.value)}
              style={{ color: theme.text }}
            />
            <div className="flex gap-2 overflow-x-auto">
               <button onClick={() => handleQuickCapture('nota')} className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors text-sm font-medium text-black">
                 <FileText size={16} /> Nota
               </button>
               <button onClick={() => handleQuickCapture('idea')} className="flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-100 hover:bg-yellow-200 transition-colors text-sm font-medium text-yellow-800">
                 <Lightbulb size={16} /> Idea
               </button>
               <button onClick={() => handleQuickCapture('email')} className="flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 hover:bg-blue-200 transition-colors text-sm font-medium text-blue-800">
                 <Mail size={16} /> Email
               </button>
               <button onClick={() => handleQuickCapture('audio')} className="flex items-center gap-2 px-4 py-2 rounded-full bg-red-100 hover:bg-red-200 transition-colors text-sm font-medium text-red-800">
                 <Mic size={16} /> Audio
               </button>
            </div>
          </GlassCard>

          {/* List */}
          <div className="space-y-3">
            <AnimatePresence>
              {inbox.filter(i => !i.convertedTo).map(item => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <GlassCard className="relative group">
                    <div className="flex items-start gap-3">
                       <div className="p-2 rounded-lg bg-gray-50 flex-shrink-0">
                         {getIcon(item.type)}
                       </div>
                       <div className="flex-1">
                          <h3 className="font-bold" style={{ color: theme.text }}>{item.titulo}</h3>
                          {item.contenido && <p className="text-sm mt-1" style={{ color: theme.textSecondary }}>{item.contenido}</p>}
                          <p className="text-xs mt-2 opacity-60" style={{ color: theme.textSecondary }}>{item.fecha}</p>
                       </div>
                    </div>
                    
                    {/* Actions Overlay (visible on hover/tap) */}
                    <div className="mt-4 pt-3 border-t flex items-center justify-end gap-2" style={{ borderColor: theme.border }}>
                        <span className="text-xs mr-auto opacity-50 uppercase font-bold" style={{ color: theme.textSecondary }}>Convertir a:</span>
                        <button onClick={() => convertInboxItem(item.id, 'tarea')} className="p-2 hover:bg-black/5 rounded text-green-600" title="Tarea">
                          <CheckCircle size={18} />
                        </button>
                        <button onClick={() => convertInboxItem(item.id, 'reunion')} className="p-2 hover:bg-black/5 rounded text-blue-600" title="Reunión">
                          <Calendar size={18} />
                        </button>
                        <button onClick={() => convertInboxItem(item.id, 'plantilla')} className="p-2 hover:bg-black/5 rounded text-purple-600" title="Plantilla">
                          <FileText size={18} />
                        </button>
                        <div className="w-px h-4 bg-gray-300 mx-1"></div>
                        <button onClick={() => deleteInboxItem(item.id)} className="p-2 hover:bg-red-500/10 rounded text-red-500" title="Eliminar">
                          <Trash2 size={18} />
                        </button>
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
            </AnimatePresence>
            
            {inbox.filter(i => !i.convertedTo).length === 0 && (
               <div className="text-center py-12 opacity-50">Tu inbox está limpio ✨</div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Inbox;