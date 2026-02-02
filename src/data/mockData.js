const now = new Date();
const today = now.toISOString().split('T')[0];
const tomorrow = new Date(now.setDate(now.getDate() + 1)).toISOString().split('T')[0];
const yesterday = new Date(now.setDate(now.getDate() - 2)).toISOString().split('T')[0];
const nextWeek = new Date(now.setDate(now.getDate() + 7)).toISOString().split('T')[0];

export const mockData = {
  tareas: [
    { 
      id: 1, 
      titulo: 'Revisión de protocolos COPAR', 
      descripcion: 'Actualizar la normativa vigente para el comité.',
      prioridad: 'alta', 
      fechaVencimiento: today, 
      asignadoId: 1, 
      estado: 'pendiente', 
      progreso: 30,
      postponeCount: 0,
      category: 'COPAR',
      tags: ['Normativa', 'Comité'],
      checklist: [
        { id: 'c1', text: 'Leer nueva resolución', done: true },
        { id: 'c2', text: 'Redactar minuta', done: false }
      ],
      audioUrl: null
    },
    { 
      id: 2, 
      titulo: 'Mantenimiento Eco Doppler', 
      descripcion: 'Coordinar con proveedor técnico la revisión semestral.',
      prioridad: 'media', 
      fechaVencimiento: tomorrow, 
      asignadoId: 2, 
      estado: 'en-progreso', 
      progreso: 60,
      postponeCount: 1,
      category: 'ECO/Imagenología',
      tags: ['Mantenimiento', 'Técnico'],
      checklist: [
        { id: 'c1', text: 'Contactar proveedor', done: true },
        { id: 'c2', text: 'Agendar fecha', done: true },
        { id: 'c3', text: 'Bloquear agenda', done: false }
      ],
      audioUrl: null
    },
    { 
      id: 3, 
      titulo: 'Auditoría de Fichas Clínicas', 
      descripcion: 'Revisión aleatoria de 20 fichas del mes anterior.',
      prioridad: 'alta', 
      fechaVencimiento: yesterday, 
      asignadoId: 3, 
      estado: 'completada', 
      progreso: 100,
      postponeCount: 0,
      category: 'Calidad/Auditoría',
      tags: ['Calidad', 'Clínico'],
      checklist: [],
      audioUrl: null
    },
    { 
      id: 4, 
      titulo: 'Planificación de Turnos Enfermería', 
      descripcion: 'Cerrar la malla de turnos para el próximo mes.',
      prioridad: 'alta', 
      fechaVencimiento: yesterday, 
      asignadoId: 4, 
      estado: 'vencida', 
      progreso: 10,
      postponeCount: 0,
      category: 'RRHH/Turnos',
      tags: ['RRHH', 'Enfermería'],
      checklist: [],
      audioUrl: null
    },
    { 
      id: 5, 
      titulo: 'Inventario de Insumos Básicos', 
      descripcion: 'Verificar stock de guantes y mascarillas.',
      prioridad: 'media', 
      fechaVencimiento: today, 
      asignadoId: 5, 
      estado: 'completada', 
      progreso: 100,
      postponeCount: 0,
      fechaCompletado: today,
      category: 'Abastecimiento',
      tags: ['Logística'],
      checklist: [],
      audioUrl: null
    },
    {
      id: 6,
      titulo: 'Capacitación IAAS',
      descripcion: 'Charla obligatoria para personal nuevo.',
      prioridad: 'media',
      fechaVencimiento: nextWeek,
      asignadoId: 2,
      estado: 'pendiente',
      progreso: 0,
      postponeCount: 0,
      category: 'Capacitación',
      tags: ['Personal', 'IAAS'],
      checklist: [],
      audioUrl: null
    },
    {
      id: 7,
      titulo: 'Reporte Mensual SOME',
      descripcion: 'Estadísticas de atenciones y cancelaciones.',
      prioridad: 'baja',
      fechaVencimiento: today,
      asignadoId: 1,
      estado: 'pendiente',
      progreso: 50,
      postponeCount: 0,
      category: null,
      tags: ['SOME/Controles'],
      checklist: [],
      audioUrl: null
    },
    {
      id: 8,
      titulo: 'Reunión Directiva',
      descripcion: 'Presentación de resultados trimestrales.',
      prioridad: 'alta',
      fechaVencimiento: tomorrow,
      asignadoId: 1,
      estado: 'pendiente',
      progreso: 0,
      postponeCount: 0,
      category: null,
      tags: [], // Should default to Administrativo
      checklist: [],
      audioUrl: null
    }
  ],
  inbox: [
    { id: 1, type: 'email', titulo: 'Cotización nuevo ecógrafo', contenido: 'Adjunto PDF con precios modelo X200.', fecha: today, convertedTo: null },
    { id: 2, type: 'idea', titulo: 'Mejorar sala de espera', contenido: 'Instalar pantalla con números de atención.', fecha: yesterday, convertedTo: null },
    { id: 3, type: 'nota', titulo: 'Llamar a Dr. Silva', contenido: 'Confirmar asistencia al congreso.', fecha: yesterday, convertedTo: null },
    { id: 4, type: 'audio', titulo: 'Nota de voz - Paciente 405', contenido: 'Observaciones sobre evolución...', fecha: today, convertedTo: null }
  ],
  reuniones: [
    { 
      id: 1, 
      titulo: 'Comité de Calidad', 
      fecha: today, 
      duracion: '60 min', 
      asistentes: ['Dra. Múñoz', 'Enf. Jefe'], 
      notas: 'Revisión de indicadores IAAS.',
      grabada: true, 
      transcripcion: 'Se analizó la tasa de infecciones...',
      acciones: [
        { id: 'a1', text: 'Actualizar protocolo de lavado de manos' },
        { id: 'a2', text: 'Programar capacitación' }
      ]
    },
    { 
      id: 2, 
      titulo: 'Coordinación SOME', 
      fecha: nextWeek, 
      duracion: '45 min', 
      asistentes: ['Jefe SOME', 'Admisión'], 
      notas: '',
      grabada: false, 
      transcripcion: null,
      acciones: []
    }
  ],
  compromisos: [
    { id: 1, titulo: 'Renovación Acreditación', ownerId: 1, fechaVencimiento: nextWeek, estado: 'en-seguimiento', notas: 'Documentación pendiente' },
    { id: 2, titulo: 'Evaluación de Desempeño', ownerId: 2, fechaVencimiento: today, estado: 'en-seguimiento', notas: 'Personal técnico' },
    { id: 3, titulo: 'Compra Insumos Críticos', ownerId: 3, fechaVencimiento: yesterday, estado: 'vencido', notas: 'Stock bajo' },
    { id: 4, titulo: 'Mantención Servidores', ownerId: 6, fechaVencimiento: yesterday, estado: 'completado', notas: 'OK' }
  ],
  equipo: [
    { id: 1, nombre: 'Dr. Juan Pérez', rol: 'Director Médico', email: 'juan@clinica.com', telefono: '+123456789', tags: ['Dirección', 'Médico'], notasConfidenciales: 'Líder clínico' },
    { id: 2, nombre: 'Enf. María García', rol: 'Enfermera Jefe', email: 'maria@clinica.com', telefono: '+987654321', tags: ['Enfermería', 'Gestión'], notasConfidenciales: 'Excelente gestión de turnos' },
    { id: 3, nombre: 'Ing. Carlos López', rol: 'Jefe Abastecimiento', email: 'carlos@clinica.com', telefono: '+1122334455', tags: ['Logística'], notasConfidenciales: '' },
    { id: 4, nombre: 'Ana Martínez', rol: 'Jefa SOME', email: 'ana@clinica.com', telefono: '+5544332211', tags: ['Admin', 'SOME'], notasConfidenciales: '' },
    { id: 5, nombre: 'Dra. Laura Fernández', rol: 'Radióloga', email: 'laura@clinica.com', telefono: '+6677889900', tags: ['Imagenología'], notasConfidenciales: '' },
    { id: 6, nombre: 'Pedro Sánchez', rol: 'Soporte TI', email: 'pedro@clinica.com', telefono: '+0099887766', tags: ['TI', 'Soporte'], notasConfidenciales: '' }
  ],
  plantillas: [
    { id: 1, titulo: 'Epicrisis', categoria: 'Clínico', cuerpo: 'Paciente: {{paciente}}\nDiagnóstico: {{diagnostico}}\nTratamiento: {{tratamiento}}' },
    { id: 2, titulo: 'Consentimiento Informado', categoria: 'Legal', cuerpo: 'Yo, {{paciente}}, declaro haber sido informado sobre el procedimiento {{procedimiento}}.' },
    { id: 3, titulo: 'Solicitud de Insumos', categoria: 'Abastecimiento', cuerpo: 'Solicito: {{producto}}\nCantidad: {{cantidad}}\nJustificación: {{motivo}}' }
  ],
  automatizaciones: [
    { id: 1, nombre: 'Alerta stock crítico', trigger: 'Stock < 10%', accion: 'Notificar abastecimiento', activa: true },
    { id: 2, nombre: 'Recordatorio turno', trigger: '24h antes del turno', accion: 'SMS a funcionario', activa: true },
    { id: 3, nombre: 'Confirmación cita', trigger: '48h antes de cita', accion: 'WhatsApp a paciente', activa: true },
    { id: 4, nombre: 'Reporte diario SOME', trigger: 'Diariamente 20:00', accion: 'Email a Dirección', activa: true }
  ]
};