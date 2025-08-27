import React, { useState } from 'react';
import { PromptData, Program } from '../types';
import { PROMPT_SUGGESTIONS } from '../constants';

interface PromptEditorProps {
  onGenerate: (promptData: PromptData) => void;
  isLoading: boolean;
  selectedProgram: Program;
}

const InputField: React.FC<{
  id: keyof Omit<PromptData, 'basePrompt'> | 'negativePrompt' | 'fluxWorkflow';
  label: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  isTextArea?: boolean;
}> = ({ id, label, placeholder, value, onChange, isTextArea = false }) => {
  const suggestions = id in PROMPT_SUGGESTIONS ? PROMPT_SUGGESTIONS[id as keyof typeof PROMPT_SUGGESTIONS] : [];

  const commonProps = {
    id,
    name: id,
    value,
    onChange,
    placeholder,
    className: "w-full bg-gray-800 border border-gray-700 rounded-md py-2 px-3 text-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition",
    list: `${id}-suggestions`,
  };

  return (
    <div className="flex flex-col space-y-2">
      <label htmlFor={id} className="font-semibold text-gray-300">{label}</label>
      {isTextArea ? <textarea {...commonProps} rows={3} /> : <input type="text" {...commonProps} />}
      {suggestions.length > 0 && (
        <datalist id={`${id}-suggestions`}>
          {suggestions.map((suggestion) => (
            <option key={suggestion} value={suggestion} />
          ))}
        </datalist>
      )}
    </div>
  );
};


const PromptEditor: React.FC<PromptEditorProps> = ({ onGenerate, isLoading, selectedProgram }) => {
  const [promptData, setPromptData] = useState<PromptData>({
    basePrompt: '',
    style: '',
    artist: '',
    mood: '',
    composition: '',
    lighting: '',
    colorScheme: '',
    detailLevel: '',
    negativePrompt: '',
    comfyLayers: '',
    fluxWorkflow: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setPromptData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (promptData.basePrompt.trim()) {
      onGenerate(promptData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 p-8 rounded-xl space-y-6">
       <div className="flex flex-col space-y-2">
            <label htmlFor="basePrompt" className="font-semibold text-gray-300">Ana Fikir</label>
            <textarea
                id="basePrompt"
                name="basePrompt"
                value={promptData.basePrompt}
                onChange={handleChange}
                placeholder="Örn: Ormanda yürüyen zırhlı bir şövalye"
                className="w-full bg-gray-800 border border-gray-700 rounded-md py-2 px-3 text-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition"
                rows={3}
            />
        </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <InputField id="style" label="Stil / Tarz" placeholder="Örn: Photorealistic, Anime" value={promptData.style} onChange={handleChange} />
        <InputField id="artist" label="Sanatçıdan İlham" placeholder="Örn: Van Gogh" value={promptData.artist} onChange={handleChange} />
        <InputField id="mood" label="Mod / Atmosfer" placeholder="Örn: Mistik, Neşeli" value={promptData.mood} onChange={handleChange} />
        <InputField id="composition" label="Kompozisyon" placeholder="Örn: Yakın çekim" value={promptData.composition} onChange={handleChange} />
        <InputField id="lighting" label="Işıklandırma" placeholder="Örn: Sinematik ışıklandırma" value={promptData.lighting} onChange={handleChange} />
        <InputField id="colorScheme" label="Renk Şeması" placeholder="Örn: Canlı renkler" value={promptData.colorScheme} onChange={handleChange} />
        <InputField id="detailLevel" label="Detay Seviyesi" placeholder="Örn: Yüksek detaylı, 8k" value={promptData.detailLevel} onChange={handleChange} />
        
        {selectedProgram?.id === 'comfyui' && (
            <InputField id="comfyLayers" label="ComfyUI Katmanları / İş Akışı" placeholder="Örn: Base model, LoRA, Detailer" value={promptData.comfyLayers} onChange={handleChange} />
        )}

        {selectedProgram?.id === 'flux' && (
            <InputField id="fluxWorkflow" label="Flux İş Akışı / Modülleri" placeholder="Örn: Girdi İşleyici, Çekirdek Model, Stil Transferi" value={promptData.fluxWorkflow} onChange={handleChange} />
        )}
        
        <InputField id="negativePrompt" label="Negatif Prompt (İstenmeyenler)" placeholder="Örn: bulanık, kötü çizilmiş eller" value={promptData.negativePrompt} onChange={handleChange} />
      </div>
      <div className="pt-4">
        <button
          type="submit"
          disabled={isLoading || !promptData.basePrompt.trim()}
          className="w-full text-lg font-bold bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white py-3 px-6 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
        >
          {isLoading ? 'Oluşturuluyor...' : 'Prompt Oluştur'}
        </button>
      </div>
    </form>
  );
};

export default PromptEditor;