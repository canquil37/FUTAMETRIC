import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '@/hooks/useTheme';
import { useData } from '@/context/DataContext';
import GlassCard from '@/components/GlassCard';
import PrimaryButton from '@/components/PrimaryButton';
import Chip from '@/components/Chip';
import { Plus, FileText, Copy, X } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const Plantillas = () => {
  const { theme } = useTheme();
  const { plantillas } = useData();
  const { toast } = useToast();
  
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [formValues, setFormValues] = useState({});
  const [generatedOutput, setGeneratedOutput] = useState('');

  const extractVariables = (text) => {
    const regex = /{{(.*?)}}/g;
    const matches = [...text.matchAll(regex)];
    return matches.map(m => m[1]);
  };

  const handleUseTemplate = (template) => {
    setSelectedTemplate(template);
    setFormValues({});
    setGeneratedOutput('');
  };

  const handleGenerate = () => {
    let result = selectedTemplate.cuerpo;
    Object.keys(formValues).forEach(key => {
       result = result.replace(`{{${key}}}`, formValues[key]);
    });
    setGeneratedOutput(result);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedOutput);
    toast({ title: 'Copiado al portapapeles' });
    setSelectedTemplate(null);
  };

  return (
    <>
      <Helmet>
        <title>Plantillas - FUTAMETRIC</title>
      </Helmet>

      <div className="pt-20 pb-24 px-4 min-h-screen" style={{ backgroundColor: theme.background }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-bold" style={{ color: theme.text }}>Plantillas</h1>
            <PrimaryButton icon={Plus} onClick={() => toast({ title: 'Mock' })}>Nueva</PrimaryButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {plantillas.map(plantilla => (
              <GlassCard key={plantilla.id} className="flex flex-col h-full">
                 <div className="flex justify-between items-start mb-2">
                    <div className="p-2 bg-blue-100 text-blue-700 rounded-lg">
                       <FileText size={20} />
                    </div>
                    <Chip size="sm">{plantilla.categoria}</Chip>
                 </div>
                 <h3 className="text-lg font-bold mb-2" style={{ color: theme.text }}>{plantilla.titulo}</h3>
                 <p className="text-sm opacity-60 line-clamp-3 flex-1 mb-4" style={{ color: theme.textSecondary }}>{plantilla.cuerpo}</p>
                 <button 
                   onClick={() => handleUseTemplate(plantilla)}
                   className="w-full py-2 rounded-lg font-bold bg-gray-100 hover:bg-gray-200 text-black transition-colors"
                 >
                   Usar Plantilla
                 </button>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>

      {/* Editor Modal */}
      <AnimatePresence>
        {selectedTemplate && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
             <motion.div 
               initial={{ opacity: 0, scale: 0.95 }}
               animate={{ opacity: 1, scale: 1 }}
               exit={{ opacity: 0, scale: 0.95 }}
               className="w-full max-w-lg rounded-2xl p-6 shadow-2xl"
               style={{ backgroundColor: theme.surface }}
             >
                <div className="flex justify-between items-center mb-6">
                   <h2 className="text-xl font-bold" style={{ color: theme.text }}>{selectedTemplate.titulo}</h2>
                   <button onClick={() => setSelectedTemplate(null)} className="p-2 hover:bg-black/10 rounded-full">
                     <X size={20} style={{ color: theme.text }} />
                   </button>
                </div>

                {!generatedOutput ? (
                  <div className="space-y-4">
                     <p className="text-sm mb-4" style={{ color: theme.textSecondary }}>Completa los campos para generar el documento:</p>
                     {extractVariables(selectedTemplate.cuerpo).map(variable => (
                       <div key={variable}>
                          <label className="block text-xs uppercase font-bold mb-1" style={{ color: theme.textSecondary }}>{variable}</label>
                          <input 
                            className="w-full p-2 rounded border outline-none" 
                            style={{ borderColor: theme.border, backgroundColor: theme.background, color: theme.text }}
                            onChange={e => setFormValues(prev => ({ ...prev, [variable]: e.target.value }))}
                          />
                       </div>
                     ))}
                     <PrimaryButton onClick={handleGenerate} className="w-full mt-4">Generar Documento</PrimaryButton>
                  </div>
                ) : (
                  <div className="space-y-4">
                     <div className="p-4 rounded border bg-gray-50 h-64 overflow-y-auto whitespace-pre-wrap text-sm text-black font-mono">
                        {generatedOutput}
                     </div>
                     <div className="flex gap-3">
                        <button onClick={() => setGeneratedOutput('')} className="flex-1 py-2 rounded border font-bold">Editar</button>
                        <PrimaryButton onClick={handleCopy} icon={Copy} className="flex-1">Copiar y Cerrar</PrimaryButton>
                     </div>
                  </div>
                )}
             </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Plantillas;