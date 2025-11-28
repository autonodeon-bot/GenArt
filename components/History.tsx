import React from 'react';
import { GeneratedImage } from '../types';

interface HistoryProps {
  history: GeneratedImage[];
}

const History: React.FC<HistoryProps> = ({ history }) => {
  const handleDownload = (imageUrl: string) => {
    // In Telegram WebApp, simple anchor download might be restricted.
    // Ideally, we'd use Telegram.WebApp.downloadFile if available, 
    // or send it back to the bot chat. For this demo, we assume standard web behavior.
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = `gen-art-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (history.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full px-4 text-center pb-20">
        <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-500">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>
          </svg>
        </div>
        <h3 className="text-lg font-medium text-white">Пока пусто</h3>
        <p className="text-slate-400 text-sm mt-2">
          Здесь появятся ваши шедевры. Попробуйте создать что-нибудь!
        </p>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto px-4 pt-4 pb-24">
      <h2 className="text-xl font-bold text-white mb-4">Ваша галерея</h2>
      <div className="grid grid-cols-1 gap-6">
        {history.map((item) => (
          <div key={item.id} className="bg-slate-800 rounded-2xl overflow-hidden shadow-lg border border-slate-700">
            <div className="aspect-square w-full relative group">
              <img 
                src={item.imageUrl} 
                alt={item.prompt} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                 <button 
                  onClick={() => handleDownload(item.imageUrl)}
                  className="bg-white/20 backdrop-blur-md p-3 rounded-full text-white hover:bg-white/30 transition-colors"
                 >
                   <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                     <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
                   </svg>
                 </button>
              </div>
            </div>
            <div className="p-4">
              <p className="text-sm text-slate-300 line-clamp-2 italic">"{item.prompt}"</p>
              <p className="text-xs text-slate-500 mt-2">
                {new Date(item.timestamp).toLocaleDateString()} • {new Date(item.timestamp).toLocaleTimeString()}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default History;