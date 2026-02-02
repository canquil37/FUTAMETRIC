import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { useTheme } from '@/hooks/useTheme';
import { useData } from '@/context/DataContext';
import GlassCard from '@/components/GlassCard';
import PrimaryButton from '@/components/PrimaryButton';
import { Plus, Video, Play, FileText, List, ArrowRight } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const Reuniones = () => {
  const { theme } = useTheme();
  const { reuniones, updateReunion, addTarea } = useData();
  const { toast } = useToast();

  const handleGenerateMinuta = (id) => {
    updateReunion(id, { transcripcion: "Minuta generada automáticamente..." });
    toast({ title: 'Minuta generada' });
  };

  const handleExtractActions = (id) => {
    updateReunion(id, { acciones: [{ id: Date.now(), text: 'Acción extraída 1' }, { id: Date.now()+1, text: 'Acción extraída 2' }] });
    toast({ title: 'Acciones extraídas' });
  };

  const handleConvertAction = (actionText) => {
    addTarea({ titulo: actionText, estado: 'pendiente', prioridad: 'media' });
    toast({ title: 'Tarea creada desde acción' });
  };

  return (
    <>
      <Helmet>
        <title>Reuniones - FUTAMETRIC</title>
      </Helmet>

      <div className="pt-20 pb-24 px-4 min-h-screen" style={{ backgroundColor: theme.background }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-bold" style={{ color: theme.text }}>Reuniones</h1>
            <PrimaryButton icon={Plus} onClick={() => toast({ title: 'Mock: Nueva reunión' })}>Nueva</PrimaryButton>
          </div>

          <div className="space-y-4">
            {reuniones.map(reunion => (
              <GlassCard key={reunion.id}>
                 <div className="flex flex-col md:flex-row gap-6">
                    <div className="flex-1">
                       <h3 className="text-xl font-bold mb-2" style={{ color: theme.text }}>{reunion.titulo}</h3>
                       <p className="text-sm mb-4" style={{ color: theme.textSecondary }}>{reunion.fecha} • {reunion.duracion} • {reunion.asistentes.length} asistentes</p>
                       
                       {/* Controls */}
                       <div className="flex flex-wrap gap-2 mb-4">
                          <button className="flex items-center gap-2 px-3 py-1.5 rounded bg-red-100 text-red-700 text-sm font-medium">
                            <Video size={16} /> {reunion.grabada ? 'Ver grabación' : 'Subir grabación'}
                          </button>
                          <button onClick={() => handleGenerateMinuta(reunion.id)} className="flex items-center gap-2 px-3 py-1.5 rounded bg-blue-100 text-blue-700 text-sm font-medium">
                            <FileText size={16} /> Generar minuta
                          </button>
                          <button onClick={() => handleExtractActions(reunion.id)} className="flex items-center gap-2 px-3 py-1.5 rounded bg-green-100 text-green-700 text-sm font-medium">
                            <List size={16} /> Extraer acciones
                          </button>
                       </div>

                       {reunion.transcripcion && (
                         <div className="p-3 bg-gray-50 rounded-lg text-sm mb-4 italic" style={{ color: theme.text }}>
                           "{reunion.transcripcion}"
                         </div>
                       )}
                    </div>

                    {/* Action Items Column */}
                    {reunion.acciones && reunion.acciones.length > 0 && (
                      <div className="w-full md:w-1/3 border-t md:border-t-0 md:border-l pt-4 md:pt-0 md:pl-6" style={{ borderColor: theme.border }}>
                         <h4 className="font-bold text-sm uppercase mb-3" style={{ color: theme.textSecondary }}>Acciones Detectadas</h4>
                         <div className="space-y-2">
                           {reunion.acciones.map(accion => (
                             <div key={accion.id} className="flex items-center justify-between bg-white/50 p-2 rounded border" style={{ borderColor: theme.border }}>
                                <span className="text-sm truncate mr-2" style={{ color: theme.text }}>{accion.text}</span>
                                <button onClick={() => handleConvertAction(accion.text)} className="p-1 hover:bg-black/10 rounded" title="Crear tarea">
                                  <ArrowRight size={14} style={{ color: theme.textSecondary }} />
                                </button>
                             </div>
                           ))}
                         </div>
                      </div>
                    )}
                 </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Reuniones;