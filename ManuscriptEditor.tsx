
import React, { useState, useEffect } from 'react';
import { Book, Chapter, Collaborator, User } from '../../types';
import { Button } from '../ui/Button';

interface ManuscriptEditorProps {
  book: Book;
  user: User;
  onSaveChapter: (chapter: Chapter) => void;
  onUpdateCollaborators: (bookId: string, collaborators: Collaborator[]) => void;
  onApplyContract: () => void;
  onExit: () => void;
}

export const ManuscriptEditor: React.FC<ManuscriptEditorProps> = ({ 
  book, 
  user, 
  onSaveChapter, 
  onUpdateCollaborators,
  onApplyContract, 
  onExit 
}) => {
  const [activeChapter, setActiveChapter] = useState<Chapter | null>(book.chapters[0] || null);
  const [isWritingNew, setIsWritingNew] = useState(!book.chapters.length);
  const [content, setContent] = useState('');
  const [title, setTitle] = useState('');
  const [showCollabModal, setShowCollabModal] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<'CO-AUTHOR' | 'EDITOR'>('EDITOR');

  const isOwner = book.authorId === user.id;
  const nextChapterNum = book.chapters.length + 1;

  useEffect(() => {
    if (activeChapter && !isWritingNew) {
      setTitle(activeChapter.title);
      setContent(activeChapter.content);
    }
  }, [activeChapter, isWritingNew]);

  const handleSave = () => {
    if (!title || !content) return;
    const newChapter: Chapter = {
      id: Math.random().toString(36).substr(2, 9),
      number: activeChapter?.number || nextChapterNum,
      title,
      content,
      status: 'UNDER_REVIEW'
    };
    onSaveChapter(newChapter);
    setIsWritingNew(false);
    setActiveChapter(newChapter);
    setTitle('');
    setContent('');
  };

  const startNew = () => {
    setIsWritingNew(true);
    setActiveChapter(null);
    setTitle('');
    setContent('');
  };

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail) return;
    const newCollab: Collaborator = {
      userId: 'user-' + Math.random().toString(36).substr(2, 5),
      username: inviteEmail.split('@')[0],
      role: inviteRole,
      status: 'PENDING'
    };
    onUpdateCollaborators(book.id, [...(book.collaborators || []), newCollab]);
    setInviteEmail('');
    alert(`Invitation dispatched to the ${inviteRole.toLowerCase()}'s portal.`);
  };

  return (
    <div className="min-h-screen bg-[#050505] flex flex-col font-inter">
      {/* Cinematic Header */}
      <header className="sticky top-0 z-[100] bg-black/60 backdrop-blur-3xl border-b border-white/5 px-8 py-5 flex justify-between items-center">
        <div className="flex items-center gap-6">
          <button onClick={onExit} className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-500 hover:text-white hover:bg-zinc-800 transition-all">✕</button>
          <div className="space-y-0.5">
            <h2 className="text-white font-cinzel font-black text-sm uppercase tracking-tighter truncate max-w-[200px]">{book.title}</h2>
            <div className="flex items-center gap-2">
              <span className="text-[8px] font-black text-amber-500 uppercase tracking-widest bg-amber-500/10 px-2 py-0.5 rounded">CORE MANUSCRIPT</span>
              <span className="text-[8px] font-black text-zinc-600 uppercase tracking-widest">{book.genre}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-8">
          {/* Collaborator Presence UI */}
          <div className="hidden md:flex items-center gap-2 pr-6 border-r border-white/5">
             <div className="flex -space-x-3">
               <div className="w-8 h-8 rounded-full bg-zinc-800 border-2 border-black flex items-center justify-center text-[10px] shadow-lg">👤</div>
               {book.collaborators?.filter(c => c.status === 'ACTIVE').map(c => (
                 <div key={c.userId} className="w-8 h-8 rounded-full bg-purple-600 border-2 border-black flex items-center justify-center text-[10px] shadow-lg relative group">
                   {c.username[0].toUpperCase()}
                   <div className="absolute top-10 left-1/2 -translate-x-1/2 bg-black text-white text-[8px] font-black uppercase px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-[200]">
                     {c.username} ({c.role})
                   </div>
                 </div>
               ))}
               <button 
                onClick={() => setShowCollabModal(true)}
                className="w-8 h-8 rounded-full bg-zinc-900 border-2 border-white/10 flex items-center justify-center text-[14px] text-zinc-500 hover:text-white hover:border-white transition-all shadow-lg"
               >
                 +
               </button>
             </div>
          </div>

          <div className="flex items-center gap-4">
            {isOwner && book.chapters.length >= 10 && book.contractStatus === 'NONE' && (
              <button 
                onClick={onApplyContract}
                className="bg-gradient-to-r from-amber-600 to-amber-400 text-black px-6 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest shadow-2xl hover:scale-105 active:scale-95 transition-all"
              >
                Exclusivity
              </button>
            )}
            {isWritingNew && (
              <button 
                onClick={handleSave}
                className="bg-white text-black px-6 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest shadow-xl hover:bg-zinc-200 transition-all"
              >
                Publish Chapter
              </button>
            )}
          </div>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Sleek Sidebar */}
        <aside className="w-72 border-r border-white/5 bg-zinc-950/20 hidden lg:flex flex-col">
          <div className="p-8 space-y-8">
            <button 
              onClick={startNew}
              className="w-full py-4 bg-zinc-900/50 border border-white/5 rounded-2xl text-[9px] font-black text-zinc-400 uppercase tracking-[0.2em] hover:text-white hover:bg-zinc-800 transition-all shadow-inner"
            >
              + NEW MANIFEST
            </button>

            <div className="space-y-3">
              <p className="text-[8px] font-black text-zinc-700 uppercase tracking-[0.4em] ml-2">ARCHIVE</p>
              <div className="space-y-1 max-h-[60vh] overflow-y-auto no-scrollbar pr-2">
                {book.chapters.map(ch => (
                  <button 
                    key={ch.id}
                    onClick={() => { setActiveChapter(ch); setIsWritingNew(false); }}
                    className={`w-full group p-4 rounded-2xl text-left transition-all duration-500 relative overflow-hidden ${activeChapter?.id === ch.id ? 'bg-white text-black shadow-2xl' : 'text-zinc-500 hover:text-zinc-300 hover:bg-white/5'}`}
                  >
                    <div className="relative z-10 flex flex-col gap-1">
                      <span className={`text-[8px] font-black uppercase tracking-widest ${activeChapter?.id === ch.id ? 'text-zinc-500' : 'text-zinc-700'}`}>Node 0{ch.number}</span>
                      <h4 className="font-cinzel font-bold text-xs truncate uppercase tracking-tight">{ch.title}</h4>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
          
          <div className="mt-auto p-8 border-t border-white/5 space-y-4">
             <div className="bg-zinc-900/40 p-5 rounded-3xl border border-white/5 text-center space-y-2">
                <p className="text-[8px] font-black text-zinc-600 uppercase tracking-widest">Writing Quality</p>
                <p className="text-xl font-cinzel font-black text-white">ELITE</p>
             </div>
             <button onClick={() => setShowCollabModal(true)} className="w-full py-3 text-[8px] font-black text-zinc-500 uppercase tracking-widest border border-white/5 rounded-xl hover:text-white hover:bg-white/5 transition-all">Manage Partners</button>
          </div>
        </aside>

        {/* Immersive Editor Area */}
        <main className="flex-1 bg-gradient-to-b from-[#080808] to-black p-10 md:p-24 overflow-y-auto no-scrollbar relative">
          <div className="absolute inset-0 pointer-events-none opacity-5 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
          
          {(isWritingNew || activeChapter) ? (
            <div className="max-w-3xl mx-auto space-y-16 animate-fade-in relative z-10">
              <div className="space-y-6">
                <input 
                  readOnly={!isWritingNew}
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  placeholder="CHAPTER TITLE"
                  className="w-full bg-transparent text-5xl md:text-7xl font-cinzel font-black text-white outline-none placeholder:text-zinc-900 tracking-tighter uppercase leading-none"
                />
                
                <div className="flex items-center gap-4">
                  {!isWritingNew && activeChapter?.status === 'UNDER_REVIEW' && (
                    <div className="inline-flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
                      <p className="text-[9px] font-black text-zinc-500 uppercase tracking-widest">Matrix Audit Active</p>
                    </div>
                  )}
                  {book.collaborators?.some(c => c.status === 'ACTIVE') && (
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                      <p className="text-[8px] font-black text-green-500 uppercase tracking-widest">Shared Session Active</p>
                    </div>
                  )}
                </div>
              </div>

              <textarea 
                readOnly={!isWritingNew}
                value={content}
                onChange={e => setContent(e.target.value)}
                placeholder="The narrative flows from the soul..."
                className="w-full h-screen bg-transparent text-zinc-300 font-playfair italic text-2xl md:text-3xl leading-[1.6] outline-none resize-none placeholder:text-zinc-900 no-scrollbar pb-60 selection:bg-purple-500/20"
                spellCheck="false"
              />
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center space-y-6 opacity-10">
              <div className="text-9xl">🖋️</div>
              <h3 className="text-3xl font-cinzel font-black tracking-[0.5em] uppercase text-white">The Forge Awaits</h3>
            </div>
          )}
        </main>
      </div>

      {/* Collaboration Modal */}
      {showCollabModal && (
        <div className="fixed inset-0 z-[500] flex items-center justify-center p-6 animate-fade-in">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-xl" onClick={() => setShowCollabModal(false)}></div>
          <div className="relative w-full max-w-lg bg-zinc-950 border border-white/10 rounded-[3rem] shadow-[0_0_100px_rgba(0,0,0,0.8)] overflow-hidden">
             <header className="p-10 border-b border-white/5">
                <h3 className="text-2xl font-cinzel font-black text-white uppercase tracking-tighter">Collaborator Nexus</h3>
                <p className="text-zinc-500 text-[10px] font-black uppercase tracking-widest mt-2">Manage shared manifestation permissions</p>
             </header>
             
             <div className="p-10 space-y-8">
                {/* Invite Form */}
                {isOwner && (
                  <form onSubmit={handleInvite} className="space-y-4">
                    <p className="text-[9px] font-black text-zinc-600 uppercase tracking-widest ml-2">New Invite</p>
                    <div className="flex gap-2">
                       <input 
                         type="email"
                         required
                         placeholder="Partner's Matrix Email"
                         value={inviteEmail}
                         onChange={e => setInviteEmail(e.target.value)}
                         className="flex-1 bg-zinc-900 border border-white/5 p-4 rounded-xl text-white outline-none focus:border-purple-500 transition-all text-xs"
                       />
                       <select 
                         value={inviteRole}
                         onChange={e => setInviteRole(e.target.value as any)}
                         className="bg-zinc-900 border border-white/5 p-4 rounded-xl text-white outline-none text-[10px] font-black uppercase"
                       >
                         <option value="CO-AUTHOR">Co-Author</option>
                         <option value="EDITOR">Editor</option>
                       </select>
                       <button type="submit" className="bg-white text-black px-6 rounded-xl text-[10px] font-black uppercase">Invite</button>
                    </div>
                  </form>
                )}

                {/* List Current */}
                <div className="space-y-4">
                   <p className="text-[9px] font-black text-zinc-600 uppercase tracking-widest ml-2">Active Partnership</p>
                   <div className="space-y-2 max-h-60 overflow-y-auto no-scrollbar pr-2">
                      <div className="flex justify-between items-center bg-white/5 p-4 rounded-2xl border border-white/5">
                         <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-zinc-900 rounded-full flex items-center justify-center text-xs">👤</div>
                            <div>
                               <p className="text-white font-bold text-xs">Original Author (You)</p>
                               <p className="text-[8px] text-amber-500 font-black uppercase tracking-widest">Founding Creator</p>
                            </div>
                         </div>
                      </div>
                      {book.collaborators?.map(c => (
                        <div key={c.userId} className="flex justify-between items-center bg-zinc-900/50 p-4 rounded-2xl border border-white/5">
                           <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-purple-900/20 rounded-full flex items-center justify-center text-xs text-purple-400">{c.username[0].toUpperCase()}</div>
                              <div>
                                 <p className="text-white font-bold text-xs">{c.username}</p>
                                 <p className={`text-[8px] font-black uppercase tracking-widest ${c.status === 'ACTIVE' ? 'text-green-500' : 'text-zinc-600'}`}>
                                   {c.role} • {c.status}
                                 </p>
                              </div>
                           </div>
                           {isOwner && <button className="text-zinc-700 hover:text-red-500 transition-colors text-xs px-2">✕</button>}
                        </div>
                      ))}
                      {(!book.collaborators || book.collaborators.length === 0) && (
                         <p className="text-center py-8 text-zinc-800 text-[10px] font-bold uppercase tracking-widest italic">Solo Manifestation</p>
                      )}
                   </div>
                </div>
             </div>

             <footer className="p-6 bg-zinc-900/50 border-t border-white/5 flex justify-end">
                <button onClick={() => setShowCollabModal(false)} className="text-zinc-500 text-[10px] font-black uppercase tracking-widest hover:text-white transition-colors">Close Nexus</button>
             </footer>
          </div>
        </div>
      )}
    </div>
  );
};
