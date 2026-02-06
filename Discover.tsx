
import React, { useState, useMemo } from 'react';
import { Book, User } from '../../types';

interface DiscoverProps {
  stories: Book[];
  user: User;
  onSelectStory: (story: Book) => void;
  onToggleWishlist: (storyId: string) => void;
}

export const Discover: React.FC<DiscoverProps> = ({ stories, user, onSelectStory, onToggleWishlist }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeGenre, setActiveGenre] = useState('All');
  const [sortBy, setSortBy] = useState<'newest' | 'popular' | 'trending'>('newest');

  const legendary = [
    { id: 'l1', title: 'Solo Leveling: Arise', category: 'LEGENDARY', authorId: 'System_HQ', description: 'The peak of hunter world.', coverUrl: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=400' },
    { id: 'l2', title: 'Beginning After The End', category: 'LEGENDARY', authorId: 'TurtleMe', description: 'Reincarnated king.', coverUrl: 'https://images.unsplash.com/photo-1541873676947-99cd9713e2b3?q=80&w=400' },
    { id: 'l3', title: 'Tower of God', category: 'LEGENDARY', authorId: 'SIU_Klaus', description: 'Climb the tower.', coverUrl: 'https://images.unsplash.com/photo-1578632738908-4844da3c8631?q=80&w=400' },
  ];

  const filteredStories = useMemo(() => {
    let result = [...stories];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(s => 
        s.title.toLowerCase().includes(q) || 
        s.genre.toLowerCase().includes(q) ||
        s.synopsis.toLowerCase().includes(q)
      );
    }

    if (activeGenre !== 'All') {
      result = result.filter(s => s.genre === activeGenre);
    }

    result.sort((a, b) => {
      if (sortBy === 'newest') return b.timestamp - a.timestamp;
      if (sortBy === 'popular') return (b.views || 0) - (a.views || 0);
      if (sortBy === 'trending') return (b.likes || 0) - (a.likes || 0);
      return 0;
    });

    return result;
  }, [stories, searchQuery, activeGenre, sortBy]);

  const genres = ['All', 'Billionaire', 'Fantasy', 'Action', 'Romance', 'Mafia', 'LGBT', 'Horror'];

  return (
    <div className="p-8 pb-40 space-y-12 animate-fade-in max-w-7xl mx-auto">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-white/5 pb-10">
        <div className="space-y-1">
          <span className="text-[10px] font-black tracking-[0.4em] text-amber-500 uppercase block">Klaus Infrastructure</span>
          <h1 className="text-4xl font-cinzel font-black text-white uppercase tracking-tighter">THE LIBRARY</h1>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto items-center">
          <div className="relative w-full sm:w-80 group">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 opacity-30 group-focus-within:opacity-100 transition-opacity">🔍</span>
            <input 
              type="text"
              placeholder="Search the archive..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-zinc-950 border border-white/10 rounded-2xl py-3 pl-12 pr-4 text-xs font-medium text-white focus:outline-none focus:border-amber-500/50 transition-all placeholder:text-zinc-800"
            />
          </div>
          
          <div className="flex items-center gap-4 bg-zinc-950 p-2 pl-6 rounded-2xl border border-white/5 shadow-2xl">
            <span className="text-zinc-500 text-[10px] font-black uppercase tracking-widest">Balance</span>
            <div className="bg-amber-500 text-black px-4 py-1.5 rounded-xl text-xs font-black">🪙 {user.credits}</div>
          </div>
        </div>
      </header>

      {/* Hero / Legendary Section */}
      {!searchQuery && activeGenre === 'All' && (
        <section className="animate-fade-in">
          <div className="flex justify-between items-baseline mb-8">
            <h2 className="text-white text-lg font-cinzel font-black uppercase tracking-widest">Legendary Manifestations</h2>
            <span className="text-zinc-600 text-[9px] font-black uppercase tracking-[0.3em] cursor-pointer hover:text-white transition-colors">Archive Select</span>
          </div>
          <div className="flex gap-8 overflow-x-auto no-scrollbar pb-10 -mx-4 px-4">
            {legendary.map(story => (
              <div key={story.id} className="flex-shrink-0 w-72 group cursor-pointer premium-hover">
                <div className="w-full aspect-[3/4.5] bg-zinc-950 rounded-[2.5rem] overflow-hidden mb-6 shadow-2xl relative border border-white/5 transition-all group-hover:border-amber-500/30">
                  <img src={story.coverUrl} className="w-full h-full object-cover transition-all duration-1000 scale-100 group-hover:scale-110 opacity-70 group-hover:opacity-100" />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-90 group-hover:opacity-60 transition-opacity"></div>
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="inline-block bg-white text-black text-[7px] font-black px-3 py-1 rounded-full uppercase mb-2 shadow-lg">Klaus Elite</div>
                    <h3 className="text-white text-xl font-cinzel font-bold leading-tight group-hover:text-amber-500 transition-colors">{story.title}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Main Grid Controls */}
      <section className="space-y-10">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 border-t border-white/5 pt-10">
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 max-w-full">
            {genres.map(f => (
               <button 
                 key={f} 
                 onClick={() => setActiveGenre(f)}
                 className={`px-5 py-2 rounded-full text-[9px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${activeGenre === f ? 'bg-white text-black shadow-lg shadow-white/10' : 'bg-zinc-950 border border-white/5 text-zinc-600 hover:text-white'}`}
               >
                 {f}
               </button>
            ))}
          </div>

          <div className="flex items-center gap-4 bg-zinc-950/50 p-1 rounded-2xl border border-white/5">
            {(['newest', 'popular', 'trending'] as const).map(sort => (
              <button
                key={sort}
                onClick={() => setSortBy(sort)}
                className={`px-4 py-2 rounded-xl text-[8px] font-black uppercase tracking-widest transition-all ${sortBy === sort ? 'bg-zinc-800 text-white' : 'text-zinc-600 hover:text-zinc-300'}`}
              >
                {sort}
              </button>
            ))}
          </div>
        </div>
        
        {filteredStories.length === 0 ? (
          <div className="bg-zinc-950/20 border border-white/5 border-dashed rounded-[3rem] p-32 text-center space-y-6">
            <div className="w-20 h-20 bg-zinc-900/50 rounded-full flex items-center justify-center mx-auto text-4xl opacity-20">🎭</div>
            <p className="text-zinc-600 italic font-playfair text-xl">"The matrix has no manifestation matching your search."</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-10">
            {filteredStories.map(story => {
              const inWishlist = user.wishlist?.includes(story.id);
              return (
                <div key={story.id} className="group cursor-pointer premium-hover flex flex-col h-full">
                   <div 
                    onClick={() => onSelectStory(story)}
                    className="aspect-[3/4.5] bg-zinc-950 rounded-[2.5rem] overflow-hidden relative border border-white/5 transition-all group-hover:border-purple-500/40 shadow-xl mb-6"
                   >
                      <img src={story.coverUrl} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-1000" />
                      
                      {/* Status / Badge */}
                      <div className="absolute top-4 left-4 flex flex-col gap-2">
                        {story.isOwnerUpload && <div className="bg-amber-500 text-black text-[6px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest shadow-lg">Original</div>}
                        <div className="bg-black/60 backdrop-blur-md px-2 py-0.5 rounded-full text-[6px] text-zinc-300 font-black border border-white/10 uppercase tracking-widest">1 Kredit</div>
                      </div>

                      {/* Wishlist Toggle */}
                      <button 
                        onClick={(e) => { e.stopPropagation(); onToggleWishlist(story.id); }}
                        className={`absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center transition-all backdrop-blur-md border ${inWishlist ? 'bg-amber-500 border-amber-500 text-black' : 'bg-black/40 border-white/10 text-white hover:bg-black/60'}`}
                      >
                        {inWishlist ? '★' : '☆'}
                      </button>

                      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-zinc-950 to-transparent opacity-80"></div>
                   </div>

                   <div className="flex-1 space-y-2 px-2" onClick={() => onSelectStory(story)}>
                     <h3 className="text-sm font-cinzel font-black truncate text-white uppercase tracking-tight group-hover:text-amber-500 transition-colors">{story.title}</h3>
                     <div className="flex justify-between items-center">
                       <p className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.2em]">{story.genre}</p>
                       <div className="flex gap-2 items-center text-[9px] text-zinc-700 font-bold">
                         <span>👁️ {story.views || 0}</span>
                         <span>❤️ {story.likes || 0}</span>
                       </div>
                     </div>
                   </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Wishlist Section if any */}
      {user.wishlist && user.wishlist.length > 0 && !searchQuery && (
        <section className="pt-20 border-t border-white/5 animate-fade-in">
           <div className="flex justify-between items-baseline mb-8">
            <h2 className="text-white text-lg font-cinzel font-black uppercase tracking-widest">Your Private Collection</h2>
            <span className="text-zinc-600 text-[9px] font-black uppercase tracking-[0.3em]">{user.wishlist.length} Items</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-6">
            {stories.filter(s => user.wishlist?.includes(s.id)).map(story => (
              <div key={story.id} onClick={() => onSelectStory(story)} className="group cursor-pointer flex flex-col gap-3">
                 <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-zinc-900 border border-white/5 group-hover:border-amber-500/50 transition-all">
                    <img src={story.coverUrl} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-all duration-700" />
                 </div>
                 <h4 className="text-[10px] font-bold text-zinc-400 truncate uppercase group-hover:text-white">{story.title}</h4>
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="py-20 flex items-center justify-center opacity-10">
        <div className="w-1.5 h-1.5 rounded-full bg-white mx-2"></div>
        <div className="w-1.5 h-1.5 rounded-full bg-white mx-2"></div>
        <div className="w-1.5 h-1.5 rounded-full bg-white mx-2"></div>
      </div>
    </div>
  );
};
