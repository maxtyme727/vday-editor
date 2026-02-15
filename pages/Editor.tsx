
import React, { useState, useRef } from 'react';
import { ReferenceImage, Preset, GenerationConfig } from '../types';
import { ROMANTIC_PRESETS } from '../constants';

interface EditorProps {
  onGenerate: (config: GenerationConfig) => void;
  onBack: () => void;
}

const Editor: React.FC<EditorProps> = ({ onGenerate, onBack }) => {
  const [references, setReferences] = useState<ReferenceImage[]>([]);
  const [prompt, setPrompt] = useState('');
  const [selectedPreset, setSelectedPreset] = useState<Preset | undefined>();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const newRefs: ReferenceImage[] = [];
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const base64 = await fileToBase64(file);
      newRefs.push({
        id: Math.random().toString(36).substr(2, 9),
        url: URL.createObjectURL(file),
        base64,
      });
    }
    setReferences(prev => [...prev, ...newRefs]);
  };

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const removeReference = (id: string) => {
    setReferences(prev => prev.filter(r => r.id !== id));
  };

  const handleGenerate = () => {
    if (references.length === 0) {
      alert("Please upload at least one reference image.");
      return;
    }
    if (!prompt.trim() && !selectedPreset) {
      alert("Please enter a prompt or select a preset.");
      return;
    }
    onGenerate({
      prompt: prompt || 'Enhance the romantic atmosphere',
      references,
      preset: selectedPreset
    });
  };

  return (
    <div className="flex flex-col min-h-screen pb-10">
      <header className="flex items-center p-4 border-b border-primary/10 sticky top-0 bg-background-light dark:bg-background-dark z-10">
        <button onClick={onBack} className="text-primary p-2 hover:bg-primary/10 rounded-full transition-colors">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h2 className="text-lg font-bold leading-tight flex-1 text-center pr-10">Start Your Creation</h2>
      </header>

      <main className="flex-1 px-6 py-8 flex flex-col gap-8">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold tracking-tight text-primary">Capture the Love</h1>
          <p className="text-base text-[#896161] dark:text-primary/60 font-medium">Upload photos to use as visual references.</p>
        </div>

        {/* References Area */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold uppercase tracking-wider text-primary/60">Reference Photos ({references.length})</h3>
            {references.length > 0 && (
              <button onClick={() => setReferences([])} className="text-xs font-bold text-red-500">Clear All</button>
            )}
          </div>
          
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
            {references.map((ref) => (
              <div key={ref.id} className="min-w-[120px] h-[160px] rounded-lg overflow-hidden relative group shadow-sm flex-shrink-0">
                <img src={ref.url} className="w-full h-full object-cover" alt="Reference" />
                <button 
                  onClick={() => removeReference(ref.id)}
                  className="absolute top-1 right-1 bg-black/50 text-white rounded-full size-6 flex items-center justify-center backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <span className="material-symbols-outlined text-sm">close</span>
                </button>
              </div>
            ))}
            
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="min-w-[120px] h-[160px] rounded-lg bg-primary/5 flex flex-col items-center justify-center border-2 border-primary/10 border-dashed hover:border-primary/30 transition-colors cursor-pointer group"
            >
              <span className="material-symbols-outlined text-primary/40 group-hover:text-primary/60 text-4xl mb-2">add_photo_alternate</span>
              <span className="text-[10px] font-bold text-primary/40 uppercase">Add Photo</span>
            </button>
          </div>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileSelect} 
            multiple 
            accept="image/*" 
            className="hidden" 
          />
        </div>

        {/* Prompt Input */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-primary/60">The Vision</h3>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe how you want to transform your photos... (e.g., 'Add a huge teddy bear sitting next to us on the mountain peak')"
            className="w-full min-h-[120px] bg-white dark:bg-zinc-900 rounded-2xl p-4 border border-primary/10 focus:ring-2 focus:ring-primary focus:border-transparent text-sm resize-none shadow-sm"
          />
        </div>

        {/* Style Presets */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-primary/60">Apply Preset Style</h3>
          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
            {ROMANTIC_PRESETS.map((preset) => (
              <button 
                key={preset.id}
                onClick={() => setSelectedPreset(selectedPreset?.id === preset.id ? undefined : preset)}
                className={`flex flex-col items-center gap-2 p-2 rounded-2xl transition-all ${
                  selectedPreset?.id === preset.id 
                    ? 'bg-primary text-white shadow-lg shadow-primary/20 scale-105' 
                    : 'bg-white dark:bg-zinc-900 border border-primary/10'
                }`}
              >
                <div className="size-16 rounded-full overflow-hidden mb-1">
                  <img src={preset.imageUrl} className="w-full h-full object-cover" alt={preset.name} />
                </div>
                <span className="text-[10px] font-bold uppercase whitespace-nowrap px-2">{preset.name}</span>
              </button>
            ))}
          </div>
        </div>

        <button 
          onClick={handleGenerate}
          disabled={references.length === 0}
          className="w-full flex items-center justify-center gap-3 rounded-full h-16 bg-primary text-white text-lg font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:grayscale disabled:hover:scale-100"
        >
          <span className="material-symbols-outlined">magic_button</span>
          <span>Generate AI Magic</span>
        </button>
      </main>
    </div>
  );
};

export default Editor;
