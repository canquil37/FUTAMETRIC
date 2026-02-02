import React, { useState, useEffect } from 'react';
import { Home, Inbox, CheckSquare, Calendar, MoreHorizontal, Video, Zap, FileText, Target, Users, Settings } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTheme } from '@/hooks/useTheme';
import { motion } from 'framer-motion';

const BottomNav = ({ onMoreClick }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { theme } = useTheme();
  
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1024);

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Configuration for special colors
  const getItemStyles = (item, isActive) => {
    let activeColor = theme.accent;
    let glowColor = theme.accent;
    
    if (item.path === '/reuniones') {
      activeColor = '#EF4444'; // Red-500
      glowColor = '#DC2626';   // Red-600
    } else if (item.path === '/automatizaciones') {
      activeColor = '#F59E0B'; // Amber-500
      glowColor = '#D97706';   // Amber-600
    }

    return {
      color: isActive ? activeColor : (theme.currentTheme === 'white' ? '#94a3b8' : '#64748b'), // Slate-400/300ish
      glow: isActive ? `0 0 10px ${glowColor}60` : 'none',
      activeColor
    };
  };

  const allItems = [
    { icon: Home, label: 'Inicio', path: '/' },
    { icon: Inbox, label: 'Inbox', path: '/inbox' },
    { icon: CheckSquare, label: 'Tareas', path: '/tareas' },
    { icon: Calendar, label: 'Agenda', path: '/calendario' },
    { icon: Video, label: 'Reuniones', path: '/reuniones' },
    { icon: Zap, label: 'Automatizaciones', path: '/automatizaciones' },
    { icon: FileText, label: 'Plantillas', path: '/plantillas' },
    { icon: Target, label: 'Compromisos', path: '/compromisos' },
    { icon: Users, label: 'Equipo', path: '/equipo' },
    { icon: Settings, label: 'Configuración', path: '/configuracion' }
  ];

  const mobileItems = [
    { icon: Home, label: 'Inicio', path: '/' },
    { icon: Inbox, label: 'Inbox', path: '/inbox' },
    { icon: CheckSquare, label: 'Tareas', path: '/tareas' },
    { icon: Calendar, label: 'Agenda', path: '/calendario' },
    { icon: Video, label: 'Reuniones', path: '/reuniones' },
    { icon: Zap, label: 'Auto...', path: '/automatizaciones' },
    { icon: MoreHorizontal, label: 'Menú', action: onMoreClick }
  ];

  const navItems = isDesktop ? allItems : mobileItems;

  const handleNavClick = (item) => {
    if (item.action) {
      item.action();
    } else {
      navigate(item.path);
    }
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 flex justify-center pb-6 z-50 pointer-events-none">
      <motion.div 
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, type: "spring", stiffness: 100, damping: 20 }}
        className={`pointer-events-auto backdrop-blur-xl shadow-2xl flex items-center transition-all duration-300 ${
          isDesktop 
            ? 'px-4 py-2 rounded-full justify-between gap-1 max-w-[95%] w-auto' 
            : 'px-2 py-2 rounded-3xl gap-1 w-[95%] max-w-md justify-between'
        }`}
        style={{ 
          backgroundColor: isDesktop ? theme.glassBg : 'rgba(15, 23, 42, 0.9)',
          border: `1px solid ${theme.glassBorder}`,
          boxShadow: '0 10px 40px -10px rgba(0,0,0,0.5)'
        }}
      >
        {navItems.map((item, index) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          const styles = getItemStyles(item, isActive);
          
          return (
            <React.Fragment key={index}>
              {/* Separator for desktop */}
              {isDesktop && index > 0 && (
                <div className="h-6 w-[1px] bg-white/5 mx-1 shrink-0" />
              )}
              
              <motion.button
                whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.05)' }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleNavClick(item)}
                className={`flex flex-col items-center justify-center transition-all relative overflow-hidden group shrink-0 ${
                  isDesktop 
                    ? 'px-4 h-12 rounded-xl flex-1 min-w-[80px]' 
                    : 'flex-1 h-14 rounded-xl min-w-0'
                }`}
              >
                {/* Active Indicator Background (Subtle) */}
                <div 
                  className={`absolute inset-0 transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-0'}`}
                  style={{ 
                    background: isActive && !isDesktop
                      ? `linear-gradient(to bottom, transparent, ${styles.activeColor}15)` 
                      : 'transparent'
                  }} 
                />
                
                <Icon 
                  size={isDesktop ? 18 : 20} 
                  strokeWidth={isActive ? 2.5 : 2}
                  style={{ 
                    color: styles.color,
                    filter: isActive ? `drop-shadow(${styles.glow})` : 'none'
                  }}
                  className="transition-colors duration-300 mb-1 relative z-10"
                />
                
                <span 
                  className={`font-medium tracking-wide transition-colors duration-300 truncate w-full text-center px-0.5 relative z-10 ${
                    isDesktop ? 'text-[10px]' : 'text-[9px]'
                  }`}
                  style={{ color: styles.color }}
                >
                  {item.label}
                </span>
                
                {/* Active Dot Indicator */}
                {isActive && (
                  <motion.div 
                    layoutId="navIndicator"
                    className={`absolute bottom-0.5 bg-current rounded-full ${isDesktop ? 'w-1.5 h-1.5' : 'w-1 h-1'}`}
                    style={{ backgroundColor: styles.activeColor }}
                  />
                )}
              </motion.button>
            </React.Fragment>
          );
        })}
      </motion.div>
    </div>
  );
};

export default BottomNav;