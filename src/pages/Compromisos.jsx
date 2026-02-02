import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { useTheme } from '@/hooks/useTheme';
import { useData } from '@/context/DataContext';
import GlassCard from '@/components/GlassCard';
import PrimaryButton from '@/components/PrimaryButton';
import Chip from '@/components/Chip';
import { Plus, Target, CheckCircle, AlertTriangle } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const Compromisos = () => {
  const { theme } = useTheme();
  const { compromisos, updateCompromiso, equipo } = useData();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('abiertos');

  const getFilteredCompromisos = () => {
     if (activeTab === 'vencidos') return compromisos.filter(c => c.estado === 'vencido');
     if (activeTab === 'cerrados') return compromisos.filter(c => c.estado === 'completado');
     return compromisos.filter(c => c.estado !== 'completado' && c.estado !== 'vencido');
  };

  const handleComplete = (id) => {
    updateCompromiso(id, { estado: 'completado' });
    toast({ title: 'Compromiso completado' });
  };

  return (
    <>
      <Helmet>
        <title>Compromisos - FUTAMETRIC</title>
      </Helmet>

      <div className="pt-20 pb-24 px-4 min-h-screen" style={{ backgroundColor: theme.background }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-bold" style={{ color: theme.text }}>Compromisos</h1>
            <PrimaryButton icon={Plus} onClick={() => toast({ title: 'Mock' })}>Nuevo</PrimaryButton>
          </div>

          <div className="flex gap-2 mb-6">
             {['abiertos', 'vencidos', 'cerrados'].map(tab => (
               <button 
                 key={tab}
                 onClick={() => setActiveTab(tab)}
                 className="px-4 py-2 rounded-lg font-bold capitalize transition-all"
                 style={{ 
                   backgroundColor: activeTab === tab ? theme.accent : theme.surface,
                   color: activeTab === tab ? '#000000' : theme.text
                 }}
               >
                 {tab}
               </button>
             ))}
          </div>

          <div className="space-y-3">
             {getFilteredCompromisos().map(comp => {
               const owner = equipo.find(e => e.id === comp.ownerId);
               return (
                 <GlassCard key={comp.id}>
                    <div className="flex items-start justify-between">
                       <div className="flex items-start gap-3">
                          <div className={`p-2 rounded-lg ${comp.estado === 'vencido' ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
                             <Target size={20} />
                          </div>
                          <div>
                             <h3 className="font-bold text-lg" style={{ color: theme.text }}>{comp.titulo}</h3>
                             <p className="text-sm" style={{ color: theme.textSecondary }}>{comp.notas}</p>
                             <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                                <span>👤 {owner ? owner.nombre : 'Sin asignar'}</span>
                                <span>📅 {comp.fechaVencimiento}</span>
                             </div>
                          </div>
                       </div>
                       {comp.estado !== 'completado' && (
                         <button onClick={() => handleComplete(comp.id)} className="p-2 hover:bg-green-50 rounded text-green-600" title="Completar">
                           <CheckCircle size={24} />
                         </button>
                       )}
                    </div>
                 </GlassCard>
               );
             })}
          </div>
        </div>
      </div>
    </>
  );
};

export default Compromisos;