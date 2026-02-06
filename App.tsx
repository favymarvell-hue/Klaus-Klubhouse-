
import React, { useState, useEffect } from 'react';
import { AppView, Book, Chapter, Asset, User, WorkerRole, AssignedScript, StoryAnalysis, Comment, Collaborator } from './types';
import { Discover } from './components/Marketplace/Discover';
import { KlubList } from './components/Klubs/KlubList';
import { FranchiseHub } from './components/Franchise/FranchiseHub';
import { Welcome } from './components/Onboarding/Welcome';
import { AuthGate } from './components/Onboarding/AuthGate';
import { AuthVerify } from './components/Onboarding/AuthVerify';
import { ReferralStep } from './components/Onboarding/ReferralStep';
import { ReaderPreferences } from './components/Onboarding/ReaderPreferences';
import { BenefitsCatalog } from './components/Onboarding/BenefitsCatalog';
import { Manual } from './components/Onboarding/Manual';
import { JobSeekerForm } from './components/JobBoard/JobSeekerForm';
import { CreatorCenter } from './components/CreatorTools/CreatorCenter';
import { EditorPanel } from './components/Editor/EditorPanel';
import { BookCreationFlow } from './components/CreatorTools/BookCreationFlow';
import { ManuscriptEditor } from './components/CreatorTools/ManuscriptEditor';
import { ContractApplication } from './components/CreatorTools/ContractApplication';
import { Canvas } from './components/CreatorTools/Canvas';
import { AnimationUploader } from './components/CreatorTools/AnimationUploader';
import { OwnerPanel } from './components/Owner/OwnerPanel';
import { InfluencerDashboard } from './components/Influencer/InfluencerDashboard';
import { ManhwaViewer } from './components/ManhwaViewer';
import { analyzeStory, generateManhwaImage } from './services/geminiService';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>(AppView.WELCOME);
  const [authMode, setAuthMode] = useState<'READER' | 'TEAM'>('READER');
  const [authPayload, setAuthPayload] = useState<{ provider: 'GOOGLE' | 'PHONE' | 'EMAIL', data: any } | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [books, setBooks] = useState<Book[]>([]);
  const [assets, setAssets] = useState<Asset[]>([]);
  const [activeBook, setActiveBook] = useState<Book | null>(null);
  const [activeChapter, setActiveChapter] = useState<Chapter | null>(null);
  const [selectedWorkerRole, setSelectedWorkerRole] = useState<WorkerRole | null>(null);
  const [activeStoryAnalysis, setActiveStoryAnalysis] = useState<StoryAnalysis | null>(null);
  const [prefillData, setPrefillData] = useState<Partial<Book> | undefined>(undefined);

  // Load all users to simulate referral tracking
  const [allUsers, setAllUsers] = useState<User[]>([]);

  useEffect(() => {
    const savedBooks = localStorage.getItem('klaus_persistent_books');
    if (savedBooks) setBooks(JSON.parse(savedBooks));
    const savedAssets = localStorage.getItem('klaus_persistent_assets');
    if (savedAssets) setAssets(JSON.parse(savedAssets));
    const savedUser = localStorage.getItem('klaus_persistent_user');
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      setUser(parsedUser);
      if (parsedUser.role !== 'GUEST') {
        if (parsedUser.role === 'READER' && !parsedUser.referredBy) setView(AppView.REFERRAL_STEP);
        else if (parsedUser.role === 'READER' && !parsedUser.preferredContent) setView(AppView.READER_PREFERENCES);
        else setView(parsedUser.role === 'READER' ? AppView.DISCOVER : 
                  parsedUser.workerRole === 'EDITOR' ? AppView.EDITOR_PANEL : 
                  parsedUser.workerRole === 'INFLUENCER' ? AppView.INFLUENCER_DASHBOARD : AppView.CREATOR_CENTER);
      }
    }
    const savedAllUsers = localStorage.getItem('klaus_all_users');
    if (savedAllUsers) setAllUsers(JSON.parse(savedAllUsers));
  }, []);

  const persistUser = (updatedUser: User | null) => {
    setUser(updatedUser);
    if (updatedUser) {
      localStorage.setItem('klaus_persistent_user', JSON.stringify(updatedUser));
      const updatedAll = allUsers.some(u => u.id === updatedUser.id) 
        ? allUsers.map(u => u.id === updatedUser.id ? updatedUser : u)
        : [...allUsers, updatedUser];
      setAllUsers(updatedAll);
      localStorage.setItem('klaus_all_users', JSON.stringify(updatedAll));
    } else {
      localStorage.removeItem('klaus_persistent_user');
    }
  };

  const persistBooks = (updatedBooks: Book[]) => {
    setBooks(updatedBooks);
    localStorage.setItem('klaus_persistent_books', JSON.stringify(updatedBooks));
  };

  const handleOwnerUpload = (newBook: Book) => {
    const updated = [newBook, ...books];
    persistBooks(updated);
  };

  const handleSignOut = () => {
    persistUser(null);
    setView(AppView.WELCOME);
  };

  const handleAuthStep = (provider: 'GOOGLE' | 'PHONE' | 'EMAIL', data: any) => {
    setAuthPayload({ provider, data });
    if (provider === 'GOOGLE') {
      handleFinalAuth(provider, data);
    } else {
      setView(AppView.AUTH_VERIFY);
    }
  };

  const handleFinalAuth = (provider: 'GOOGLE' | 'PHONE' | 'EMAIL', data: any, extraPassword?: string) => {
    const identifier = provider === 'PHONE' ? data.phone : (data.email || 'User');
    
    if (authMode === 'READER') {
      const newUser: User = { 
        id: 'reader-' + Date.now(), 
        username: identifier, 
        role: 'READER', 
        credits: 5,
        authProvider: provider,
        wishlist: [],
        likedChapters: []
      };
      persistUser(newUser);
      setView(AppView.REFERRAL_STEP);
    } else {
      setView(AppView.BENEFITS_CATALOG);
    }
  };

  const handleReferralComplete = (source: string, code?: string) => {
    if (!user) return;
    let updatedUser = { ...user, referredBy: source };
    if (code) {
      const influencer = allUsers.find(u => u.referralCode === code || `KLAUS-${u.id.slice(-4).toUpperCase()}` === code);
      if (influencer) {
        const updatedInfluencer = { 
          ...influencer, 
          referralCount: (influencer.referralCount || 0) + 1 
        };
        const updatedAll = allUsers.map(u => u.id === influencer.id ? updatedInfluencer : u);
        setAllUsers(updatedAll);
        localStorage.setItem('klaus_all_users', JSON.stringify(updatedAll));
        updatedUser.referredBy = code;
      }
    }
    persistUser(updatedUser);
    setView(AppView.READER_PREFERENCES);
  };

  const handleReaderPreferences = (content: 'BOOKS' | 'MANHWAS' | 'BOTH', genres: string[]) => {
    if (user) {
      const updatedUser = { ...user, preferredContent: content, favoriteGenres: genres };
      persistUser(updatedUser);
      setView(AppView.DISCOVER);
    }
  };

  const handleCreatorOnboard = (d: any) => {
    const role = selectedWorkerRole!;
    const startingRank = (role === 'AUTHOR' && d.proofUrl) ? 'NORMAL' : 'BASIC';
    const newUser: User = { 
      id: 'creator-' + Date.now(), 
      username: d.name, 
      role: role === 'INFLUENCER' ? 'INFLUENCER' : 'CREATOR', 
      credits: 0, 
      workerRole: role,
      rank: startingRank,
      views: startingRank === 'NORMAL' ? 50000000 : 0,
      editorSector: role === 'EDITOR' ? 'AUTHORS' : undefined,
      isChiefEditor: role === 'EDITOR',
      points: 0,
      referralCode: role === 'INFLUENCER' ? `KLAUS-${Date.now().toString().slice(-4).toUpperCase()}` : undefined,
      referralCount: 0
    };
    persistUser(newUser);
    setView(role === 'EDITOR' ? AppView.EDITOR_PANEL : 
          role === 'INFLUENCER' ? AppView.INFLUENCER_DASHBOARD : AppView.CREATOR_CENTER);
  };

  const handleAction = (prefill?: Partial<Book>) => {
    if (!user) return;
    setPrefillData(prefill);
    if (user.workerRole === 'AUTHOR') setView(AppView.START_WRITING);
    else if (user.workerRole === 'ARTIST') setView(AppView.ARTIST_CANVAS);
    else if (user.workerRole === 'ANIMATOR') setView(AppView.ANIMATOR_UPLOAD);
  };

  const handleToggleWishlist = (storyId: string) => {
    if (!user) return;
    const currentWishlist = user.wishlist || [];
    const updatedWishlist = currentWishlist.includes(storyId) 
      ? currentWishlist.filter(id => id !== storyId)
      : [...currentWishlist, storyId];
    persistUser({ ...user, wishlist: updatedWishlist });
  };

  const handleSelectStory = async (story: Book) => {
    if (story.chapters && story.chapters.length > 0) {
      const firstChapter = story.chapters[0];
      setActiveBook(story);
      setActiveChapter(firstChapter);
      
      const updatedBooks = books.map(b => b.id === story.id ? { ...b, views: (b.views || 0) + 1 } : b);
      persistBooks(updatedBooks);

      try {
        const analysis = await analyzeStory(firstChapter.content);
        setActiveStoryAnalysis(analysis);
        setView(AppView.VIEWER);
      } catch (err) {
        alert("Matrix error during manifestation. Retrying...");
      }
    } else {
      alert("This manifest has no chapters ready for synchronization.");
    }
  };

  const handleLikeChapter = (chapterId: string) => {
    if (!user || !activeBook || !activeChapter) return;
    const liked = user.likedChapters?.includes(chapterId);
    const updatedLiked = liked 
      ? user.likedChapters?.filter(id => id !== chapterId)
      : [...(user.likedChapters || []), chapterId];
    
    persistUser({ ...user, likedChapters: updatedLiked });

    const updatedChapter = { ...activeChapter, likes: (activeChapter.likes || 0) + (liked ? -1 : 1) };
    const updatedBook = { 
      ...activeBook, 
      chapters: activeBook.chapters.map(ch => ch.id === chapterId ? updatedChapter : ch),
      likes: (activeBook.likes || 0) + (liked ? -1 : 1)
    };
    
    setActiveChapter(updatedChapter);
    setActiveBook(updatedBook);
    persistBooks(books.map(b => b.id === updatedBook.id ? updatedBook : b));
  };

  const handlePostComment = (chapterId: string, text: string) => {
    if (!user || !activeBook || !activeChapter) return;
    const newComment: Comment = {
      id: Date.now().toString(),
      userId: user.id,
      username: user.username,
      text,
      timestamp: Date.now()
    };
    const updatedChapter = { ...activeChapter, comments: [...(activeChapter.comments || []), newComment] };
    const updatedBook = {
      ...activeBook,
      chapters: activeBook.chapters.map(ch => ch.id === chapterId ? updatedChapter : ch)
    };
    setActiveChapter(updatedChapter);
    setActiveBook(updatedBook);
    persistBooks(books.map(b => b.id === updatedBook.id ? updatedBook : b));
  };

  const handleUpdateCollaborators = (bookId: string, collaborators: Collaborator[]) => {
    const updatedBooks = books.map(b => b.id === bookId ? { ...b, collaborators } : b);
    persistBooks(updatedBooks);
    if (activeBook?.id === bookId) setActiveBook({ ...activeBook, collaborators });
  };

  const handleGenerateViewerImage = async (panelId: string) => {
    if (!activeStoryAnalysis) return;
    const panel = activeStoryAnalysis.panels.find(p => p.id === panelId);
    if (!panel) return;

    setActiveStoryAnalysis({
      ...activeStoryAnalysis,
      panels: activeStoryAnalysis.panels.map(p => p.id === panelId ? { ...p, isGenerating: true } : p)
    });

    try {
      const url = await generateManhwaImage(panel, activeStoryAnalysis.characters);
      setActiveStoryAnalysis({
        ...activeStoryAnalysis,
        panels: activeStoryAnalysis.panels.map(p => p.id === panelId ? { ...p, imageUrl: url, isGenerating: false } : p)
      });
    } catch (err) {
      alert("Image manifestation failed. The Matrix is unstable.");
      setActiveStoryAnalysis({
        ...activeStoryAnalysis,
        panels: activeStoryAnalysis.panels.map(p => p.id === panelId ? { ...p, isGenerating: false } : p)
      });
    }
  };

  const canSeeKlubs = user?.role === 'READER' || user?.workerRole === 'AUTHOR' || user?.workerRole === 'ARTIST';

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-amber-500/30 font-inter">
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_0%,rgba(124,58,237,0.05)_0%,rgba(0,0,0,0)_70%)] opacity-40"></div>
      </div>

      <main className="relative z-10">
        {view === AppView.WELCOME && (
          <Welcome 
            onChoice={(c) => { setAuthMode(c); setView(AppView.AUTH_GATE); }} 
            onTriggerOwner={() => setView(AppView.OWNER_PANEL)}
          />
        )}
        
        {view === AppView.OWNER_PANEL && (
          <OwnerPanel 
            books={books}
            onUpload={handleOwnerUpload} 
            onExit={() => {
              if (!user) setView(AppView.WELCOME);
              else setView(user.role === 'READER' ? AppView.DISCOVER : 
                        user.workerRole === 'EDITOR' ? AppView.EDITOR_PANEL : 
                        user.workerRole === 'INFLUENCER' ? AppView.INFLUENCER_DASHBOARD : AppView.CREATOR_CENTER);
            }} 
          />
        )}

        {view === AppView.AUTH_GATE && <AuthGate mode={authMode} onAuthStep={handleAuthStep} onBack={() => setView(AppView.WELCOME)} />}
        
        {view === AppView.AUTH_VERIFY && authPayload && (
          <AuthVerify 
            provider={authPayload.provider as any} 
            data={authPayload.data} 
            onSuccess={(pwd) => handleFinalAuth(authPayload.provider, authPayload.data, pwd)}
            onCancel={() => setView(AppView.AUTH_GATE)}
          />
        )}

        {view === AppView.REFERRAL_STEP && <ReferralStep onComplete={handleReferralComplete} />}
        {view === AppView.READER_PREFERENCES && <ReaderPreferences onComplete={handleReaderPreferences} />}
        {view === AppView.BENEFITS_CATALOG && <BenefitsCatalog onSelect={(r) => { setSelectedWorkerRole(r); setView(AppView.MANUAL); }} onBack={() => setView(AppView.WELCOME)} />}
        {view === AppView.MANUAL && <Manual onAccept={() => setView(AppView.WORKER_ONBOARDING)} />}
        {view === AppView.WORKER_ONBOARDING && <JobSeekerForm role={selectedWorkerRole!} onBack={() => setView(AppView.BENEFITS_CATALOG)} onComplete={handleCreatorOnboard} />}
        
        {view === AppView.INFLUENCER_DASHBOARD && user && (
          <InfluencerDashboard user={user} onExit={() => setView(AppView.DISCOVER)} />
        )}

        {view === AppView.CREATOR_CENTER && user && (
          <CreatorCenter 
            user={user} books={books} assets={assets} 
            onStartNew={handleAction} 
            onEditItem={(b) => { if (user.workerRole === 'AUTHOR') { setActiveBook(b); setView(AppView.MANUSCRIPT_EDITOR); } }}
            onPickScript={(s) => { alert(`Project Assigned: ${s.title}. Loading workspace...`); setView(AppView.ARTIST_CANVAS); }}
          />
        )}

        {view === AppView.EDITOR_PANEL && user && (
          <EditorPanel user={user} onApprove={(id) => alert('Pass! Credits issued.')} onReject={(id, r) => alert(`Fail: ${r}`)} />
        )}

        {view === AppView.START_WRITING && user && (
          <BookCreationFlow 
            authorId={user.id} 
            prefill={prefillData}
            onCancel={() => setView(AppView.CREATOR_CENTER)} 
            onComplete={(b) => { 
              const bookWithTimestamp = { ...b, timestamp: Date.now() };
              const updated = [bookWithTimestamp, ...books];
              persistBooks(updated);
              setActiveBook(bookWithTimestamp); 
              setView(AppView.MANUSCRIPT_EDITOR); 
            }} 
          />
        )}
        
        {view === AppView.MANUSCRIPT_EDITOR && activeBook && user && (
          <ManuscriptEditor 
            book={activeBook} 
            user={user}
            onExit={() => setView(AppView.CREATOR_CENTER)} 
            onSaveChapter={(ch) => { 
              const updated = { ...activeBook, chapters: [...activeBook.chapters, ch] }; 
              setActiveBook(updated); 
              const updatedBooks = books.map(b => b.id === activeBook.id ? updated : b);
              persistBooks(updatedBooks);
            }} 
            onUpdateCollaborators={handleUpdateCollaborators}
            onApplyContract={() => setView(AppView.CONTRACT_APPLICATION)} 
          />
        )}

        {view === AppView.VIEWER && activeStoryAnalysis && activeChapter && user && (
          <ManhwaViewer 
            story={activeStoryAnalysis} 
            chapter={activeChapter}
            user={user}
            onReset={() => setView(AppView.DISCOVER)}
            onGenerateImage={handleGenerateViewerImage}
            onLikeChapter={handleLikeChapter}
            onPostComment={handlePostComment}
          />
        )}
        
        {view === AppView.DISCOVER && user && (
          <Discover 
            stories={books} 
            user={user} 
            onSelectStory={handleSelectStory} 
            onToggleWishlist={handleToggleWishlist}
          />
        )}
        
        {view === AppView.KLUBS && <KlubList />}
        {view === AppView.FRANCHISE && <FranchiseHub />}
      </main>

      {![AppView.WELCOME, AppView.AUTH_GATE, AppView.AUTH_VERIFY, AppView.REFERRAL_STEP, AppView.READER_PREFERENCES, AppView.BENEFITS_CATALOG, AppView.MANUAL, AppView.WORKER_ONBOARDING, AppView.MANUSCRIPT_EDITOR, AppView.START_WRITING, AppView.CONTRACT_APPLICATION, AppView.ARTIST_CANVAS, AppView.ANIMATOR_UPLOAD, AppView.OWNER_PANEL, AppView.VIEWER].includes(view) && user && (
        <nav className="fixed bottom-0 left-0 w-full bg-black/80 backdrop-blur-3xl border-t border-white/5 py-4 px-8 flex justify-between items-center z-[100] shadow-2xl">
          {user.role === 'READER' ? (
            <>
              <NavBtn icon="🏠" label="Manifests" active={view === AppView.DISCOVER} onClick={() => setView(AppView.DISCOVER)} />
              <NavBtn icon="🎭" label="BookKlubs" active={view === AppView.KLUBS} onClick={() => setView(AppView.KLUBS)} />
              <NavBtn icon="👟" label="Franchise" active={view === AppView.FRANCHISE} onClick={() => setView(AppView.FRANCHISE)} />
              {user.workerRole === 'INFLUENCER' && <NavBtn icon="📣" label="Referrals" active={view === AppView.INFLUENCER_DASHBOARD} onClick={() => setView(AppView.INFLUENCER_DASHBOARD)} />}
              <NavBtn icon="🚪" label="Exit" active={false} onClick={handleSignOut} />
            </>
          ) : (
            <>
              <NavBtn icon="🖋️" label="Forge" active={view === AppView.CREATOR_CENTER || view === AppView.EDITOR_PANEL || view === AppView.INFLUENCER_DASHBOARD} onClick={() => setView(user.workerRole === 'EDITOR' ? AppView.EDITOR_PANEL : user.workerRole === 'INFLUENCER' ? AppView.INFLUENCER_DASHBOARD : AppView.CREATOR_CENTER)} />
              <NavBtn icon="🏠" label="Discovery" active={view === AppView.DISCOVER} onClick={() => setView(AppView.DISCOVER)} />
              {canSeeKlubs && <NavBtn icon="🎭" label="Hive" active={view === AppView.KLUBS} onClick={() => setView(AppView.KLUBS)} />}
              <NavBtn icon="🚪" label="Exit" active={false} onClick={handleSignOut} />
            </>
          )}
        </nav>
      )}
    </div>
  );
};

const NavBtn = ({ icon, label, active, onClick }: { icon: string, label: string, active: boolean, onClick: () => void }) => (
  <button onClick={onClick} className="flex flex-col items-center gap-1.5 min-w-[70px] transition-all group">
    <span className={`text-xl transition-transform duration-500 ${active ? 'scale-125' : 'grayscale opacity-30 group-hover:opacity-60 group-hover:scale-110'}`}>{icon}</span>
    <span className={`text-[8px] font-black uppercase tracking-[0.2em] ${active ? 'text-amber-500' : 'text-zinc-700'}`}>{label}</span>
  </button>
);

export default App;
