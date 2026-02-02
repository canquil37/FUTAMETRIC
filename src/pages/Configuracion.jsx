import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useTheme } from '@/hooks/useTheme';
import { useUserSettings } from '@/hooks/useUserSettings';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import GlassCard from '@/components/GlassCard';
import PrimaryButton from '@/components/PrimaryButton';
import SecondaryButton from '@/components/SecondaryButton';
import { User, Palette, LogOut, Save, Shield, Bell } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const Configuracion = () => {
  const { theme } = useTheme();
  const { settings, updateSettings, loading: settingsLoading } = useUserSettings();
  const { user, signOut } = useAuth();
  const { toast } = useToast();
  
  const [localTheme, setLocalTheme] = useState('darkPro');
  const [notifications, setNotifications] = useState(true);

  useEffect(() => {
    if (settings) {
      setLocalTheme(settings.theme || 'darkPro');
      setNotifications(settings.notifications_enabled);
    }
  }, [settings]);

  const handleSave = async () => {
    try {
      await updateSettings({ 
        theme: localTheme,
        notifications_enabled: notifications
      });
      toast({ title: 'Configuración guardada', description: 'Tus preferencias han sido actualizadas.' });
    } catch (error) {
      toast({ variant: 'destructive', title: 'Error', description: error.message });
    }
  };

  const handleSignOut = async () => {
    await signOut();
  };

  return (
    <>
      <Helmet>
        <title>Configuración - FUTAMETRIC</title>
      </Helmet>

      <div className="pt-24 pb-32 px-4 min-h-screen" style={{ backgroundColor: theme.background }}>
        <div className="max-w-2xl mx-auto">
          <h1 className="text-3xl font-bold mb-8 text-center" style={{ color: theme.text }}>
            Configuración
          </h1>

          <div className="space-y-6">
            <GlassCard>
              <div className="flex items-center gap-4 mb-6 pb-4 border-b border-white/10">
                 <div className="p-3 rounded-full bg-gradient-to-br from-amber-500/20 to-amber-600/20">
                   <User size={24} style={{ color: theme.accent }} />
                 </div>
                 <div>
                   <h2 className="text-xl font-bold" style={{ color: theme.text }}>Perfil</h2>
                   <p className="text-xs text-white/50">Gestiona tu información personal</p>
                 </div>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider mb-2 block" style={{ color: theme.textSecondary }}>Email</label>
                  <div className="w-full p-4 rounded-xl bg-white/5 border border-white/10 text-white/70 flex items-center gap-3">
                    <User size={18} />
                    {user?.email}
                  </div>
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider mb-2 block" style={{ color: theme.textSecondary }}>ID de Usuario</label>
                  <div className="w-full p-4 rounded-xl bg-white/5 border border-white/10 text-white/50 font-mono text-sm">
                    {user?.id}
                  </div>
                </div>
              </div>
            </GlassCard>

            <GlassCard>
               <div className="flex items-center gap-4 mb-6 pb-4 border-b border-white/10">
                  <div className="p-3 rounded-full bg-gradient-to-br from-blue-500/20 to-blue-600/20">
                    <Palette size={24} className="text-blue-400" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold" style={{ color: theme.text }}>Apariencia</h2>
                    <p className="text-xs text-white/50">Personaliza la interfaz</p>
                  </div>
               </div>
               
               <div className="grid grid-cols-2 gap-3 mb-6">
                  {['darkPro', 'darkNormal', 'blue', 'white'].map(id => (
                     <button
                        key={id}
                        onClick={() => setLocalTheme(id)}
                        className={`p-4 rounded-xl border text-left capitalize transition-all relative overflow-hidden group`}
                        style={{ 
                          backgroundColor: localTheme === id ? `${theme.accent}15` : 'rgba(255,255,255,0.03)',
                          borderColor: localTheme === id ? theme.accent : 'rgba(255,255,255,0.1)'
                        }}
                     >
                        <span className={`block font-medium ${localTheme === id ? 'text-amber-400' : 'text-gray-400'}`}>
                          {id.replace(/([A-Z])/g, ' $1').trim()}
                        </span>
                        {localTheme === id && (
                          <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.5)]"></div>
                        )}
                     </button>
                  ))}
               </div>

               <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10">
                 <div className="flex items-center gap-3">
                   <Bell size={20} className="text-gray-400" />
                   <span className="text-sm font-medium" style={{ color: theme.text }}>Notificaciones</span>
                 </div>
                 <button
                    onClick={() => setNotifications(!notifications)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors`}
                    style={{ backgroundColor: notifications ? theme.accent : 'rgba(255,255,255,0.2)' }}
                 >
                    <span
                      className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform shadow-sm"
                      style={{ transform: notifications ? 'translateX(24px)' : 'translateX(4px)' }}
                    />
                 </button>
               </div>
            </GlassCard>
            
            <div className="flex flex-col gap-3 pt-4">
               <PrimaryButton icon={Save} onClick={handleSave} fullWidth disabled={settingsLoading}>
                  {settingsLoading ? 'Guardando...' : 'Guardar Cambios'}
               </PrimaryButton>
               
               <SecondaryButton 
                  icon={LogOut} 
                  onClick={handleSignOut}
                  fullWidth
                  className="!border-red-500/30 !text-red-400 hover:!bg-red-500/10"
               >
                  Cerrar Sesión
               </SecondaryButton>
            </div>
          </div>
          
          <p className="text-center text-xs text-gray-500 mt-8">
            FUTAMETRIC v1.2.0 • Build 2026.01.23
          </p>
        </div>
      </div>
    </>
  );
};

export default Configuracion;