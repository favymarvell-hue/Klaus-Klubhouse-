
import React, { useState, useRef, useEffect } from 'react';
import { Book } from '../../types';
import { generateManhwaImage } from '../../services/geminiService';

interface BookCreationFlowProps {
  onComplete: (book: Book) => void;
  onCancel: () => void;
  authorId: string;
  prefill?: Partial<Book>;
}

export const BookCreationFlow: React.FC<BookCreationFlowProps> = ({ onComplete, onCancel, authorId, prefill }) => {
  const [step, setStep] = useState(1);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const coverInputRef = useRef<HTMLInputElement>(null);
  
  const [formData, setFormData] = useState({
    title: prefill?.title || '',
    genre: prefill?.genre || 'Billionaire',
    tags: '',
    ageRank: 'G' as any,
    synopsis: prefill?.synopsis || '',
    coverUrl: '',
    manuscriptFile: null as any
  });
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    if (prefill) {
      setFormData(prev => ({
        ...prev,
        title: prefill.title || prev.title,
        genre: prefill.genre || prev.genre,
        synopsis: prefill.synopsis || prev.synopsis
      }));
    }
  }, [prefill]);

  const handleAutoCover = async () => {
    if (!formData.title) return alert("Please enter a title first!");
    setIsGenerating(true);
    try {
      const prompt = { visualPrompt: `Stunning book cover for a ${formData.genre} novel titled "${formData.title}". ${formData.synopsis.substring(0, 100)}` };
      const url = await generateManhwaImage(prompt as any, []);
      setFormData({ ...formData, coverUrl: url });
    } catch (err) {
      console.error(err);
      alert("Failed to generate cover. Try manual upload.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData({ ...formData, manuscriptFile: { name: file.name, type: file.type, url: '' } });
    }
  };

  const handleFinish = () => {
    const finalBook: Book = {
      id: Math.random().toString(36).substr(2, 9),
      title: formData.title,
      genre: formData.genre,
      tags: formData.tags.split(',').map(t => t.trim()).filter(t => t !== ''),
      ageRank: formData.ageRank,
      synopsis: formData.synopsis,
      coverUrl: formData.coverUrl || 'https://images.unsplash.com/photo-1543004218-ee141104975a?q=80&w=400',
      authorId: authorId,
      chapters: [],
      contractStatus: 'NONE',
      manuscriptFile: formData.manuscriptFile,
      timestamp: Date.now()
    };
    onComplete(finalBook);
  };

  return (
    <div className="p-6 max-w-xl mx-auto space-y-8 animate-slide-up pb-32 pt-10">
      <div className="text-center">
        <p className="text-zinc-500 text-[10px] font-black uppercase tracking-widest mb-1">Project Phase {step} of 2</p>
        <h1 className="text-2xl font-cinzel font-bold text-white uppercase tracking-tighter">Manifest New Story</h1>
      </div>

      {step === 1 && (
        <div className="space-y-6">
          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-[10px] font-black text-zinc-600 uppercase tracking-widest ml-2">Book Title</label>
              <input 
                value={formData.title}
                onChange={e => setFormData({ ...formData, title: e.target.value })}
                placeholder="The Secret Legacy"
                className="w-full bg-zinc-900 border border-zinc-800 p-4 rounded-2xl text-white outline-none focus:border-purple-500 transition-all"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-black text-amber-500 uppercase tracking-widest ml-2 flex items-center gap-2">
                Already finished? <span>📁</span>
              </label>
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="w-full bg-zinc-900 border border-zinc-800 p-4 rounded-2xl text-zinc-500 text-sm cursor-pointer hover:bg-zinc-800 transition-colors flex justify-between items-center"
              >
                <span className="truncate pr-4">{formData.manuscriptFile ? formData.manuscriptFile.name : 'Upload PDF/ePub manuscript...'}</span>
                <span className="text-[9px] font-black uppercase text-amber-500 shrink-0">Upload</span>
              </div>
              <input 
                ref={fileInputRef}
                type="file" 
                accept=".pdf,.epub"
                onChange={handleFileChange}
                className="hidden" 
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
               <div className="space-y-1">
                 <label className="text-[10px] font-black text-zinc-600 uppercase tracking-widest ml-2">Genre</label>
                 <select 
                   value={formData.genre}
                   onChange={e => setFormData({ ...formData, genre: e.target.value })}
                   className="w-full bg-zinc-900 border border-zinc-800 p-4 rounded-2xl text-white outline-none"
                 >
                   {['Billionaire', 'Paranormal', 'Mafia', 'LGBT', 'Fantasy', 'Horror', 'Romance', 'Action', 'Sci-Fi', 'Xianxia'].map(g => (
                     <option key={g} value={g} className="bg-zinc-900">{g}</option>
                   ))}
                 </select>
               </div>
               <div className="space-y-1">
                 <label className="text-[10px] font-black text-zinc-600 uppercase tracking-widest ml-2">Age Rank</label>
                 <select 
                   value={formData.ageRank}
                   onChange={e => setFormData({ ...formData, ageRank: e.target.value as any })}
                   className="w-full bg-zinc-900 border border-zinc-800 p-4 rounded-2xl text-white outline-none"
                 >
                   {['G', 'PG-13', 'R', '18+'].map(r => (
                     <option key={r} value={r} className="bg-zinc-900">{r}</option>
                   ))}
                 </select>
               </div>
            </div>
            
            <div className="space-y-1">
              <label className="text-[10px] font-black text-zinc-600 uppercase tracking-widest ml-2">Synopsis</label>
              <textarea 
                value={formData.synopsis}
                onChange={e => setFormData({ ...formData, synopsis: e.target.value })}
                placeholder="Describe the heart of your tale..."
                className="w-full bg-zinc-900 border border-zinc-800 p-4 rounded-2xl text-white outline-none h-32 resize-none placeholder:text-zinc-700"
              />
            </div>
          </div>
          <button 
            disabled={!formData.title || !formData.synopsis}
            onClick={() => setStep(2)}
            className="w-full py-5 bg-white text-black font-black uppercase text-xs rounded-2xl tracking-[0.2em] shadow-xl disabled:opacity-30 active:scale-95 transition-all"
          >
            Design Concept →
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-8">
          <div className="flex flex-col items-center gap-6">
            <div className="w-56 aspect-[3/4] bg-zinc-900 rounded-[2rem] border border-zinc-800 overflow-hidden shadow-2xl relative group">
               {isGenerating && (
                 <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-10">
                   <div className="w-8 h-8 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                 </div>
               )}
               {formData.coverUrl ? (
                 <img src={formData.coverUrl} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
               ) : (
                 <div className="w-full h-full flex flex-col items-center justify-center text-zinc-800 text-xs font-bold uppercase tracking-widest p-8 text-center">
                    <span>No Concept Art</span>
                 </div>
               )}
            </div>
            <div className="grid grid-cols-2 gap-4 w-full">
              <button 
                onClick={handleAutoCover}
                className="py-4 bg-zinc-900 border border-zinc-800 text-zinc-400 text-[10px] font-black uppercase tracking-widest rounded-2xl hover:text-white transition-colors"
              >
                AI Manifest
              </button>
              <button 
                onClick={() => coverInputRef.current?.click()}
                className="w-full py-4 bg-zinc-900 border border-zinc-800 text-zinc-400 text-[10px] font-black uppercase tracking-widest rounded-2xl hover:text-white transition-colors"
              >
                Local Upload
              </button>
              <input ref={coverInputRef} type="file" accept="image/*" className="hidden" onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) setFormData({ ...formData, coverUrl: URL.createObjectURL(file) });
              }} />
            </div>
          </div>
          <div className="pt-6 flex flex-col gap-4">
            <button 
              onClick={handleFinish}
              className="w-full py-5 bg-gradient-to-r from-purple-600 to-amber-500 text-white font-black uppercase text-xs rounded-2xl tracking-[0.2em] shadow-2xl active:scale-95 transition-all"
            >
              Initialize Production
            </button>
            <button 
              onClick={() => setStep(1)}
              className="text-zinc-600 text-[10px] font-black uppercase tracking-widest text-center"
            >
              ← Back to Details
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
