import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { useTheme } from '@/hooks/useTheme';
import { useData } from '@/context/DataContext';
import GlassCard from '@/components/GlassCard';
import PrimaryButton from '@/components/PrimaryButton';
import Chip from '@/components/Chip';
import { Plus, Mail, Phone, Lock } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const Equipo = () => {
  const { theme } = useTheme();
  const { equipo } = useData();
  const { toast } = useToast();

  const handleSendEmail = (email) => {
    toast({ title: `Correo enviado a ${email}`, description: 'Simulación exitosa' });
  };

  return (
    <>
      <Helmet>
        <title>Equipo - FUTAMETRIC</title>
      </Helmet>

      <div className="pt-20 pb-24 px-4 min-h-screen" style={{ backgroundColor: theme.background }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-bold" style={{ color: theme.text }}>Equipo</h1>
            <PrimaryButton icon={Plus} onClick={() => toast({ title: 'Mock' })}>Agregar</PrimaryButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             {equipo.map(miembro => (
               <GlassCard key={miembro.id}>
                  <div className="flex items-start gap-4 mb-4">
                     <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center text-xl font-bold text-gray-700">
                        {miembro.nombre.charAt(0)}
                     </div>
                     <div>
                        <h3 className="text-lg font-bold" style={{ color: theme.text }}>{miembro.nombre}</h3>
                        <p className="text-sm" style={{ color: theme.textSecondary }}>{miembro.rol}</p>
                        <div className="flex flex-wrap gap-1 mt-2">
                           {miembro.tags?.map(tag => (
                              <Chip key={tag} size="sm">{tag}</Chip>
                           ))}
                        </div>
                     </div>
                  </div>
                  
                  <div className="space-y-2 mb-4 text-sm" style={{ color: theme.text }}>
                     <div className="flex items-center gap-2">
                        <Mail size={16} className="text-gray-400" /> {miembro.email}
                     </div>
                     <div className="flex items-center gap-2">
                        <Phone size={16} className="text-gray-400" /> {miembro.telefono}
                     </div>
                  </div>

                  {miembro.notasConfidenciales && (
                     <div className="p-3 bg-yellow-50 border border-yellow-100 rounded text-xs text-yellow-800 mb-4 flex gap-2">
                        <Lock size={14} className="flex-shrink-0 mt-0.5" />
                        <span className="italic">{miembro.notasConfidenciales}</span>
                     </div>
                  )}

                  <div className="grid grid-cols-2 gap-3">
                     <button 
                       onClick={() => handleSendEmail(miembro.email)}
                       className="py-2 rounded bg-gray-100 hover:bg-gray-200 text-sm font-bold text-gray-700 transition-colors"
                     >
                       Contactar
                     </button>
                     <button className="py-2 rounded bg-gray-100 hover:bg-gray-200 text-sm font-bold text-gray-700 transition-colors">
                       Editar
                     </button>
                  </div>
               </GlassCard>
             ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Equipo;