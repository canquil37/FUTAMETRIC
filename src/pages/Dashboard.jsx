import React, { useState, useMemo } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '@/hooks/useTheme';
import { useData } from '@/context/DataContext';
import StatCard from '@/components/StatCard';
import GlassCard from '@/components/GlassCard';
import CategoryBreakdownCard from '@/components/CategoryBreakdownCard';
import { CheckSquare, AlertCircle, Clock, TrendingUp, X, Activity } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { getCategoryFromTask } from '@/utils/taskUtils';

const Dashboard = () => {
  const { theme } = useTheme();
  const { kpiMetrics, tareas, reuniones, compromisos } = useData();
  const { toast } = useToast();
  const [showReport, setShowReport] = useState(false);

  const handleShowReport = () => {
    setShowReport(true);
  };

  const recentActivity = [
    ...tareas.slice(0, 2).map(t => ({ text: `Tarea creada: ${t.titulo}`, time: 'Hoy' })),
    ...reuniones.slice(0, 1).map(r => ({ text: `Reunión: ${r.titulo}`, time: 'Hoy' })),
    ...compromisos.slice(0, 1).map(c => ({ text: `Compromiso: ${c.titulo}`, time: 'Ayer' }))
  ];

  // Calculate dynamic category statistics
  const categoryStats = useMemo(() => {
    if (!tareas || tareas.length === 0) return [];

    const stats = {};
    
    tareas.forEach(task => {
      const category = getCategoryFromTask(task);
      if (!stats[category]) {
        stats[category] = { name: category, total: 0, completed: 0 };
      }
      stats[category].total += 1;
      const isCompleted = task.estado === 'completada' || task.status === 'completada' || task.progreso === 100;
      if (isCompleted) {
        stats[category].completed += 1;
      }
    });

    return Object.values(stats)
      .map(stat => ({
        ...stat,
        percentage: stat.total > 0 ? Math.round((stat.completed / stat.total) * 100) : 0
      }))
      .sort((a, b) => b.total - a.total);
  }, [tareas]);

  return (
    <>
      <Helmet>
        <title>Dashboard - FUTAMETRIC</title>
        <meta name="description" content="Panel principal de métricas y KPIs" />
      </Helmet>

      <div className="pt-24 pb-32 min-h-screen" style={{ backgroundColor: theme.background }}>
        <div className="w-full px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-8">
              <h1 className="text-3xl font-bold tracking-tight" style={{ color: theme.text }}>
                Buenos días, <span style={{ color: theme.accent }}>Director</span>
              </h1>
              <p className="text-sm opacity-60" style={{ color: theme.textSecondary }}>Aquí está el resumen de tu clínica hoy.</p>
            </div>

            {/* Main KPI Cards - Top Section */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <StatCard
                icon={CheckSquare}
                label="Eficiencia"
                value={`${kpiMetrics.completionRate}%`}
                trend={`${kpiMetrics.tasksDoneThisWeek} completadas`}
              />
              <StatCard
                icon={Clock}
                label="Pospuestas"
                value={`${kpiMetrics.postponeRate}%`}
                trend="Tendencia estable"
              />
              <StatCard
                icon={AlertCircle}
                label="Críticas"
                value={kpiMetrics.overdueCount}
                trend="Requiere atención"
              />
              <StatCard
                icon={TrendingUp}
                label="Tiempo Promedio"
                value={kpiMetrics.avgTimeToDone}
                trend="Resolución"
              />
            </div>

            {/* Middle Section: Rendimiento & Resumen Hoy */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              <GlassCard className="lg:col-span-2">
                <div className="flex items-center justify-between mb-6">
                   <h2 className="text-xl font-bold" style={{ color: theme.text }}>Rendimiento</h2>
                   <div className="flex gap-2 text-xs">
                      <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/60">Semana</span>
                      <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/60">Mes</span>
                   </div>
                </div>
                
                {/* Mock Chart Visualization */}
                <div className="h-48 flex items-end justify-between gap-3 px-2 pb-2">
                  {[40, 60, 30, 80, 50, 90, 70].map((h, i) => (
                    <div key={i} className="w-full relative group">
                      <div 
                        className="w-full rounded-t-lg transition-all duration-500 hover:opacity-80 relative overflow-hidden"
                        style={{ height: `${h}%`, backgroundColor: i === 5 ? theme.accent : 'rgba(255,255,255,0.1)' }}
                      >
                         <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                      </div>
                      <div className="text-[10px] font-bold text-center mt-3 uppercase tracking-wider" style={{ color: theme.textSecondary }}>
                        {['L', 'M', 'M', 'J', 'V', 'S', 'D'][i]}
                      </div>
                    </div>
                  ))}
                </div>
              </GlassCard>

              <GlassCard>
                <h2 className="text-xl font-bold mb-6" style={{ color: theme.text }}>Resumen Hoy</h2>
                <div className="space-y-5">
                  <div className="flex justify-between items-center pb-3 border-b border-white/5">
                    <span className="text-sm font-medium" style={{ color: theme.textSecondary }}>Tareas Nuevas</span>
                    <span className="text-xl font-bold" style={{ color: theme.text }}>{kpiMetrics.tasksCreatedThisWeek}</span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-white/5">
                    <span className="text-sm font-medium" style={{ color: theme.textSecondary }}>Reuniones</span>
                    <span className="text-xl font-bold" style={{ color: theme.text }}>{reuniones.length}</span>
                  </div>
                  <button 
                    onClick={handleShowReport}
                    className="w-full py-3 rounded-full font-bold text-sm mt-2 transition-all hover:scale-105 shadow-lg"
                    style={{ 
                      background: `linear-gradient(135deg, ${theme.accent}20, ${theme.accent}10)`,
                      border: `1px solid ${theme.accent}40`,
                      color: theme.accent 
                    }}
                  >
                    Ver informe completo
                  </button>
                </div>
              </GlassCard>
            </div>

            {/* Bottom Section: Recent Activity */}
            <div className="w-full">
              <h2 className="text-xl font-bold mb-4" style={{ color: theme.text }}>
                Actividad Reciente
              </h2>
              <GlassCard>
                <div className="space-y-6">
                  {recentActivity.map((activity, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <div className="p-2.5 rounded-full mt-0.5 bg-gradient-to-br from-white/5 to-white/10 border border-white/5 shadow-inner">
                        <Activity size={16} className="text-blue-400" />
                      </div>
                      <div>
                        <p className="font-medium text-sm" style={{ color: theme.text }}>{activity.text}</p>
                        <p className="text-xs mt-1" style={{ color: theme.textSecondary }}>{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Monthly Report Modal */}
      <AnimatePresence>
        {showReport && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl p-8 shadow-2xl border border-white/10"
              style={{ backgroundColor: theme.glassBg }}
            >
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h2 className="text-2xl font-bold" style={{ color: theme.text }}>Informe Mensual</h2>
                  <p className="text-sm text-white/50">Enero 2026</p>
                </div>
                <button 
                  onClick={() => setShowReport(false)} 
                  className="p-2.5 hover:bg-white/10 rounded-full transition-colors border border-transparent hover:border-white/10"
                >
                  <X size={20} style={{ color: theme.text }} />
                </button>
              </div>
              
              <div className="space-y-8">
                <div className="grid grid-cols-2 gap-4">
                   <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
                      <h3 className="font-bold mb-2 text-sm text-gray-400 uppercase tracking-wider">Total Tareas</h3>
                      <p className="text-4xl font-bold" style={{ color: theme.accent }}>{tareas.length}</p>
                   </div>
                   <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
                      <h3 className="font-bold mb-2 text-sm text-gray-400 uppercase tracking-wider">Eficiencia</h3>
                      <p className="text-4xl font-bold" style={{ color: theme.accentBlue }}>{kpiMetrics.completionRate}%</p>
                   </div>
                </div>
                
                {/* Dynamic Category Breakdown */}
                <div className="pt-2">
                   <h3 className="font-bold mb-4 text-lg" style={{ color: theme.text }}>Desglose por Categoría</h3>
                   <div className="p-6 rounded-2xl border border-white/10 bg-black/20">
                     <CategoryBreakdownCard categoryData={categoryStats} />
                   </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Dashboard;