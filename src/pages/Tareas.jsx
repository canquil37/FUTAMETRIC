import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '@/hooks/useTheme';
import { supabaseServices } from '@/services/supabaseServices';
import GlassCard from '@/components/GlassCard';
import Chip from '@/components/Chip';
import PrimaryButton from '@/components/PrimaryButton';
import { Plus, CheckSquare, Clock, ArrowUpRight, ArrowDownRight, X, Mic } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const Tareas = () => {
  const { theme } = useTheme();
  const { toast } = useToast();
  
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('hoy');
  const [selectedTask, setSelectedTask] = useState(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDesc, setNewTaskDesc] = useState('');
  const [newTaskPriority, setNewTaskPriority] = useState('media');

  const fetchTasks = async () => {
    try {
      const data = await supabaseServices.getTasks();
      setTasks(data || []);
    } catch (error) {
      toast({ variant: "destructive", title: "Error al cargar tareas", description: error.message });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleCreateTask = async () => {
    try {
      await supabaseServices.createTask({
        title: newTaskTitle,
        description: newTaskDesc,
        priority: newTaskPriority,
        due_date: new Date().toISOString().split('T')[0],
        status: 'pendiente',
        progress: 0,
        term: 'corto_plazo' // Default term value required by DB
      });
      toast({ title: "Tarea creada" });
      setIsCreateModalOpen(false);
      setNewTaskTitle('');
      setNewTaskDesc('');
      fetchTasks();
    } catch (error) {
      toast({ variant: "destructive", title: "Error", description: error.message });
    }
  };

  const handleUpdateTask = async (id, updates) => {
    try {
      await supabaseServices.updateTask(id, updates);
      setTasks(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t));
    } catch (error) {
      toast({ variant: "destructive", title: "Error", description: error.message });
    }
  };

  const handleQuickPostpone = async (e, task) => {
    e.stopPropagation();
    const newDate = new Date();
    newDate.setDate(newDate.getDate() + 1);
    
    await handleUpdateTask(task.id, { 
      due_date: newDate.toISOString().split('T')[0],
      postpone_count: (task.postpone_count || 0) + 1 
    });
    toast({ title: "Tarea pospuesta 1 día" });
  };

  const getFilteredTasks = () => {
    let filtered = tasks;
    const today = new Date().toISOString().split('T')[0];

    if (activeTab === 'hoy') {
      filtered = filtered.filter(t => t.due_date === today && t.status !== 'completada');
    } else if (activeTab === 'proximas') {
      filtered = filtered.filter(t => t.due_date > today && t.status !== 'completada');
    } else if (activeTab === 'atrasadas') {
      filtered = filtered.filter(t => t.due_date < today && t.status !== 'completada');
    } else if (activeTab === 'hechas') {
      filtered = filtered.filter(t => t.status === 'completada');
    }
    return filtered;
  };

  const currentTasks = getFilteredTasks();

  return (
    <>
      <Helmet>
        <title>Tareas - FUTAMETRIC</title>
      </Helmet>

      <div className="pt-20 pb-24 px-4 min-h-screen" style={{ backgroundColor: theme.background }}>
        <div className="max-w-7xl mx-auto">
          <div className="mb-6">
            <div className="flex justify-between items-center mb-4">
              <h1 className="text-3xl font-bold" style={{ color: theme.text }}>Tareas</h1>
              <PrimaryButton icon={Plus} onClick={() => setIsCreateModalOpen(true)}>Nueva</PrimaryButton>
            </div>
            
            <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
              {['hoy', 'proximas', 'atrasadas', 'hechas'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className="px-4 py-2 rounded-full font-medium capitalize transition-colors"
                  style={{ 
                    backgroundColor: activeTab === tab ? theme.accent : theme.surface,
                    color: activeTab === tab ? '#000000' : theme.text
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {loading ? (
               <div className="text-center py-10">Cargando tareas...</div>
            ) : currentTasks.length === 0 ? (
               <div className="text-center py-10 opacity-60">No hay tareas en esta vista.</div>
            ) : (
              currentTasks.map(task => (
                <GlassCard 
                  key={task.id} 
                  onClick={() => setSelectedTask(task)} 
                  className="cursor-pointer group relative overflow-hidden"
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-bold text-lg" style={{ color: theme.text }}>{task.title}</h3>
                          <Chip size="sm" color={task.priority === 'alta' ? 'danger' : task.priority === 'media' ? 'warning' : 'info'}>
                            {task.priority}
                          </Chip>
                        </div>
                        <p className="text-sm truncate" style={{ color: theme.textSecondary }}>{task.description}</p>
                      </div>
                    </div>

                    <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className="h-full transition-all duration-300"
                        style={{ width: `${task.progress || 0}%`, backgroundColor: theme.accentBlue }}
                      />
                    </div>

                    <div className="flex items-center gap-2 mt-1">
                      <button 
                        onClick={(e) => { e.stopPropagation(); handleUpdateTask(task.id, { status: 'completada', progress: 100 }); }}
                        className="p-2 rounded-lg hover:bg-green-500/20 text-green-600 transition-colors"
                        title="Marcar como hecho"
                      >
                        <CheckSquare size={18} />
                      </button>
                      <button 
                        onClick={(e) => handleQuickPostpone(e, task)}
                        className="p-2 rounded-lg hover:bg-yellow-500/20 text-yellow-600 transition-colors"
                        title="Posponer 1 día"
                      >
                        <Clock size={18} />
                      </button>
                    </div>
                  </div>
                </GlassCard>
              ))
            )}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isCreateModalOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
               initial={{ opacity: 0, scale: 0.95 }}
               animate={{ opacity: 1, scale: 1 }}
               exit={{ opacity: 0, scale: 0.95 }}
               className="w-full max-w-md rounded-2xl p-6 shadow-2xl"
               style={{ backgroundColor: theme.surface }}
            >
              <h2 className="text-xl font-bold mb-4" style={{ color: theme.text }}>Nueva Tarea</h2>
              <div className="space-y-4">
                <input 
                  placeholder="Título" 
                  className="w-full p-3 rounded-lg bg-gray-50 border-none outline-none"
                  value={newTaskTitle}
                  onChange={e => setNewTaskTitle(e.target.value)}
                />
                <textarea 
                  placeholder="Descripción" 
                  className="w-full p-3 rounded-lg bg-gray-50 border-none outline-none h-24 resize-none"
                  value={newTaskDesc}
                  onChange={e => setNewTaskDesc(e.target.value)}
                />
                <select 
                   className="w-full p-2 rounded-lg bg-gray-50"
                   value={newTaskPriority}
                   onChange={e => setNewTaskPriority(e.target.value)}
                >
                  <option value="baja">Baja</option>
                  <option value="media">Media</option>
                  <option value="alta">Alta</option>
                </select>
                <div className="flex gap-3 pt-2">
                  <button onClick={() => setIsCreateModalOpen(false)} className="flex-1 py-3 rounded-lg bg-gray-100 font-bold">Cancelar</button>
                  <button onClick={handleCreateTask} className="flex-1 py-3 rounded-lg font-bold" style={{ backgroundColor: theme.accent }}>Crear</button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Tareas;