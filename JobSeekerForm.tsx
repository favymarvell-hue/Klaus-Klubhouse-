
import React, { useState } from 'react';
import { WorkerRole } from '../../types';

interface JobSeekerFormProps {
  role: WorkerRole;
  onComplete: (data: { email: string; name: string; proofUrl?: string }) => void;
  onBack: () => void;
}

export const JobSeekerForm: React.FC<JobSeekerFormProps> = ({ role, onComplete, onBack }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [proofUrl, setProofUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email) onComplete({ name, email, proofUrl });
  };

  return (
    <div className="p-6 max-w-md mx-auto space-y-8 animate-slide-up h-screen flex flex-col justify-center">
      <div className="text-center">
        <div className="w-20 h-20 bg-gradient-to-br from-purple-600 to-pink-600 rounded-3xl flex items-center justify-center mx-auto mb-6 text-4xl shadow-2xl">🤝</div>
        <h2 className="text-2xl font-cinzel font-bold text-white mb-1">Applying for {role.replace('_', ' ')}</h2>
        <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest">Klaus Talent Acquisition</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1">
          <label className="text-[10px] font-black text-zinc-600 uppercase tracking-widest ml-2">Full Legal Name</label>
          <input 
            required
            value={name}
            onChange={e => setName(e.target.value)}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-4 text-white focus:border-purple-500 outline-none transition-all placeholder:text-zinc-700"
            placeholder="Klaus Von Manhwa"
          />
        </div>
        <div className="space-y-1">
          <label className="text-[10px] font-black text-zinc-600 uppercase tracking-widest ml-2">Email Address</label>
          <input 
            required
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-4 text-white focus:border-purple-500 outline-none transition-all placeholder:text-zinc-700"
            placeholder="career@klubhouse.com"
          />
        </div>

        {role === 'AUTHOR' && (
          <div className="space-y-1">
            <label className="text-[10px] font-black text-amber-500 uppercase tracking-widest ml-2 animate-pulse">Proof of Success (Link)</label>
            <input 
              value={proofUrl}
              onChange={e => setProofUrl(e.target.value)}
              className="w-full bg-zinc-950 border border-amber-500/30 rounded-2xl px-5 py-4 text-white focus:border-amber-500 outline-none transition-all placeholder:text-zinc-800"
              placeholder="Link to Webtoon, Tapas, or Wattpad profile"
            />
            <p className="text-[8px] text-zinc-500 uppercase font-bold tracking-tighter mt-1 px-2">Provide this to skip BASIC rank and jump straight to NORMAL.</p>
          </div>
        )}

        <div className="pt-6 space-y-4">
          <button className="w-full py-5 bg-white text-black font-black text-xs rounded-2xl uppercase tracking-[0.2em] shadow-2xl active:scale-95 transition-all">
            Join the Family
          </button>
          <button type="button" onClick={onBack} className="w-full py-2 text-zinc-600 text-[9px] font-black uppercase tracking-widest hover:text-white transition-colors">
            Exit Application
          </button>
        </div>
      </form>
    </div>
  );
};
