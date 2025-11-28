import React, { useState } from 'react';
import { generateImageWithGemini } from '../services/geminiService';

interface GeneratorProps {
  onImageGenerated: (url: string, prompt: string) => void;
  tokens: number;
}

const Generator: React.FC<GeneratorProps> = ({ onImageGenerated, tokens }) => {
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (tokens <= 0) {
      setError("Недостаточно токенов. Пожалуйста, посетите магазин.");
      return;
    }
    if (!prompt.trim()) return;

    setIsLoading(true);
    setError(null);

    try {
      const imageUrl = await generateImageWithGemini(prompt);
      onImageGenerated(imageUrl, prompt);
      setPrompt(''); // Clear prompt on success
    } catch (err: any) {
      setError(err.message || "Не удалось сгенерировать изображение. Попробуйте позже.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full px-4 pt-4 pb-24 overflow-y-auto">
      <div className="flex-none mb-6">
        <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
          Придумайте идею
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          Опишите свою задумку, и ИИ создаст её.
        </p>
      </div>

      <div className="flex-1 flex flex-col space-y-4">
        <div className="relative">
          <textarea
            className="w-full bg-slate-800 border border-slate-700 rounded-2xl p-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none h-40"
            placeholder="Футуристический город с летающими машинами в стиле киберпанк..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            disabled={isLoading}
          />
          <div className="absolute bottom-3 right-3 text-xs text-slate-500">
            {prompt.length} симв.
          </div>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-3 text-red-400 text-sm">
            {error}
          </div>
        )}

        <button
          onClick={handleGenerate}
          disabled={isLoading || !prompt.trim() || tokens <= 0}
          className={`
            w-full py-4 rounded-xl font-bold text-lg shadow-lg transition-all transform active:scale-95
            ${isLoading 
              ? 'bg-slate-700 cursor-not-allowed text-slate-400' 
              : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white'}
          `}
        >
          {isLoading ? (
            <div className="flex items-center justify-center space-x-2">
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Творим магию...</span>
            </div>
          ) : (
            <div className="flex items-center justify-center space-x-2">
              <span>Сгенерировать</span>
              <span className="bg-white/20 px-2 py-0.5 rounded text-xs">1 Токен</span>
            </div>
          )}
        </button>

        <div className="mt-8">
           <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
             <h3 className="text-sm font-semibold text-slate-300 mb-2">Советы для лучших результатов:</h3>
             <ul className="text-xs text-slate-400 space-y-1 list-disc list-inside">
               <li>Укажите стиль (например, «картина маслом», «3d рендер»).</li>
               <li>Упомяните освещение (например, «кинематографичный свет», «закат»).</li>
               <li>Опишите настроение (например, «мрачное», «веселое», «таинственное»).</li>
             </ul>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Generator;