
import React from 'react';
import { GenerationConfig } from '../types';

interface ResultProps {
  imageUrl: string;
  config: GenerationConfig;
  onReset: () => void;
}

const Result: React.FC<ResultProps> = ({ imageUrl, config, onReset }) => {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = `lumina-ai-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        const response = await fetch(imageUrl);
        const blob = await response.blob();
        const file = new File([blob], 'love-magic.png', { type: 'image/png' });
        await navigator.share({
          files: [file],
          title: 'Check out my AI Magic!',
          text: 'I created this with Lumina AI Studio.',
        });
      } catch (err) {
        console.error('Error sharing:', err);
      }
    } else {
      alert('Sharing is not supported on this browser');
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <header className="flex items-center p-4 sticky top-0 bg-background-light dark:bg-background-dark z-10">
        <button onClick={onReset} className="text-primary p-2 hover:bg-primary/10 rounded-full transition-colors">
          <span className="material-symbols-outlined">home</span>
        </button>
        <h2 className="text-lg font-bold leading-tight flex-1 text-center pr-10">Magic Result</h2>
      </header>

      <main className="flex-1 px-6 py-4 flex flex-col gap-6">
        <div className="relative w-full aspect-square rounded-2xl overflow-hidden shadow-2xl border border-primary/10 bg-white group">
          <img src={imageUrl} className="w-full h-full object-cover" alt="Generated result" />
          <div className="absolute top-4 left-4 inline-flex bg-primary/90 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-widest shadow-lg">
            AI Creation
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="p-5 bg-white dark:bg-zinc-900 rounded-2xl border border-primary/10 shadow-sm">
             <div className="flex items-center gap-2 mb-2">
                <span className="material-symbols-outlined text-primary text-xl">info</span>
                <span className="text-sm font-bold uppercase tracking-wide text-primary/60">Generation Info</span>
             </div>
             <p className="text-sm text-zinc-600 dark:text-zinc-400 italic">"{config.prompt}"</p>
             <div className="mt-4 flex gap-2">
               {config.references.slice(0, 3).map(ref => (
                 <img key={ref.id} src={ref.url} className="size-10 rounded-lg object-cover border border-primary/10 opacity-60" alt="Ref" />
               ))}
               {config.references.length > 3 && (
                 <div className="size-10 rounded-lg bg-primary/5 flex items-center justify-center text-[10px] font-bold text-primary">
                    +{config.references.length - 3}
                 </div>
               )}
             </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
             <button 
               onClick={handleShare}
               className="flex items-center justify-center gap-2 bg-white dark:bg-zinc-900 text-primary border-2 border-primary/20 rounded-full h-14 font-bold hover:bg-primary/5 active:scale-95 transition-all shadow-sm"
             >
               <span className="material-symbols-outlined">share</span>
               Share
             </button>
             <button 
               onClick={handleDownload}
               className="flex items-center justify-center gap-2 bg-primary text-white rounded-full h-14 font-bold hover:bg-primary/90 active:scale-95 transition-all shadow-lg shadow-primary/20"
             >
               <span className="material-symbols-outlined">download</span>
               Download
             </button>
          </div>

          <button 
            onClick={onReset}
            className="w-full py-4 text-zinc-500 font-bold text-sm hover:text-primary transition-colors flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-lg">add_circle</span>
            Start New Edit
          </button>
        </div>
      </main>

      {/* Footer Decoration */}
      <footer className="mt-auto p-10 flex flex-col items-center gap-4 text-center opacity-40">
        <span className="material-symbols-outlined text-4xl text-primary">favorite</span>
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">Designed with Love by Lumina</p>
      </footer>
    </div>
  );
};

export default Result;
