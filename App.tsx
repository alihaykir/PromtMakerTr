
import React, { useState, useCallback } from 'react';
import { Program } from './types';
import { PromptData } from './types';
import { PROGRAMS } from './constants';
import { generatePrompt } from './services/geminiService';
import Header from './components/Header';
import ProgramSelector from './components/ProgramSelector';
import PromptEditor from './components/PromptEditor';
import GeneratedPrompt from './components/GeneratedPrompt';

const App: React.FC = () => {
  const [selectedProgram, setSelectedProgram] = useState<Program | null>(PROGRAMS[0]);
  const [generatedPrompt, setGeneratedPrompt] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleProgramSelect = useCallback((program: Program) => {
    setSelectedProgram(program);
    setGeneratedPrompt('');
    setError(null);
  }, []);

  const handleGeneratePrompt = useCallback(async (promptData: PromptData) => {
    if (!selectedProgram) {
      setError('Lütfen önce bir AI modeli seçin.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedPrompt('');

    try {
      const result = await generatePrompt(promptData, selectedProgram.name);
      setGeneratedPrompt(result);
    } catch (err) {
      setError('Prompt oluşturulurken bir hata oluştu. Lütfen tekrar deneyin.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [selectedProgram]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
      <main className="container mx-auto px-4 py-8">
        <Header />
        
        <section className="mt-12">
          <h2 className="text-2xl font-semibold text-center text-cyan-400 mb-6">1. Adım: AI Modelini Seçin</h2>
          <ProgramSelector
            programs={PROGRAMS}
            selectedProgram={selectedProgram}
            onSelect={handleProgramSelect}
          />
        </section>

        {selectedProgram && (
          <section className="mt-12">
            <h2 className="text-2xl font-semibold text-center text-cyan-400 mb-6">2. Adım: Prompt Detaylarını Girin</h2>
            <PromptEditor
              key={selectedProgram.id} 
              onGenerate={handleGeneratePrompt}
              isLoading={isLoading}
              selectedProgram={selectedProgram}
            />
          </section>
        )}
        
        {error && (
            <div className="mt-8 text-center bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg">
                {error}
            </div>
        )}
        
        {isLoading && (
          <div className="mt-8 flex justify-center items-center flex-col">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-400"></div>
            <p className="mt-4 text-cyan-400">Prompt oluşturuluyor, lütfen bekleyin...</p>
          </div>
        )}

        {generatedPrompt && !isLoading && (
          <section className="mt-12">
            <h2 className="text-2xl font-semibold text-center text-cyan-400 mb-6">3. Adım: Oluşturulan Prompt</h2>
            <GeneratedPrompt prompt={generatedPrompt} />
          </section>
        )}
      </main>
      <footer className="text-center py-6 text-gray-500 text-sm">
        <p>AI Prompt Maker ile yaratıcılığınızı serbest bırakın.</p>
      </footer>
    </div>
  );
};

export default App;
