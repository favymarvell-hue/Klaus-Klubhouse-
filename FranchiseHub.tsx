
import React from 'react';

export const FranchiseHub: React.FC = () => {
  const merchCategories = [
    { name: 'Jerseys', icon: '👕', price: '45.00' },
    { name: 'Sneakers', icon: '👟', price: '120.00' },
    { name: 'Stickers', icon: '✨', price: '5.00' },
    { name: 'Bottles', icon: '🧊', price: '25.00' },
  ];

  return (
    <div className="p-6 pb-32 animate-slide-up space-y-8">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-cinzel font-bold text-white">Klaus Kouture</h1>
        <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest">Franchise & Custom Merch</p>
      </div>

      <div className="bg-zinc-900 p-6 rounded-3xl border border-zinc-800 relative overflow-hidden">
        <div className="absolute -right-4 -top-4 text-7xl opacity-10">👟</div>
        <h3 className="text-white font-bold text-lg mb-2">Character Licensing</h3>
        <p className="text-zinc-400 text-xs mb-6 max-w-[200px]">Turn your generated characters into physical assets. We handle production.</p>
        <button className="bg-amber-500 text-black text-[10px] font-black px-6 py-2.5 rounded-full uppercase">Start Franchise</button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {merchCategories.map(cat => (
          <div key={cat.name} className="bg-zinc-950 border border-zinc-900 p-4 rounded-2xl group active:border-purple-500 transition-all">
             <div className="text-3xl mb-4 grayscale group-hover:grayscale-0 transition-all">{cat.icon}</div>
             <h4 className="text-white font-bold text-xs">{cat.name}</h4>
             <p className="text-zinc-600 text-[10px] mb-4">Starting from ${cat.price}</p>
             <button className="w-full py-2 bg-zinc-900 text-zinc-400 text-[8px] font-bold uppercase rounded-lg border border-zinc-800">Request Custom</button>
          </div>
        ))}
      </div>

      <div className="pt-4">
        <h3 className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest mb-4">Production Teams</h3>
        <div className="flex gap-4 overflow-x-auto no-scrollbar">
           {['Seward Stitchers', 'Seoul Soul Prints', 'Klaus Customs'].map(team => (
             <div key={team} className="flex-shrink-0 w-32 h-32 bg-zinc-900 rounded-2xl border border-zinc-800 flex flex-col items-center justify-center p-3 text-center">
                <div className="w-8 h-8 bg-zinc-800 rounded-full mb-2 flex items-center justify-center text-xs">🧵</div>
                <p className="text-[10px] font-bold text-white">{team}</p>
                <p className="text-[8px] text-green-500 font-bold mt-1">● ONLINE</p>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};
