import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { useTheme } from '@/hooks/useTheme';
import { useData } from '@/context/DataContext';
import GlassCard from '@/components/GlassCard';
import PrimaryButton from '@/components/PrimaryButton';
import { Plus, Zap } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const Automatizaciones = () => {
  const { theme } = useTheme();
  const { automatizaciones, toggleAutomatizacion } = useData();
  const { toast } = useToast();

  const handleNewAutomation = () => {
    toast({
      title: '🚧 Esta feature no está implementada todavía',
      description: '¡Pero no te preocupes! Puedes solicitarla en tu próximo prompt 🚀'
    });
  };

  return (
    <>
      <Helmet>
        <title>Automatizaciones - Hernandez Business Suite</title>
        <meta name="description" content="Configura automatizaciones para optimizar tu flujo de trabajo" />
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
                Automatizaciones
              </h1>
              <PrimaryButton icon={Plus} onClick={handleNewAutomation}>
                Nueva
              </PrimaryButton>
            </div>

            <div className="space-y-4">
              {automatizaciones.map((auto, index) => (
                <motion.div
                  key={auto.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <GlassCard>
                    <div className="flex items-start gap-4">
                      <div
                        className="p-3 rounded-lg flex-shrink-0"
                        style={{ backgroundColor: '#F59E0B20' }}
                      >
                        <Zap size={24} style={{ color: '#F59E0B' }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-4 mb-3">
                          <div>
                            <h3 className="text-lg font-bold mb-2" style={{ color: theme.text }}>
                              {auto.nombre}
                            </h3>
                            <p className="text-sm mb-1" style={{ color: theme.textSecondary }}>
                              <strong>Disparador:</strong> {auto.trigger}
                            </p>
                            <p className="text-sm" style={{ color: theme.textSecondary }}>
                              <strong>Acción:</strong> {auto.accion}
                            </p>
                          </div>
                          <button
                            onClick={() => toggleAutomatizacion(auto.id)}
                            className="relative inline-flex h-6 w-11 items-center rounded-full transition-colors flex-shrink-0"
                            style={{ backgroundColor: auto.activa ? theme.accent : theme.border }}
                          >
                            <span
                              className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform"
                              style={{ transform: auto.activa ? 'translateX(24px)' : 'translateX(4px)' }}
                            />
                          </button>
                        </div>
                        <div className="flex items-center gap-2">
                          <div
                            className={`w-2 h-2 rounded-full`}
                            style={{ backgroundColor: auto.activa ? '#10B981' : '#6B7280' }}
                          />
                          <span className="text-sm font-medium" style={{ color: theme.textSecondary }}>
                            {auto.activa ? 'Activa' : 'Inactiva'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default Automatizaciones;