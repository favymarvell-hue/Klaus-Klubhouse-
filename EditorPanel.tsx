
import React, { useState } from 'react';
import { User, EditorSector, Book, Asset } from '../../types';

interface EditorPanelProps {
  user: User;
  onApprove: (id: string) => void;
  onReject: (id: string, reason: string) => void;
}

export const EditorPanel: React.FC<EditorPanelProps> = ({ user, onApprove, onReject }) => {
  const [activeSector, setActiveSector] = useState<EditorSector>(user.editorSector || 'AUTHORS');
  const [shuffleStatus, setShuffleStatus] = useState<string>('Next shuffle in 3 days');

  const sectors: Record<EditorSector, { title: string; icon: string }> = {
    AUTHORS: { title: 'Manuscripts HQ', icon: '✒️' },
    ARTISTS: { title: 'Storyboard Studio', icon: '🎨' },
    ANIMATORS: { title: 'Animation Review', icon: '🎬' },
    FRANCHISE: { title: 'Brand Licensing', icon: '👟' }
  };

  const mockQueue = [
    { id: 'q1', type: 'AUTHORS', title: 'The Billionaire Surrogate', creator: 'AuthorZero', time: '2h ago' },
    { id: 'q2', type: 'ARTISTS', title: 'Solo Leveling Panel Set', creator: 'DrawMaster', time: '5h ago' },
    { id: 'q3', type: 'ANIMATORS', title: 'Mid-Season Trailer', creator: 'VFX_Pro', time: '1d ago' },
    { id: 'q4', type: 'AUTHORS', title: 'Mafia Queen Rising', creator: 'PenGoddess', time: '10m ago' },
  ].filter(q => q.type === activeSector);

  const handleShuffle = () => {
    alert("Shuffling sector assignments across the Matrix... Everybody is getting a new turn.");
    setShuffleStatus('Sector Shuffle Complete: All assignments randomized for the week.');
  };

  return (
    <div className="p-6 pb-40 space-y-10 animate-slide-up max-w-4xl mx-auto">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-cinzel font-bold text-white tracking-tighter uppercase">
            {user.isChiefEditor ? 'Chief Editor HQ' : 'Editorial Board'}
          </h1>
          <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest">
            {user.isChiefEditor ? 'Yearly Term: Active' : `Current Sector: ${sectors[activeSector].title}`}
          </p>
        </div>
        <div className="bg-amber-500/10 border border-amber-500/20 px-4 py-2 rounded-full">
           <span className="text-amber-500 text-[10px] font-black uppercase">Influence: {user.points || 0} PTS</span>
        </div>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 bg-zinc-900 p-1 rounded-2xl border border-zinc-800">
        {(Object.keys(sectors) as EditorSector[]).map(sector => (
          <button
            key={sector}
            onClick={() => setActiveSector(sector)}
            className={`px-4 py-3 rounded-xl text-[10px] font-black uppercase transition-all flex items-center justify-center gap-2 ${activeSector === sector ? 'bg-white text-black shadow-lg' : 'text-zinc-500 hover:text-white'}`}
          >
            {sectors[sector].icon} {sector}
          </button>
        ))}
      </div>

      <section className="space-y-4">
        <div className="flex justify-between items-center px-2">
          <h2 className="text-zinc-400 text-xs font-black uppercase tracking-widest">Awaiting QC Review</h2>
          <span className="text-[8px] text-zinc-600 font-bold uppercase tracking-widest">{mockQueue.length} Pending</span>
        </div>
        
        {mockQueue.length === 0 ? (
          <div className="bg-zinc-900/30 border-2 border-dashed border-zinc-800 rounded-3xl p-20 text-center">
            <p className="text-zinc-600 italic font-playfair">Queue cleared. The Matrix is balanced.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {mockQueue.map(item => (
              <div key={item.id} className="bg-zinc-900 border border-zinc-800 p-6 rounded-[2.5rem] flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="space-y-1">
                  <h3 className="text-white font-bold text-lg">{item.title}</h3>
                  <p className="text-zinc-500 text-[10px] uppercase font-bold tracking-widest">By {item.creator} • Received {item.time}</p>
                </div>
                <div className="flex gap-3 w-full md:w-auto">
                   <button className="flex-1 md:flex-none px-6 py-3 bg-zinc-800 text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-zinc-700">View</button>
                   <button onClick={() => onApprove(item.id)} className="flex-1 md:flex-none px-6 py-3 bg-green-600 text-white text-[10px] font-black uppercase tracking-widest rounded-xl">Pass</button>
                   <button onClick={() => onReject(item.id, 'Revision needed')} className="flex-1 md:flex-none px-6 py-3 bg-red-600 text-white text-[10px] font-black uppercase tracking-widest rounded-xl">Fail</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="bg-gradient-to-br from-zinc-900 to-amber-900/10 border border-zinc-800 p-8 rounded-[3rem] space-y-4 relative overflow-hidden">
         <div className="absolute -right-10 -bottom-10 text-[12rem] opacity-5">⚖️</div>
         <h3 className="text-white font-cinzel font-bold text-lg uppercase">System Operations</h3>
         <p className="text-zinc-500 text-xs leading-relaxed max-w-md">Hard work triggers promotion tracks. Chief Editors are rotated yearly based on influence points and accuracy scores.</p>
         
         {user.isChiefEditor && (
           <div className="pt-4 flex flex-col gap-3">
             <button 
               onClick={handleShuffle}
               className="bg-white text-black px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-2xl active:scale-95 transition-all"
             >
               Perform Weekly Shuffle
             </button>
             <p className="text-[10px] text-amber-500 font-bold uppercase tracking-widest text-center">{shuffleStatus}</p>
           </div>
         )}
      </section>
    </div>
  );
};
