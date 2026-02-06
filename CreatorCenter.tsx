
import React from 'react';
import { User, Book, Asset, AssignedScript } from '../../types';
import { AuthorCenter } from './AuthorCenter';

interface CreatorCenterProps {
  user: User;
  books: Book[];
  assets: Asset[];
  onStartNew: (prefill?: Partial<Book>) => void;
  onEditItem: (item: any) => void;
  onPickScript: (script: AssignedScript) => void;
}

export const CreatorCenter: React.FC<CreatorCenterProps> = ({ user, books, assets, onStartNew, onEditItem, onPickScript }) => {
  if (user.workerRole === 'MERCH_PRODUCER') {
    return (
      <div className="h-screen flex items-center justify-center p-6 text-center animate-fade-in bg-zinc-950">
        <div className="space-y-8 max-w-sm">
          <div className="text-[120px] animate-pulse">👟</div>
          <h1 className="text-4xl font-cinzel font-black text-white tracking-tighter uppercase leading-none">FRANCHISE<br/><span className="text-zinc-700">INFRASTRUCTURE</span></h1>
          <div className="bg-amber-500/10 text-amber-500 border border-amber-500/20 px-8 py-3 rounded-full font-black text-[10px] uppercase tracking-[0.3em] inline-block">NODE: OFFLINE</div>
          <p className="text-zinc-500 text-xs leading-relaxed font-medium">Logistics tracks are paused until community scale reaches 10M active manifests. Pre-production enabled.</p>
        </div>
      </div>
    );
  }

  if (user.workerRole === 'AUTHOR') {
    return <AuthorCenter user={user} books={books} onStartNew={onStartNew} onEditBook={onEditItem} />;
  }

  return (
    <div className="p-10 pb-40 space-y-16 animate-fade-in max-w-5xl mx-auto">
      <header className="flex justify-between items-end border-b border-white/5 pb-10">
        <div>
          <span className="text-[10px] font-black tracking-[0.5em] text-zinc-600 uppercase block mb-2">Central Operations</span>
          <h1 className="text-4xl font-cinzel font-black text-white tracking-tighter uppercase leading-none">
            {user.workerRole === 'ARTIST' ? "ARTIST ATELIER" : "MOTION STUDIO"}
          </h1>
          <p className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.3em] mt-3">Rank: {user.rank} • {user.views?.toLocaleString() || 0} IMPACT</p>
        </div>
        <button 
          onClick={() => onStartNew()}
          className="bg-white text-black px-12 py-4 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] shadow-[0_0_30px_rgba(255,255,255,0.1)] hover:scale-105 active:scale-95 transition-all"
        >
          {user.workerRole === 'ARTIST' ? 'New Draft' : 'Render Trailer'}
        </button>
      </header>

      {/* Artist and Animator views would go here */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {assets.map(asset => (
           <div key={asset.id} onClick={() => onEditItem(asset)} className="bg-zinc-950/40 border border-white/5 p-6 rounded-[2.5rem] flex items-center gap-6 cursor-pointer premium-hover">
              <div className="w-20 h-28 bg-zinc-900 rounded-2xl overflow-hidden shadow-2xl relative shrink-0">
                <img src={asset.previewUrl} className="w-full h-full object-cover opacity-80" />
              </div>
              <div className="flex-1 space-y-2">
                <div className="inline-block bg-amber-500/10 text-amber-500 px-3 py-0.5 rounded-full text-[7px] font-black uppercase tracking-widest">{asset.type}</div>
                <h3 className="text-white font-cinzel font-bold text-lg uppercase tracking-tighter leading-tight">{asset.title}</h3>
                <p className="text-zinc-600 text-[9px] font-black uppercase tracking-widest">Status: {asset.status}</p>
              </div>
           </div>
        ))}
        {assets.length === 0 && (
          <div className="md:col-span-2 bg-zinc-950/20 border border-white/5 border-dashed p-16 rounded-[3rem] text-center">
            <p className="text-zinc-600 font-playfair italic text-lg">"No assets manifested yet."</p>
          </div>
        )}
      </div>
    </div>
  );
};
