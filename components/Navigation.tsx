import React from 'react';
import { AppTab } from '../types';

interface NavigationProps {
  activeTab: AppTab;
  onTabChange: (tab: AppTab) => void;
}

const Navigation: React.FC<NavigationProps> = ({ activeTab, onTabChange }) => {
  const getButtonClass = (tab: AppTab) => {
    const baseClass = "flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors duration-200";
    const activeClass = "text-blue-400";
    const inactiveClass = "text-slate-400 hover:text-slate-200";
    return `${baseClass} ${activeTab === tab ? activeClass : inactiveClass}`;
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 h-16 bg-slate-900/90 backdrop-blur-md border-t border-slate-800 flex justify-around items-center z-50 pb-safe">
      <button 
        className={getButtonClass(AppTab.HISTORY)} 
        onClick={() => onTabChange(AppTab.HISTORY)}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 3v5h5"/><path d="M3.05 13A9 9 0 1 0 6 5.3L3 8"/>
        </svg>
        <span className="text-xs font-medium">История</span>
      </button>

      <button 
        className={getButtonClass(AppTab.GENERATE)} 
        onClick={() => onTabChange(AppTab.GENERATE)}
      >
        <div className={`p-3 rounded-full -mt-6 shadow-lg border-4 border-slate-900 ${activeTab === AppTab.GENERATE ? 'bg-blue-500 text-white' : 'bg-slate-700 text-slate-300'}`}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 5v14M5 12h14"/>
          </svg>
        </div>
        <span className="text-xs font-medium mt-1">Создать</span>
      </button>

      <button 
        className={getButtonClass(AppTab.SHOP)} 
        onClick={() => onTabChange(AppTab.SHOP)}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
        </svg>
        <span className="text-xs font-medium">Магазин</span>
      </button>
    </div>
  );
};

export default Navigation;