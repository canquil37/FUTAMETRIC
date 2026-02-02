import React, { createContext, useState, useContext, useEffect } from 'react';
import { mockData } from '@/data/mockData';
import { useToast } from '@/components/ui/use-toast';

export const DataContext = createContext();

export const DataProvider = ({ children }) => {
  const [tareas, setTareas] = useState(mockData.tareas);
  const [inbox, setInbox] = useState(mockData.inbox);
  const [reuniones, setReuniones] = useState(mockData.reuniones);
  const [compromisos, setCompromisos] = useState(mockData.compromisos);
  const [equipo, setEquipo] = useState(mockData.equipo);
  const [plantillas, setPlantillas] = useState(mockData.plantillas);
  const [automatizaciones, setAutomatizaciones] = useState(mockData.automatizaciones);
  const [kpiMetrics, setKpiMetrics] = useState({});
  const { toast } = useToast();

  // --- KPI Calculation Helpers ---
  const calculateKPIs = () => {
    const totalTasks = tareas.length;
    const doneTasks = tareas.filter(t => t.estado === 'completada').length;
    const completionRate = totalTasks ? Math.round((doneTasks / totalTasks) * 100) : 0;
    
    const postponed = tareas.reduce((acc, t) => acc + (t.postponeCount || 0), 0);
    const postponeRate = totalTasks ? Math.round((postponed / totalTasks) * 100) : 0; // rough metric
    
    const now = new Date().toISOString().split('T')[0];
    const overdueCount = tareas.filter(t => t.estado !== 'completada' && t.fechaVencimiento < now).length;
    
    // Mock metric for avg time
    const avgTimeToDone = "2.3 días";
    
    const tasksDoneThisWeek = doneTasks; // Mock simplicity
    const tasksCreatedThisWeek = totalTasks; // Mock simplicity

    setKpiMetrics({
      completionRate,
      postponeRate,
      overdueCount,
      avgTimeToDone,
      tasksDoneThisWeek,
      tasksCreatedThisWeek
    });
  };

  useEffect(() => {
    calculateKPIs();
  }, [tareas]); // Recalculate when tasks change

  // --- Tareas CRUD ---
  const addTarea = (tarea) => {
    const newTarea = { ...tarea, id: Date.now(), progreso: 0, postponeCount: 0, checklist: [] };
    setTareas(prev => [...prev, newTarea]);
    toast({ title: 'Tarea creada', description: 'La tarea se ha creado exitosamente' });
  };

  const updateTarea = (id, updatedTarea) => {
    setTareas(prev => prev.map(t => t.id === id ? { ...t, ...updatedTarea } : t));
    // toast({ title: 'Actualizado', description: 'Tarea actualizada' }); // Optional to avoid spam
  };

  const deleteTarea = (id) => {
    setTareas(prev => prev.filter(t => t.id !== id));
    toast({ title: 'Eliminado', description: 'Tarea eliminada' });
  };

  const postponeTarea = (id, days) => {
    const tarea = tareas.find(t => t.id === id);
    if (!tarea) return;
    
    const currentDueDate = new Date(tarea.fechaVencimiento);
    currentDueDate.setDate(currentDueDate.getDate() + days);
    
    updateTarea(id, { 
      fechaVencimiento: currentDueDate.toISOString().split('T')[0],
      postponeCount: (tarea.postponeCount || 0) + 1 
    });
    toast({ title: 'Pospuesto', description: `Tarea pospuesta ${days} día(s)` });
  };

  // --- Inbox CRUD & Conversion ---
  const addInboxItem = (item) => {
    setInbox(prev => [{ ...item, id: Date.now(), fecha: new Date().toISOString().split('T')[0], convertedTo: null }, ...prev]);
    toast({ title: 'Capturado', description: 'Elemento añadido al Inbox' });
  };

  const convertInboxItem = (id, targetType) => {
    const item = inbox.find(i => i.id === id);
    if (!item) return;

    if (targetType === 'tarea') {
      addTarea({ titulo: item.titulo, descripcion: item.contenido, estado: 'pendiente', prioridad: 'media', fechaVencimiento: new Date().toISOString().split('T')[0], asignadoId: 1 }); // Default self assign
    } else if (targetType === 'reunion') {
      addReunion({ titulo: item.titulo, notas: item.contenido, fecha: new Date().toISOString().split('T')[0], asistentes: [] });
    } else if (targetType === 'plantilla') {
      addPlantilla({ titulo: item.titulo, cuerpo: item.contenido, categoria: 'Borrador' });
    }

    setInbox(prev => prev.map(i => i.id === id ? { ...i, convertedTo: targetType } : i));
  };
  
  const deleteInboxItem = (id) => {
    setInbox(prev => prev.filter(i => i.id !== id));
  };

  // --- Reuniones CRUD ---
  const addReunion = (reunion) => {
    setReuniones(prev => [...prev, { ...reunion, id: Date.now(), grabada: false, acciones: [] }]);
    toast({ title: 'Reunión creada' });
  };
  
  const updateReunion = (id, data) => {
    setReuniones(prev => prev.map(r => r.id === id ? {...r, ...data} : r));
  };

  const deleteReunion = (id) => {
    setReuniones(prev => prev.filter(r => r.id !== id));
    toast({ title: 'Reunión eliminada' });
  };

  // --- Plantillas CRUD ---
  const addPlantilla = (plantilla) => {
    setPlantillas(prev => [...prev, { ...plantilla, id: Date.now() }]);
    toast({ title: 'Plantilla creada' });
  };

  const deletePlantilla = (id) => {
    setPlantillas(prev => prev.filter(p => p.id !== id));
    toast({ title: 'Plantilla eliminada' });
  };

  // --- Compromisos CRUD ---
  const addCompromiso = (compromiso) => {
    setCompromisos(prev => [...prev, { ...compromiso, id: Date.now() }]);
    toast({ title: 'Compromiso creado' });
  };
  
  const updateCompromiso = (id, data) => {
    setCompromisos(prev => prev.map(c => c.id === id ? {...c, ...data} : c));
  };

  const deleteCompromiso = (id) => {
    setCompromisos(prev => prev.filter(c => c.id !== id));
    toast({ title: 'Compromiso eliminado' });
  };

  // --- Equipo CRUD ---
  const addMiembro = (miembro) => {
    setEquipo(prev => [...prev, { ...miembro, id: Date.now() }]);
    toast({ title: 'Miembro añadido' });
  };

  const updateMiembro = (id, data) => {
    setEquipo(prev => prev.map(m => m.id === id ? {...m, ...data} : m));
    toast({ title: 'Miembro actualizado' });
  };

  const deleteMiembro = (id) => {
    setEquipo(prev => prev.filter(m => m.id !== id));
    toast({ title: 'Miembro eliminado' });
  };

  const toggleAutomatizacion = (id) => {
    setAutomatizaciones(prev => prev.map(a => 
      a.id === id ? { ...a, activa: !a.activa } : a
    ));
  };

  return (
    <DataContext.Provider value={{
      tareas, addTarea, updateTarea, deleteTarea, postponeTarea,
      inbox, addInboxItem, convertInboxItem, deleteInboxItem,
      reuniones, addReunion, updateReunion, deleteReunion,
      compromisos, addCompromiso, updateCompromiso, deleteCompromiso,
      equipo, addMiembro, updateMiembro, deleteMiembro,
      plantillas, addPlantilla, deletePlantilla,
      automatizaciones, toggleAutomatizacion,
      kpiMetrics
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within DataProvider');
  }
  return context;
};