
import React from 'react';
import { Klub } from '../../types';

export const KlubList: React.FC = () => {
  const klubs: Klub[] = [
    { id: 'k1', name: 'Villainess Alliance', description: 'Discussion for stepmother and villainess tropes.', members: 12400, icon: '👠' },
    { id: 'k2', name: 'Tower Climbers', description: 'Action, leveling, and Shonen style manhwas.', members: 45000, icon: '⚔️' },
    { id: 'k3', name: 'Otome Isekai', description: 'The truck-kun survivors group.', members: 8900, icon: '🚚' },
    { id: 'k4', name: 'Erotica Scholars', description: 'Maturity and romance analysis.', members: 5600, icon: '🍷' },
  ];

  return (
    <div className="p-6 space-y-6 animate-slide-up pb-32">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-cinzel font-bold text-white">BookKlubs</h1>
        <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest">Connect with the Hive</p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {klubs.map(klub => (
          <div key={klub.id} className="bg-zinc-900/50 border border-zinc-800 p-4 rounded-2xl flex items-center gap-4 active:bg-zinc-800 transition-colors">
            <div className="w-16 h-16 bg-gradient-to-br from-zinc-800 to-zinc-950 rounded-2xl flex items-center justify-center text-3xl shadow-lg border border-zinc-700/50">
              {klub.icon}
            </div>
            <div className="flex-1">
              <h3 className="text-white font-bold text-sm">{klub.name}</h3>
              <p className="text-zinc-500 text-[10px] mb-1 leading-tight">{klub.description}</p>
              <span className="text-[10px] font-bold text-purple-400 uppercase tracking-tighter">● {klub.members.toLocaleString()} Hivers</span>
            </div>
            <button className="bg-zinc-800 text-white text-[10px] font-bold px-4 py-2 rounded-full border border-zinc-700">JOIN</button>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-purple-900/20 to-pink-900/20 p-6 rounded-3xl border border-purple-500/10 text-center">
        <p className="text-xs text-zinc-400 mb-4">Can't find your interest?</p>
        <button className="w-full py-3 bg-white text-black text-xs font-bold rounded-xl uppercase tracking-widest shadow-xl">Found New Klub</button>
      </div>
    </div>
  );
};
