
import React, { useState, useRef } from 'react';
import { Book, User, EditorSector } from '../../types';
import { Button } from '../ui/Button';

interface OwnerPanelProps {
  books: Book[];
  onUpload: (book: Book) => void;
  onExit: () => void;
}

export const OwnerPanel: React.FC<OwnerPanelProps> = ({ books, onUpload, onExit }) => {
  const [pin, setPin] = useState('');
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [activeTab, setActiveTab] = useState<'DASHBOARD' | 'REVIEWS' | 'UPLOAD' | 'LIBRARY' | 'INFLUENCERS'>('DASHBOARD');
  const [formData, setFormData] = useState({
    title: '',
    genre: 'Billionaire',
    synopsis: '',
    coverUrl: '',
    manuscriptName: ''
  });
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === '258074') {
      setIsAuthorized(true);
    } else {
      alert("Unauthorized Access. The Matrix is protecting its core.");
      onExit();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Added timestamp to satisfy Book interface
    const newBook: Book = {
      id: 'permanent-' + Date.now(),
      title: formData.title,
      genre: formData.genre,
      tags: ['EXCLUSIVE', 'OWNER_PERMANENT'],
      ageRank: '18+',
      synopsis: formData.synopsis,
      coverUrl: formData.coverUrl || 'https://images.unsplash.com/photo-1543004218-ee141104975a?q=80&w=400',
      authorId: 'KLAUS_OWNER',
      chapters: [],
      contractStatus: 'ACCEPTED',
      isOwnerUpload: true,
      timestamp: Date.now()
    };
    onUpload(newBook);
    alert("STORY MANIFESTED PERMANENTLY. Readers will now reflect this change.");
    setFormData({ title: '', genre: 'Billionaire', synopsis: '', coverUrl: '', manuscriptName: '' });
  };

  if (!isAuthorized) {
    return (
      <div className="fixed inset-0 z-[300] bg-black flex flex-col items-center justify-center p-6 animate-slide-up">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[30rem] font-cinzel font-bold text-zinc-900/20 select-none">K</div>
        <form onSubmit={handleAuth} className="w-full max-w-sm space-y-8 text-center relative z-10">
          <div className="text-6xl mb-4 animate-bounce">🎩</div>
          <h1 className="text-3xl font-cinzel text-white uppercase tracking-tighter">Owner Verification</h1>
          <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-[0.3em]">Enter Master Pin</p>
          <input 
            type="password"
            value={pin}
            onChange={e => setPin(e.target.value)}
            className="w-full bg-zinc-900 border-b-2 border-zinc-800 p-4 rounded-t-2xl text-center text-white font-black tracking-[1em] outline-none focus:border-amber-500 transition-all text-xl"
            autoFocus
          />
          <div className="flex flex-col gap-3">
            <Button type="submit" className="w-full py-5 rounded-2xl text-xs uppercase tracking-widest font-black">Decrypt & Access</Button>
            <button onClick={onExit} type="button" className="text-zinc-600 text-[10px] font-black uppercase tracking-widest mt-4">Abort Connection</button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6 bg-zinc-950 pb-40 space-y-10 animate-slide-up">
      <header className="flex justify-between items-center max-w-5xl mx-auto border-b border-zinc-900 pb-8">
        <div>
          <h1 className="text-3xl font-cinzel font-bold text-white uppercase tracking-tighter">Master Suite</h1>
          <p className="text-amber-500 text-[10px] font-bold uppercase tracking-[0.4em]">Klaus Infrastructure Authority</p>
        </div>
        <button onClick={onExit} className="w-12 h-12 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-600 hover:text-white transition-all">✕</button>
      </header>

      <nav className="flex gap-4 max-w-5xl mx-auto overflow-x-auto no-scrollbar">
        {[
          { id: 'DASHBOARD', label: 'Matrix Overview', icon: '📊' },
          { id: 'REVIEWS', label: 'Global Reviews', icon: '⚖️' },
          { id: 'LIBRARY', label: 'All Content', icon: '📚' },
          { id: 'UPLOAD', label: 'Special Corner', icon: '🖋️' },
          { id: 'INFLUENCERS', label: 'Viral Events', icon: '📣' },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex-shrink-0 px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === tab.id ? 'bg-white text-black shadow-xl' : 'bg-zinc-900 text-zinc-500 hover:text-white'}`}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
      </nav>

      <div className="max-w-5xl mx-auto">
        {activeTab === 'DASHBOARD' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-slide-up">
            <StatCard label="Total Community Stories" value={books.length.toString()} color="text-purple-400" />
            <StatCard label="Matrix Influence" value="∞" color="text-amber-400" />
            <StatCard label="Active Producers" value="1,240" color="text-green-400" />
            <div className="md:col-span-3 bg-zinc-900 p-8 rounded-[3rem] border border-zinc-800">
               <h3 className="text-white font-cinzel font-bold mb-4 uppercase">System Logs</h3>
               <div className="space-y-2">
                 {[1,2,3].map(i => (
                   <div key={i} className="text-[10px] text-zinc-500 border-b border-zinc-800/50 py-2 flex justify-between">
                     <span>[SYSTEM] Encryption sync successful - Node {i}</span>
                     <span>JUST NOW</span>
                   </div>
                 ))}
               </div>
            </div>
          </div>
        )}

        {activeTab === 'INFLUENCERS' && (
           <div className="space-y-8 animate-slide-up">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-[3rem]">
                  <p className="text-zinc-600 text-[9px] font-black uppercase mb-1">Total Event Payouts</p>
                  <p className="text-4xl font-black text-amber-500">$12,450</p>
               </div>
               <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-[3rem]">
                  <p className="text-zinc-600 text-[9px] font-black uppercase mb-1">Active Ambassadors</p>
                  <p className="text-4xl font-black text-white">42</p>
               </div>
             </div>
             <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-[3rem] space-y-4">
                <h3 className="text-white font-bold uppercase text-sm">Influencer Leaderboard</h3>
                <div className="space-y-2">
                   {['Influencer_X', 'Superstar_Manhwa', 'ReaderQueen'].map((inf, i) => (
                     <div key={inf} className="flex justify-between items-center py-3 border-b border-zinc-800/50">
                        <span className="text-zinc-300 text-sm">{i+1}. {inf}</span>
                        <span className="text-amber-500 font-black text-xs">{(500 - (i*120))} REFS</span>
                     </div>
                   ))}
                </div>
             </div>
           </div>
        )}

        {activeTab === 'REVIEWS' && (
          <div className="space-y-6 animate-slide-up">
            <h3 className="text-white font-cinzel font-bold px-2 uppercase tracking-widest">Cross-Sector Intelligence</h3>
            <div className="grid grid-cols-1 gap-4">
              {['Manuscript #245: Dark Prince', 'Artist Submission: Solo Leveling Set', 'Trailer Render: Rising Sun'].map(item => (
                <div key={item} className="bg-zinc-900 border border-zinc-800 p-6 rounded-[2rem] flex justify-between items-center">
                  <div>
                    <h4 className="text-white font-bold">{item}</h4>
                    <p className="text-zinc-500 text-[9px] font-black uppercase tracking-widest mt-1">Pending Editorial Audit</p>
                  </div>
                  <button className="bg-white text-black px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest">Audit Now</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'LIBRARY' && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-slide-up">
            {books.map(book => (
              <div key={book.id} className="bg-zinc-900 rounded-2xl border border-zinc-800 p-3 group">
                <div className="aspect-[3/4] rounded-xl overflow-hidden mb-3 relative">
                  <img src={book.coverUrl} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  {book.isOwnerUpload && <div className="absolute top-2 left-2 bg-amber-500 text-black text-[7px] font-black px-2 py-0.5 rounded uppercase">Owner Original</div>}
                </div>
                <h4 className="text-white font-bold text-xs truncate">{book.title}</h4>
                <p className="text-zinc-500 text-[8px] font-black uppercase mt-1">{book.genre}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'UPLOAD' && (
          <div className="animate-slide-up bg-zinc-900 border border-zinc-800 p-10 rounded-[3rem] shadow-2xl space-y-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-amber-500/10 rounded-full flex items-center justify-center mx-auto mb-4 text-4xl">🖋️</div>
              <h3 className="text-2xl font-cinzel text-white uppercase tracking-tighter">Special Corner</h3>
              <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-[0.4em] mt-2">Publish Permanently to the App</p>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6 max-w-lg mx-auto">
              <input 
                required
                value={formData.title}
                onChange={e => setFormData({ ...formData, title: e.target.value })}
                placeholder="Story Title"
                className="w-full bg-zinc-950 border border-zinc-800 p-5 rounded-2xl text-white outline-none focus:border-amber-500 transition-all placeholder:text-zinc-800"
              />
              <select 
                value={formData.genre}
                onChange={e => setFormData({ ...formData, genre: e.target.value })}
                className="w-full bg-zinc-950 border border-zinc-800 p-5 rounded-2xl text-white outline-none"
              >
                {['Billionaire', 'Paranormal', 'Mafia', 'LGBT', 'Action', 'Fantasy', 'Horror', 'Historical'].map(g => (
                  <option key={g} value={g} className="bg-zinc-950">{g}</option>
                ))}
              </select>
              <textarea 
                required
                value={formData.synopsis}
                onChange={e => setFormData({ ...formData, synopsis: e.target.value })}
                placeholder="Masterwork Synopsis..."
                className="w-full h-40 bg-zinc-950 border border-zinc-800 p-5 rounded-2xl text-white outline-none resize-none placeholder:text-zinc-800"
              />
              <input 
                value={formData.coverUrl}
                onChange={e => setFormData({ ...formData, coverUrl: e.target.value })}
                placeholder="Aesthetic Cover URL"
                className="w-full bg-zinc-950 border border-zinc-800 p-5 rounded-2xl text-white outline-none"
              />
              
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="w-full bg-zinc-950 border-2 border-dashed border-zinc-800 p-10 rounded-3xl text-center cursor-pointer hover:border-amber-500/50 transition-all"
              >
                <span className="text-zinc-600 font-bold uppercase tracking-widest text-xs">{formData.manuscriptName || 'ATTACH PDF / EPUB SOURCE'}</span>
                <input ref={fileInputRef} type="file" accept=".pdf,.epub" className="hidden" onChange={(e) => setFormData({ ...formData, manuscriptName: e.target.files?.[0]?.name || '' })} />
              </div>

              <button className="w-full py-6 bg-gradient-to-r from-amber-600 to-amber-400 text-black font-black uppercase text-xs rounded-3xl tracking-[0.3em] shadow-2xl active:scale-95 transition-all">
                Finalize & Manifest
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

const StatCard = ({ label, value, color }: { label: string; value: string; color: string }) => (
  <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-[2rem]">
    <p className="text-zinc-600 text-[9px] font-black uppercase tracking-widest mb-1">{label}</p>
    <p className={`text-4xl font-black ${color}`}>{value}</p>
  </div>
);
