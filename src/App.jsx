import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '@/context/ThemeContext';
import { AuthProvider } from '@/contexts/SupabaseAuthContext';
import { DataProvider } from '@/context/DataContext'; 
import { Toaster } from '@/components/ui/toaster';
import TopAppBar from '@/components/TopAppBar';
import BottomNav from '@/components/BottomNav';
import ModalSheet from '@/components/ModalSheet';
import SearchModal from '@/components/SearchModal';
import QuickAddModal from '@/components/QuickAddModal';
import ProtectedRoute from '@/components/ProtectedRoute';

// Pages
import Dashboard from '@/pages/Dashboard';
import Inbox from '@/pages/Inbox';
import Tareas from '@/pages/Tareas';
import Calendario from '@/pages/Calendario';
import Reuniones from '@/pages/Reuniones';
import Plantillas from '@/pages/Plantillas';
import Compromisos from '@/pages/Compromisos';
import Automatizaciones from '@/pages/Automatizaciones';
import Equipo from '@/pages/Equipo';
import Configuracion from '@/pages/Configuracion';
import LoginPage from '@/pages/LoginPage';
import SignUpPage from '@/pages/SignUpPage';

// Hooks
import { useUserSettings } from '@/hooks/useUserSettings';

const AppContent = () => {
  const [isMoreModalOpen, setIsMoreModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [isQuickAddModalOpen, setIsQuickAddModalOpen] = useState(false);
  
  // Load user settings
  useUserSettings();

  return (
    <div className="min-h-screen">
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        
        {/* Protected Routes Wrapper */}
        <Route element={<ProtectedRoute />}>
           <Route 
             path="/*" 
             element={
               <>
                 <TopAppBar 
                   onSearchClick={() => setIsSearchModalOpen(true)}
                   onQuickAddClick={() => setIsQuickAddModalOpen(true)}
                 />
                 
                 <Routes>
                   <Route path="/" element={<Dashboard />} />
                   <Route path="/inbox" element={<Inbox />} />
                   <Route path="/tareas" element={<Tareas />} />
                   <Route path="/calendario" element={<Calendario />} />
                   <Route path="/reuniones" element={<Reuniones />} />
                   <Route path="/plantillas" element={<Plantillas />} />
                   <Route path="/compromisos" element={<Compromisos />} />
                   <Route path="/automatizaciones" element={<Automatizaciones />} />
                   <Route path="/equipo" element={<Equipo />} />
                   <Route path="/configuracion" element={<Configuracion />} />
                 </Routes>

                 <BottomNav onMoreClick={() => setIsMoreModalOpen(true)} />
                 
                 <ModalSheet 
                   isOpen={isMoreModalOpen} 
                   onClose={() => setIsMoreModalOpen(false)} 
                 />
                 
                 <SearchModal 
                   isOpen={isSearchModalOpen} 
                   onClose={() => setIsSearchModalOpen(false)} 
                 />
                 
                 <QuickAddModal 
                   isOpen={isQuickAddModalOpen} 
                   onClose={() => setIsQuickAddModalOpen(false)} 
                 />
               </>
             } 
           />
        </Route>
      </Routes>
      <Toaster />
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <DataProvider>
          <Router>
            <AppContent />
          </Router>
        </DataProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;