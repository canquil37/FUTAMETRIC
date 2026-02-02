import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { useTheme } from '@/hooks/useTheme';
import { useData } from '@/context/DataContext';
import GlassCard from '@/components/GlassCard';
import PrimaryButton from '@/components/PrimaryButton';
import { Plus, ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const Calendario = () => {
  const { theme } = useTheme();
  const { reuniones, tareas } = useData();
  const { toast } = useToast();
  const [currentMonth] = useState(new Date(2026, 0, 1));

  const daysInMonth = new Date(2026, 1, 0).getDate();
  const firstDay = new Date(2026, 0, 1).getDay();
  const today = 23;

  const handleAddEvent = () => {
    toast({
      title: '🚧 Esta feature no está implementada todavía',
      description: '¡Pero no te preocupes! Puedes solicitarla en tu próximo prompt 🚀'
    });
  };

  const upcomingEvents = [
    ...reuniones.map(r => ({ ...r, type: 'reunion' })),
    ...tareas.slice(0, 3).map(t => ({ ...t, type: 'tarea', fecha: t.fechaVencimiento }))
  ].sort((a, b) => new Date(a.fecha) - new Date(b.fecha));

  return (
    <>
      <Helmet>
        <title>Calendario - Hernandez Business Suite</title>
        <meta name="description" content="Visualiza y gestiona todos tus eventos, reuniones y tareas" />
      </Helmet>

      <div className="pt-20 pb-24 px-4 min-h-screen" style={{ backgroundColor: theme.background }}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-3xl font-bold" style={{ color: theme.text }}>
                Calendario
              </h1>
              <PrimaryButton icon={Plus} onClick={handleAddEvent}>
                Evento
              </PrimaryButton>
            </div>

            <GlassCard className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <button className="p-2 rounded-lg" style={{ backgroundColor: theme.hover }}>
                  <ChevronLeft size={20} style={{ color: theme.text }} />
                </button>
                <h2 className="text-xl font-bold" style={{ color: theme.text }}>
                  Enero 2026
                </h2>
                <button className="p-2 rounded-lg" style={{ backgroundColor: theme.hover }}>
                  <ChevronRight size={20} style={{ color: theme.text }} />
                </button>
              </div>

              <div className="grid grid-cols-7 gap-2">
                {['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'].map(day => (
                  <div key={day} className="text-center font-bold py-2" style={{ color: theme.textSecondary }}>
                    {day}
                  </div>
                ))}
                
                {Array.from({ length: firstDay }).map((_, i) => (
                  <div key={`empty-${i}`} />
                ))}
                
                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const day = i + 1;
                  const isToday = day === today;
                  const hasEvents = [23, 24, 25, 26].includes(day);
                  
                  return (
                    <motion.div
                      key={day}
                      whileHover={{ scale: 1.05 }}
                      className="aspect-square flex items-center justify-center rounded-lg cursor-pointer relative"
                      style={{
                        backgroundColor: isToday ? theme.accent : hasEvents ? theme.hover : 'transparent',
                        color: isToday ? '#000000' : theme.text
                      }}
                    >
                      {day}
                      {hasEvents && !isToday && (
                        <div className="absolute bottom-1 w-1 h-1 rounded-full" style={{ backgroundColor: theme.accentBlue }} />
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </GlassCard>

            <div>
              <h2 className="text-xl font-bold mb-4" style={{ color: theme.text }}>
                Próximos Eventos
              </h2>
              <div className="space-y-3">
                {upcomingEvents.slice(0, 5).map((event, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <GlassCard>
                      <div className="flex items-start gap-3">
                        <div
                          className="p-2 rounded-lg"
                          style={{ backgroundColor: event.type === 'reunion' ? '#EF444420' : '#10B98120' }}
                        >
                          <CalendarIcon size={20} style={{ color: event.type === 'reunion' ? '#EF4444' : '#10B981' }} />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-bold mb-1" style={{ color: theme.text }}>
                            {event.titulo || event.titulo}
                          </h3>
                          <p className="text-sm" style={{ color: theme.textSecondary }}>
                            📅 {event.fecha}
                          </p>
                        </div>
                      </div>
                    </GlassCard>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default Calendario;