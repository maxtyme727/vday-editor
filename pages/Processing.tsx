
import React, { useEffect, useState } from 'react';
import { GenerationConfig } from '../types';
import { generateImage } from '../services/geminiService';

interface ProcessingProps {
  config: GenerationConfig;
  onComplete: (imageUrl: string) => void;
  onCancel: () => void;
}

const Processing: React.FC<ProcessingProps> = ({ config, onComplete, onCancel }) => {
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('Analyzing reference photos...');

  useEffect(() => {
    let isMounted = true;

    // Fake progress bar
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 92) return prev;
        return prev + Math.random() * 5;
      });
    }, 1000);

    const messages = [
      'Extracting visual features...',
      'Mapping romantic styles...',
      'Synthesizing composition...',
      'Applying artistic brushstrokes...',
      'Fine-tuning magic dust...',
      'Creating your love story...'
    ];
    
    let msgIndex = 0;
    const msgInterval = setInterval(() => {
      msgIndex = (msgIndex + 1) % messages.length;
      setStatusMessage(messages[msgIndex]);
    }, 3500);

    const callAi = async () => {
      try {
        const resultUrl = await generateImage(config);
        if (isMounted) {
          setProgress(100);
          setTimeout(() => onComplete(resultUrl), 500);
        }
      } catch (error) {
        console.error("Generation failed:", error);
        if (isMounted) {
          alert("Something went wrong during generation. Please try again.");
          onCancel();
        }
      }
    };

    callAi();

    return () => {
      isMounted = false;
      clearInterval(interval);
      clearInterval(msgInterval);
    };
  }, [config, onComplete, onCancel]);

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-white dark:bg-background-dark">
      <header className="flex items-center p-4">
        <button onClick={onCancel} className="text-[#181111] dark:text-white flex size-12 shrink-0 items-center justify-start">
          <span className="material-symbols-outlined">close</span>
        </button>
        <h2 className="text-[#181111] dark:text-white text-lg font-bold leading-tight flex-1 text-center pr-12">AI Magic</h2>
      </header>

      <main className="flex-1 flex flex-col px-4 pt-2 pb-6 overflow-y-auto">
        <div className="relative w-full aspect-[3/4] rounded-xl overflow-hidden shadow-2xl bg-zinc-100 dark:bg-zinc-800 border border-primary/10">
          <img 
            src={config.references[0]?.url} 
            className="absolute inset-0 w-full h-full object-cover blur-sm opacity-60" 
            alt="Reference preview" 
          />
          <div className="absolute w-full h-1 bg-primary/80 scan-line z-20"></div>
          <div className="absolute inset-0 shimmer-overlay opacity-60 z-10"></div>
          <div className="absolute inset-0 bg-primary/10 mix-blend-overlay"></div>
          
          <div className="absolute top-4 right-4 bg-white/90 dark:bg-black/80 backdrop-blur-md px-4 py-1.5 rounded-full flex items-center gap-2 border border-primary/20 shadow-sm z-30">
            <span className="material-symbols-outlined text-primary text-sm animate-pulse">auto_fix_high</span>
            <span className="text-xs font-bold text-primary uppercase tracking-wider">Processing</span>
          </div>

          <div className="absolute inset-0 flex flex-col items-center justify-center z-40 bg-black/20">
             <div className="bg-white/80 dark:bg-black/60 backdrop-blur-xl p-8 rounded-full border border-white/20 shadow-2xl">
                <svg className="size-24 -rotate-90">
                  <circle className="text-primary/10" cx="48" cy="48" fill="transparent" r="44" stroke="currentColor" strokeWidth="6"></circle>
                  <circle 
                    className="text-primary transition-all duration-500" 
                    cx="48" cy="48" fill="transparent" r="44" stroke="currentColor" strokeWidth="6"
                    strokeDasharray="276.46"
                    strokeDashoffset={276.46 - (276.46 * progress / 100)}
                  ></circle>
                </svg>
                <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-xl font-bold text-primary">
                  {Math.round(progress)}%
                </span>
             </div>
          </div>
        </div>

        <div className="flex flex-col gap-6 mt-8">
          <div className="flex flex-col items-center text-center">
            <p className="text-[#181111] dark:text-white text-xl font-bold leading-tight">{statusMessage}</p>
            <p className="text-primary/70 dark:text-primary/50 text-sm font-medium mt-1">Please keep this window open</p>
          </div>

          <div className="p-5 bg-background-light dark:bg-white/5 rounded-xl border border-primary/10 flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-xl">edit_note</span>
              <p className="text-[#181111] dark:text-white text-sm font-bold uppercase tracking-wide">Current Prompt</p>
            </div>
            <div className="bg-white dark:bg-zinc-800 p-4 rounded-lg shadow-sm border border-primary/5">
              <p className="text-[#181111] dark:text-white italic text-base leading-relaxed">
                "{config.prompt}"
              </p>
            </div>
          </div>

          <button 
            onClick={onCancel}
            className="w-full py-4 text-primary font-bold text-sm hover:bg-primary/5 rounded-full transition-colors flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-lg">close</span>
            Cancel Generation
          </button>
        </div>
      </main>
    </div>
  );
};

export default Processing;
