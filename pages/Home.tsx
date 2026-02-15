
import React from 'react';
import { ROMANTIC_PRESETS, TRENDING_STYLES } from '../constants';

interface HomeProps {
  onStart: () => void;
}

const Home: React.FC<HomeProps> = ({ onStart }) => {
  return (
    <div className="pb-24">
      <header className="flex items-center justify-between p-6 pt-8">
        <div className="flex items-center gap-3">
          <div className="size-10 rounded-full border-2 border-primary/20 p-0.5 overflow-hidden">
            <img src="https://picsum.photos/seed/user/100/100" className="w-full h-full object-cover rounded-full" alt="Profile" />
          </div>
          <div>
            <p className="text-xs text-primary font-bold uppercase tracking-wider">Welcome back</p>
            <h1 className="text-xl font-bold leading-tight">Lumina AI Studio</h1>
          </div>
        </div>
        <button className="size-10 flex items-center justify-center rounded-full bg-white dark:bg-zinc-800 shadow-sm text-zinc-600 dark:text-zinc-300">
          <span className="material-symbols-outlined">notifications</span>
        </button>
      </header>

      <section className="px-6 pb-6">
        <div className="relative overflow-hidden rounded-xl bg-white dark:bg-zinc-900 shadow-xl shadow-primary/5 border border-primary/10 group">
          <div className="w-full aspect-[16/10] bg-center bg-no-repeat bg-cover transition-transform duration-700 group-hover:scale-105" 
               style={{ backgroundImage: `url('https://images.unsplash.com/photo-1516589174184-c685265162fb?q=80&w=1000&auto=format&fit=crop')` }}>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <h2 className="text-white text-2xl font-bold leading-tight mb-2">Turn your memories into romance.</h2>
            <p className="text-white/80 text-sm mb-4">Create the perfect Valentine's gift with our professional AI engine.</p>
            <button 
              onClick={onStart}
              className="w-full py-3 bg-primary hover:bg-primary/90 text-white rounded-full font-bold flex items-center justify-center gap-2 transition-transform active:scale-95 shadow-lg shadow-primary/20"
            >
              <span className="material-symbols-outlined text-[20px]">magic_button</span>
              Start Creating
            </button>
          </div>
        </div>
      </section>

      <section className="pb-6">
        <div className="flex items-center justify-between px-6 mb-4">
          <h3 className="text-lg font-bold">Popular Presets</h3>
          <button className="text-primary text-sm font-semibold">See All</button>
        </div>
        <div className="flex gap-4 overflow-x-auto px-6 no-scrollbar pb-2">
          {ROMANTIC_PRESETS.map((preset) => (
            <div key={preset.id} className="flex flex-col items-center gap-2 min-w-[84px]">
              <div className="size-[84px] rounded-full p-1 border-2 border-primary/20 hover:border-primary transition-colors cursor-pointer overflow-hidden">
                <img src={preset.imageUrl} className="w-full h-full object-cover rounded-full" alt={preset.name} />
              </div>
              <span className="text-xs font-medium">{preset.name}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="pb-6">
        <div className="flex items-center justify-between px-6 mb-4">
          <h3 className="text-lg font-bold">Trending Styles</h3>
        </div>
        <div className="flex gap-4 overflow-x-auto px-6 no-scrollbar">
          {TRENDING_STYLES.map((style, idx) => (
            <div key={idx} className="flex-shrink-0 w-48">
              <div className="w-full aspect-[3/4] rounded-xl overflow-hidden relative border border-primary/10 shadow-sm group">
                <img src={style.imageUrl} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={style.name} />
                <div className="absolute top-2 left-2 inline-flex bg-primary text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase">Trending</div>
              </div>
              <p className="font-bold text-sm mt-2">{style.name}</p>
              <p className="text-zinc-500 text-xs">{style.stats}</p>
            </div>
          ))}
        </div>
      </section>

      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white/80 dark:bg-background-dark/80 backdrop-blur-xl border-t border-primary/10 px-6 py-3 flex items-center justify-between z-50">
        <a className="flex flex-col items-center gap-1 text-primary" href="#">
          <span className="material-symbols-outlined">home</span>
          <span className="text-[10px] font-bold uppercase tracking-tighter">Home</span>
        </a>
        <a className="flex flex-col items-center gap-1 text-zinc-400 dark:text-zinc-500 hover:text-primary transition-colors" href="#">
          <span className="material-symbols-outlined">dashboard</span>
          <span className="text-[10px] font-bold uppercase tracking-tighter">Templates</span>
        </a>
        <div className="relative -top-6">
          <button onClick={onStart} className="size-14 bg-primary text-white rounded-full shadow-lg shadow-primary/30 flex items-center justify-center transition-transform active:scale-90 hover:scale-105">
            <span className="material-symbols-outlined text-3xl">add</span>
          </button>
        </div>
        <a className="flex flex-col items-center gap-1 text-zinc-400 dark:text-zinc-500 hover:text-primary transition-colors" href="#">
          <span className="material-symbols-outlined">auto_fix_high</span>
          <span className="text-[10px] font-bold uppercase tracking-tighter">Editor</span>
        </a>
        <a className="flex flex-col items-center gap-1 text-zinc-400 dark:text-zinc-500 hover:text-primary transition-colors" href="#">
          <span className="material-symbols-outlined">photo_library</span>
          <span className="text-[10px] font-bold uppercase tracking-tighter">Gallery</span>
        </a>
      </nav>
    </div>
  );
};

export default Home;
