
import React, { useState } from 'react';

interface ReaderPreferencesProps {
  onComplete: (content: 'BOOKS' | 'MANHWAS' | 'BOTH', genres: string[]) => void;
}

export const ReaderPreferences: React.FC<ReaderPreferencesProps> = ({ onComplete }) => {
  const [content, setContent] = useState<'BOOKS' | 'MANHWAS' | 'BOTH' | null>(null);
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);

  const genres = [
    'Billionaire', 'Paranormal', 'Mafia', 'LGBT', 'Romance', 'Action', 
    'Fantasy', 'Horror', 'Mystery', 'Historical', 'Sci-Fi', 'Comedy'
  ];

  const toggleGenre = (genre: string) => {
    setSelectedGenres(prev => 
      prev.includes(genre) ? prev.filter(g => g !== genre) : [...prev, genre]
    );
  };

  if (!content) {
    return (
      <div className="min-h-screen flex flex-col p-6 space-y-12 animate-slide-up max-w-2xl mx-auto pt-20">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-cinzel font-bold text-white tracking-tighter uppercase">Choose Your Vibe</h1>
          <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-[0.3em]">How do you want to consume stories?</p>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {(['BOOKS', 'MANHWAS', 'BOTH'] as const).map(type => (
            <button
              key={type}
              onClick={() => setContent(type)}
              className="group bg-zinc-900 border border-zinc-800 p-8 rounded-[2rem] text-left transition-all hover:border-amber-500/50 hover:bg-zinc-800/50 flex justify-between items-center"
            >
              <div>
                <h2 className="text-2xl font-cinzel text-white mb-1 uppercase">{type}</h2>
                <p className="text-zinc-500 text-xs uppercase font-black tracking-widest">
                  {type === 'BOOKS' ? 'The power of prose and imagination.' : type === 'MANHWAS' ? 'Visual excellence and cinematic pacing.' : 'The best of both literary worlds.'}
                </p>
              </div>
              <span className="text-2xl opacity-20 group-hover:opacity-100 transition-opacity">→</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col p-6 space-y-12 animate-slide-up max-w-2xl mx-auto pt-20">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-cinzel font-bold text-white tracking-tighter uppercase">Pick Your Cravings</h1>
        <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-[0.3em]">Personalizing your library</p>
      </div>

      <section className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-zinc-400 text-xs font-black uppercase tracking-widest">Favorite Genres</h2>
          <button onClick={() => setContent(null)} className="text-[10px] text-zinc-600 font-bold uppercase underline">Change Choice</button>
        </div>
        <div className="flex flex-wrap gap-2">
          {genres.map(genre => (
            <button
              key={genre}
              onClick={() => toggleGenre(genre)}
              className={`px-6 py-3 rounded-full border transition-all text-[10px] font-black uppercase ${selectedGenres.includes(genre) ? 'bg-amber-500 text-black border-amber-500 shadow-lg shadow-amber-500/20' : 'bg-zinc-900 border-zinc-800 text-zinc-500'}`}
            >
              {genre}
            </button>
          ))}
        </div>
      </section>

      <div className="pt-10">
        <button 
          disabled={selectedGenres.length === 0}
          onClick={() => onComplete(content, selectedGenres)}
          className="w-full py-5 bg-white text-black font-black uppercase text-xs rounded-2xl tracking-[0.2em] shadow-xl disabled:opacity-30 active:scale-95 transition-all"
        >
          Enter the matrix →
        </button>
      </div>
    </div>
  );
};
