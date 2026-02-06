
import React, { useEffect, useState } from 'react';
import { StoryAnalysis, Panel, Chapter, User, Comment } from '../types';
import { Button } from './ui/Button';

interface ManhwaViewerProps {
  story: StoryAnalysis;
  chapter: Chapter;
  user: User;
  onReset: () => void;
  onGenerateImage: (panelId: string) => void;
  onLikeChapter: (chapterId: string) => void;
  onPostComment: (chapterId: string, text: string) => void;
}

export const ManhwaViewer: React.FC<ManhwaViewerProps> = ({ 
  story, 
  chapter, 
  user,
  onReset, 
  onGenerateImage,
  onLikeChapter,
  onPostComment
}) => {
  const [commentText, setCommentText] = useState('');
  const isLiked = user.likedChapters?.includes(chapter.id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (commentText.trim()) {
      onPostComment(chapter.id, commentText);
      setCommentText('');
    }
  };

  return (
    <div className="w-full bg-black min-h-screen pb-40 font-inter">
      {/* Cinematic Sticky Header */}
      <div className="sticky top-0 z-[100] bg-black/80 backdrop-blur-2xl border-b border-white/5 px-6 py-4 flex justify-between items-center shadow-2xl">
        <div className="flex-1">
          <h2 className="text-sm font-cinzel font-black text-white truncate max-w-[200px] uppercase tracking-tight">{story.title}</h2>
          <div className="flex items-center gap-3">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
            <p className="text-[9px] text-zinc-500 font-black tracking-[0.3em] uppercase">Episode {chapter.number}</p>
          </div>
        </div>
        <button 
          onClick={onReset} 
          className="text-[9px] font-black text-zinc-500 bg-zinc-900/50 px-4 py-2 rounded-xl uppercase border border-white/5 hover:text-white hover:bg-zinc-800 transition-all active:scale-95"
        >
          Close Manifest
        </button>
      </div>

      {/* Vertical Webtoon Strip Container */}
      <div className="w-full max-w-3xl mx-auto space-y-0">
        {story.panels.map((panel, index) => (
          <div key={panel.id} className="relative flex flex-col items-center">
            
            {/* Narrative Blocks */}
            {panel.narrative && (
              <div className="w-full px-10 py-16 bg-gradient-to-b from-black via-[#0a0a0a] to-black">
                <p className="text-zinc-400 text-center italic font-playfair text-xl md:text-2xl leading-relaxed max-w-lg mx-auto selection:bg-purple-500/20">
                  {panel.narrative}
                </p>
              </div>
            )}

            {/* High-Impact Visual Panel */}
            <div className="relative w-full aspect-[9/16] bg-[#050505] flex items-center justify-center overflow-hidden border-y border-white/5 shadow-2xl">
              {panel.imageUrl ? (
                <img 
                  src={panel.imageUrl} 
                  alt={panel.description} 
                  className="w-full h-full object-cover animate-fade-in transition-all duration-1000"
                  loading="lazy"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-12 text-center relative group">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(124,58,237,0.05)_0%,transparent_70%)]"></div>
                  <div className="mb-6 text-5xl opacity-20 group-hover:scale-110 transition-transform">✨</div>
                  <h3 className="text-zinc-600 font-cinzel text-[10px] tracking-[0.6em] mb-6 uppercase">PANEL 0{index + 1}</h3>
                  <p className="text-zinc-700 text-sm mb-10 px-8 italic font-playfair leading-relaxed">"{panel.description}"</p>
                  <Button 
                    variant="outline" 
                    isLoading={panel.isGenerating}
                    onClick={() => onGenerateImage(panel.id)}
                    className="border-white/10 text-zinc-500 px-10 py-4 hover:border-amber-500/50 hover:text-white"
                  >
                    Invoke Vision
                  </Button>
                </div>
              )}
              
              {/* Atmospheric Vignette */}
              <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black/40 via-transparent to-black/60"></div>
            </div>

            {/* Cinematic Dialog bubbles */}
            {panel.dialogue && (
              <div className="w-full px-10 -mt-24 mb-24 relative z-10 flex justify-center">
                <div className="bg-white text-black p-6 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)] max-w-[320px] border-[3px] border-black relative transform hover:scale-[1.02] transition-transform">
                  <p className="text-sm font-black text-center leading-tight uppercase tracking-tight">
                    {panel.dialogue}
                  </p>
                  <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-6 h-6 bg-white rotate-45 border-r-[3px] border-b-[3px] border-black"></div>
                </div>
              </div>
            )}
          </div>
        ))}
        
        {/* Interaction Hub (Likes, Shared, Comments) */}
        <div className="mt-20 py-32 text-center px-10 bg-gradient-to-t from-[#0a0a0a] to-transparent border-t border-white/5 space-y-12">
          <div className="space-y-4">
            <div className="w-16 h-16 bg-amber-500/5 border border-amber-500/10 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">🦋</div>
            <h3 className="text-white font-cinzel text-3xl font-black uppercase tracking-tighter">FINALE</h3>
            <p className="text-zinc-500 italic font-playfair text-xl">The manifestation is complete for now.</p>
          </div>

          <div className="flex justify-center gap-6">
            <button 
              onClick={() => onLikeChapter(chapter.id)}
              className={`flex items-center gap-3 px-10 py-5 rounded-[2rem] font-black text-[10px] uppercase tracking-widest transition-all ${isLiked ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/20' : 'bg-zinc-900 border border-white/5 text-zinc-400 hover:text-white'}`}
            >
              <span>{isLiked ? '❤️' : '🤍'}</span>
              {chapter.likes || 0} Likes
            </button>
            <button 
              className="flex items-center gap-3 px-10 py-5 rounded-[2rem] bg-zinc-900 border border-white/5 text-zinc-400 font-black text-[10px] uppercase tracking-widest hover:text-white"
            >
              <span>🔗</span> Share
            </button>
          </div>

          {/* Comment Section */}
          <section className="max-w-xl mx-auto space-y-12 pt-16 text-left">
            <div className="flex justify-between items-baseline border-b border-white/5 pb-6">
              <h4 className="text-white font-cinzel text-lg uppercase tracking-widest">Reader Voices</h4>
              <span className="text-zinc-600 text-[9px] font-black uppercase tracking-[0.3em]">Matrix Feedback Node</span>
            </div>

            <form onSubmit={handleCommentSubmit} className="relative group">
              <textarea 
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Leave your mark in the collective memory..."
                className="w-full bg-zinc-950 border border-white/5 p-8 rounded-[2.5rem] text-zinc-300 font-medium italic text-lg outline-none focus:border-amber-500/30 transition-all resize-none h-40 placeholder:text-zinc-800"
              />
              <button 
                type="submit"
                disabled={!commentText.trim()}
                className="absolute bottom-6 right-8 bg-white text-black px-6 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest shadow-2xl disabled:opacity-30 hover:bg-zinc-200 transition-all"
              >
                Post
              </button>
            </form>

            <div className="space-y-8">
              {chapter.comments && chapter.comments.length > 0 ? (
                chapter.comments.map((comment, i) => (
                  <div key={comment.id} className="flex gap-6 animate-fade-in group">
                    <div className="w-12 h-12 bg-zinc-900 rounded-2xl flex items-center justify-center text-xl shrink-0 border border-white/5 shadow-inner transition-transform group-hover:scale-105">👤</div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <span className="text-[10px] font-black text-white uppercase tracking-widest">{comment.username}</span>
                        <span className="text-[8px] font-bold text-zinc-700 uppercase">Just Now</span>
                      </div>
                      <p className="text-zinc-500 text-sm leading-relaxed font-medium">{comment.text}</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-10 opacity-10">
                   <p className="text-xs font-black uppercase tracking-[0.5em]">Silence in the void</p>
                </div>
              )}
            </div>
          </section>

          <div className="pt-20">
             <Button onClick={onReset} variant="gold" className="mx-auto px-16">
               Archive & Explore
             </Button>
          </div>
        </div>
      </div>

      {/* Floating Navigator */}
      <div className="fixed bottom-8 right-8 z-50 flex flex-col gap-3">
         <button 
           onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
           className="w-14 h-14 bg-zinc-900/40 backdrop-blur-2xl border border-white/10 rounded-[1.5rem] flex items-center justify-center text-white shadow-2xl hover:bg-zinc-800/60 transition-all"
         >
           ↑
         </button>
      </div>
    </div>
  );
};
