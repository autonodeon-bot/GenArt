import React from 'react';
import { ShopItem } from '../types';

interface ShopProps {
  onBuyTokens: (amount: number) => void;
  currentTokens: number;
}

const PACKAGES: ShopItem[] = [
  { id: 'pack_1', tokenAmount: 5, priceLabel: '25 Stars', priceValue: 25 },
  { id: 'pack_2', tokenAmount: 20, priceLabel: '80 Stars', priceValue: 80 },
  { id: 'pack_3', tokenAmount: 50, priceLabel: '150 Stars', priceValue: 150 },
];

const Shop: React.FC<ShopProps> = ({ onBuyTokens, currentTokens }) => {
  
  const handlePurchase = (pkg: ShopItem) => {
    // Note: In a real Telegram Mini App, this would trigger:
    // Telegram.WebApp.openInvoice(invoiceSlug, (status) => { ... })
    // OR trigger a Star Payment.
    // Since we don't have a backend to generate the invoice link here,
    // we simulate a successful transaction for demonstration.
    
    // Check if Telegram WebApp is available
    if ((window as any).Telegram?.WebApp) {
        (window as any).Telegram.WebApp.showConfirm(`Купить ${pkg.tokenAmount} токенов за ${pkg.priceLabel}?`, (confirmed: boolean) => {
            if (confirmed) {
                onBuyTokens(pkg.tokenAmount);
                (window as any).Telegram.WebApp.showAlert('Токены успешно начислены!');
            }
        });
    } else {
        // Fallback for browser testing
        if (window.confirm(`[СИМУЛЯЦИЯ] Оплатить ${pkg.priceLabel} за ${pkg.tokenAmount} токенов?`)) {
            onBuyTokens(pkg.tokenAmount);
            alert('Токены добавлены!');
        }
    }
  };

  return (
    <div className="h-full overflow-y-auto px-4 pt-4 pb-24">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-white mb-2">Магазин токенов</h2>
        <p className="text-slate-400 text-sm">Пополните баланс, чтобы создавать больше артов.</p>
        
        <div className="mt-6 inline-flex items-center bg-slate-800 rounded-full px-6 py-3 border border-slate-700">
           <span className="text-slate-400 mr-2 text-sm">Текущий баланс:</span>
           <span className="text-2xl font-bold text-blue-400">{currentTokens}</span>
           <svg className="w-5 h-5 ml-1 text-yellow-500" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
           </svg>
        </div>
      </div>

      <div className="space-y-4">
        {PACKAGES.map((pkg) => (
          <div key={pkg.id} className="bg-slate-800 rounded-xl p-4 flex items-center justify-between border border-slate-700 hover:border-blue-500/50 transition-all">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"/><path d="M12 8v8"/><path d="M8 12h8"/>
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-white">{pkg.tokenAmount} Токенов</h3>
                <p className="text-xs text-slate-400">Для быстрых идей</p>
              </div>
            </div>
            
            <button
              onClick={() => handlePurchase(pkg)}
              className="bg-yellow-500 hover:bg-yellow-400 text-black font-bold py-2 px-4 rounded-lg text-sm flex items-center transition-colors"
            >
              <span>{pkg.priceLabel}</span>
              <svg className="w-4 h-4 ml-1" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
              </svg>
            </button>
          </div>
        ))}
      </div>
      
      <div className="mt-8 p-4 bg-slate-800/50 rounded-lg border border-slate-700/50">
        <p className="text-xs text-slate-500 text-center">
            Платежи обрабатываются безопасно через Telegram Stars.
        </p>
      </div>
    </div>
  );
};

export default Shop;