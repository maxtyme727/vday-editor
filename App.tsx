
import React, { useState } from 'react';
import { AppState, GenerationConfig, ReferenceImage } from './types';
import Home from './pages/Home';
import Editor from './pages/Editor';
import Processing from './pages/Processing';
import Result from './pages/Result';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<AppState>(AppState.HOME);
  const [currentConfig, setCurrentConfig] = useState<GenerationConfig>({
    prompt: '',
    references: [],
  });
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);

  const startNewGeneration = () => {
    setCurrentPage(AppState.EDITOR);
  };

  const onGenerate = (config: GenerationConfig) => {
    setCurrentConfig(config);
    setCurrentPage(AppState.PROCESSING);
  };

  const onGenerationComplete = (imageUrl: string) => {
    setGeneratedImageUrl(imageUrl);
    setCurrentPage(AppState.RESULT);
  };

  const reset = () => {
    setCurrentConfig({ prompt: '', references: [] });
    setGeneratedImageUrl(null);
    setCurrentPage(AppState.HOME);
  };

  return (
    <div className="mx-auto max-w-md min-h-screen bg-background-light dark:bg-background-dark overflow-x-hidden transition-colors duration-300">
      {currentPage === AppState.HOME && (
        <Home onStart={startNewGeneration} />
      )}
      {currentPage === AppState.EDITOR && (
        <Editor 
          onGenerate={onGenerate} 
          onBack={() => setCurrentPage(AppState.HOME)} 
        />
      )}
      {currentPage === AppState.PROCESSING && (
        <Processing 
          config={currentConfig} 
          onComplete={onGenerationComplete} 
          onCancel={() => setCurrentPage(AppState.EDITOR)} 
        />
      )}
      {currentPage === AppState.RESULT && (
        <Result 
          imageUrl={generatedImageUrl || ''} 
          config={currentConfig}
          onReset={reset} 
        />
      )}
    </div>
  );
};

export default App;
