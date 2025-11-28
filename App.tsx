import React, { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import Generator from './components/Generator';
import History from './components/History';
import Shop from './components/Shop';
import { AppTab, GeneratedImage } from './types';

function App() {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.GENERATE);
  const [tokens, setTokens] = useState<number>(() => {
    const saved = localStorage.getItem('genart_tokens');
    return saved ? parseInt(saved, 10) : 3; // Start with 3 free tokens
  });
  
  const [history, setHistory] = useState<GeneratedImage[]>(() => {
    const saved = localStorage.getItem('genart_history');
    return saved ? JSON.parse(saved) : [];
  });

  // Telegram WebApp Setup
  useEffect(() => {
    const tg = (window as any).Telegram?.WebApp;
    if (tg) {
      tg.ready();
      tg.expand();
      // Set header color to match app
      tg.setHeaderColor('#0f172a');
      tg.setBackgroundColor('#0f172a');
    }
  }, []);

  // Persistence
  useEffect(() => {
    localStorage.setItem('genart_tokens', tokens.toString());
  }, [tokens]);

  useEffect(() => {
    localStorage.setItem('genart_history', JSON.stringify(history));
  }, [history]);

  const handleImageGenerated = (imageUrl: string, prompt: string) => {
    // Deduct token
    setTokens((prev) => Math.max(0, prev - 1));
    
    // Add to history
    const newImage: GeneratedImage = {
      id: Date.now().toString(),
      prompt,
      imageUrl,
      timestamp: Date.now(),
    };
    
    setHistory((prev) => [newImage, ...prev]);
  };

  const handleBuyTokens = (amount: number) => {
    setTokens((prev) => prev + amount);
  };

  const renderContent = () => {
    switch (activeTab) {
      case AppTab.GENERATE:
        return <Generator onImageGenerated={handleImageGenerated} tokens={tokens} />;
      case AppTab.HISTORY:
        return <History history={history} />;
      case AppTab.SHOP:
        return <Shop onBuyTokens={handleBuyTokens} currentTokens={tokens} />;
      default:
        return <Generator onImageGenerated={handleImageGenerated} tokens={tokens} />;
    }
  };

  return (
    <div className="flex flex-col h-screen w-full bg-slate-900 text-white font-sans overflow-hidden">
      {/* Top Bar for Token Balance (Visible on all tabs except Shop, or distinct style) */}
      {activeTab !== AppTab.SHOP && (
        <div className="absolute top-0 right-0 p-4 z-40">
            <div 
              onClick={() => setActiveTab(AppTab.SHOP)}
              className="bg-slate-800/80 backdrop-blur border border-slate-700 rounded-full px-3 py-1.5 flex items-center space-x-2 text-sm shadow-lg cursor-pointer hover:bg-slate-700 transition-colors"
            >
                <span className="font-bold text-blue-400">{tokens}</span>
                <svg className="w-4 h-4 text-yellow-500" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                </svg>
            </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-lg mx-auto relative">
        {renderContent()}
      </main>

      {/* Navigation */}
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}

export default App;