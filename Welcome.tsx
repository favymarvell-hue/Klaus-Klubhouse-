
import React from 'react';

interface WelcomeProps {
  onChoice: (role: 'READER' | 'TEAM') => void;
  onTriggerOwner: () => void;
}

export const Welcome: React.FC<WelcomeProps> = ({ onChoice, onTriggerOwner }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-[#050505] overflow-hidden relative">
      {/* Cinematic Lighting */}
      <div className="absolute top-0 left-1/4 w-[50%] h-[50%] bg-purple-900/10 blur-[150px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-[50%] h-[50%] bg-amber-900/5 blur-[150px] rounded-full pointer-events-none"></div>
      
      {/* Signature Owner Trigger */}
      <div className="relative mb-12 cursor-pointer group active:scale-95 transition-all duration-700" onClick={onTriggerOwner}>
        <div className="absolute -top-16 left-1/2 -translate-x-1/2 text-6xl group-hover:scale-125 group-hover:-translate-y-2 transition-all duration-500 z-20 pointer-events-none drop-shadow-2xl">
          🎩
        </div>
        <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-4xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10 pointer-events-none">
          👤
        </div>
        <div className="text-[14rem] font-cinzel font-black leading-none select-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-zinc-600 to-transparent opacity-20 group-hover:opacity-40 transition-opacity duration-1000">
          K
        </div>
      </div>

      <div className="text-center space-y-8 relative z-10 max-w-2xl mx-auto">
        <div className="space-y-4">
          <span className="text-[10px] font-black tracking-[0.8em] text-amber-500 uppercase block animate-fade-in" style={{ animationDelay: '0.2s' }}>
            The Global Collective
          </span>
          <h1 className="text-6xl md:text-8xl font-cinzel font-black text-white tracking-tighter uppercase leading-[0.85] animate-fade-in" style={{ animationDelay: '0.4s' }}>
            KLAUS<br/>
            <span className="text-zinc-500">KLUBHOUSE</span>
          </h1>
        </div>
        
        <p className="text-zinc-500 font-playfair italic text-lg md:text-xl animate-fade-in" style={{ animationDelay: '0.6s' }}>
          "Where prose meets production. Enter the matrix of digital excellence."
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-5xl mt-20 relative z-10">
        <RoleCard 
          icon="📚"
          title="The Reader"
          desc="Consume the finest digital manifestations. Support authors through direct interaction and community perks."
          action="Enter Library"
          color="hover:border-purple-500/50"
          onClick={() => onChoice('READER')}
        />
        
        <RoleCard 
          icon="⚡"
          title="The Creator"
          desc="Professional tracks for Authors, Artists, and Producers. High-stakes contracts with weekly revenue benefits."
          action="View Tracks"
          color="hover:border-amber-500/50"
          onClick={() => onChoice('TEAM')}
        />
      </div>

      {/* Footer Branding */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-4 opacity-20">
        <div className="h-px w-12 bg-white"></div>
        <span className="text-[8px] font-black tracking-[0.4em] text-white uppercase">v2.0 Infrastructure</span>
        <div className="h-px w-12 bg-white"></div>
      </div>
    </div>
  );
};

const RoleCard = ({ icon, title, desc, action, color, onClick }: any) => (
  <button 
    onClick={onClick}
    className={`group relative bg-zinc-950/40 backdrop-blur-2xl border border-white/5 p-10 rounded-[3rem] text-left transition-all duration-700 ${color} hover:bg-zinc-900/60 premium-hover`}
  >
    <div className="text-5xl mb-8 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500">{icon}</div>
    <h2 className="text-3xl font-cinzel text-white mb-4 uppercase tracking-tighter">{title}</h2>
    <p className="text-zinc-500 text-sm leading-relaxed mb-8 font-medium italic">"{desc}"</p>
    <div className="flex items-center gap-3 text-white text-[10px] font-black uppercase tracking-widest group-hover:gap-5 transition-all">
      {action} <span className="text-amber-500">→</span>
    </div>
  </button>
);
