
import React, { useState } from 'react';

interface ReferralStepProps {
  onComplete: (source: string, code?: string) => void;
}

export const ReferralStep: React.FC<ReferralStepProps> = ({ onComplete }) => {
  const [source, setSource] = useState<string | null>(null);
  const [code, setCode] = useState('');

  const sources = ['TikTok', 'Instagram', 'Twitter (X)', 'Facebook', 'Friend', 'Other / Influencer'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (source) {
      onComplete(source, code.trim());
    }
  };

  return (
    <div className="min-h-screen flex flex-col p-6 space-y-12 animate-slide-up max-w-2xl mx-auto pt-20">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-cinzel font-bold text-white tracking-tighter uppercase">How did you find us?</h1>
        <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-[0.3em]">Help us grow the matrix</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {sources.map(s => (
          <button
            key={s}
            onClick={() => setSource(s)}
            className={`px-6 py-4 rounded-2xl border transition-all text-[10px] font-black uppercase tracking-widest ${source === s ? 'bg-amber-500 text-black border-amber-500' : 'bg-zinc-900 border-zinc-800 text-zinc-500'}`}
          >
            {s}
          </button>
        ))}
      </div>

      {source === 'Other / Influencer' && (
        <div className="space-y-4 animate-slide-up">
           <p className="text-zinc-500 text-[10px] font-black uppercase tracking-widest text-center">Enter Referral / Promo Code</p>
           <input 
             value={code}
             onChange={e => setCode(e.target.value.toUpperCase())}
             placeholder="KLAUS2025"
             className="w-full bg-zinc-900 border border-zinc-800 p-5 rounded-2xl text-center text-white font-black tracking-[0.5em] outline-none focus:border-amber-500"
           />
        </div>
      )}

      <div className="pt-10">
        <button 
          disabled={!source}
          onClick={handleSubmit}
          className="w-full py-5 bg-white text-black font-black uppercase text-xs rounded-2xl tracking-[0.2em] shadow-xl disabled:opacity-30 active:scale-95 transition-all"
        >
          Continue Access →
        </button>
      </div>
    </div>
  );
};
