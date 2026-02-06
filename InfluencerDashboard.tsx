
import React, { useState } from 'react';
import { User } from '../../types';

interface InfluencerDashboardProps {
  user: User;
  onExit: () => void;
}

export const InfluencerDashboard: React.FC<InfluencerDashboardProps> = ({ user, onExit }) => {
  const [copied, setCopied] = useState(false);
  const referralCode = user.referralCode || `KLAUS-${user.id.slice(-4).toUpperCase()}`;
  const referralCount = user.referralCount || 0;
  
  const milestones = [
    { target: 300, reward: 50 },
    { target: 1000, reward: 200 },
    { target: 5000, reward: 1200 },
  ];

  const handleCopy = () => {
    navigator.clipboard.writeText(referralCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen p-6 pb-40 space-y-10 animate-slide-up max-w-4xl mx-auto">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-cinzel font-bold text-white tracking-tighter uppercase">Ambassador HQ</h1>
          <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest">Growth & Referral Events</p>
        </div>
        <button 
          onClick={onExit}
          className="bg-zinc-900 text-zinc-500 px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest border border-zinc-800"
        >
          Exit
        </button>
      </header>

      <div className="bg-gradient-to-br from-purple-900 to-indigo-900 p-10 rounded-[3rem] border border-white/10 shadow-2xl relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 text-[15rem] opacity-5">📣</div>
        <div className="relative z-10 space-y-8">
          <div className="space-y-2">
            <h2 className="text-white font-cinzel text-xl uppercase tracking-widest">Your Referral Core</h2>
            <div 
              onClick={handleCopy}
              className="bg-black/40 backdrop-blur-xl border border-white/20 p-6 rounded-3xl flex justify-between items-center cursor-pointer hover:bg-black/60 transition-all"
            >
              <span className="text-2xl font-black text-white tracking-[0.3em]">{referralCode}</span>
              <span className="text-[10px] font-black text-amber-500 uppercase">{copied ? 'Copied!' : 'Copy Code'}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/5 p-6 rounded-3xl border border-white/5">
              <p className="text-[9px] font-black text-zinc-400 uppercase tracking-widest mb-1">Total Referrals</p>
              <p className="text-4xl font-black text-white">{referralCount.toLocaleString()}</p>
            </div>
            <div className="bg-white/5 p-6 rounded-3xl border border-white/5">
              <p className="text-[9px] font-black text-zinc-400 uppercase tracking-widest mb-1">Estimated Earnings</p>
              <p className="text-4xl font-black text-green-400">${user.earnings || 0}</p>
            </div>
          </div>
        </div>
      </div>

      <section className="space-y-6">
        <h3 className="text-white text-xs font-black uppercase tracking-widest px-2">Growth Milestones</h3>
        <div className="space-y-4">
          {milestones.map((m, idx) => {
            const progress = Math.min((referralCount / m.target) * 100, 100);
            return (
              <div key={idx} className="bg-zinc-900 border border-zinc-800 p-8 rounded-[2.5rem] space-y-4">
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-white font-bold">Reach {m.target.toLocaleString()} Readers</p>
                    <p className="text-[10px] text-amber-500 font-black uppercase tracking-widest">Reward: ${m.reward}</p>
                  </div>
                  <span className="text-[10px] text-zinc-600 font-bold uppercase">{referralCount}/{m.target}</span>
                </div>
                <div className="w-full h-1.5 bg-black rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-amber-500 transition-all duration-1000" 
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-zinc-900 border border-zinc-800 p-10 rounded-[3rem] text-center space-y-4">
        <h3 className="text-white font-cinzel font-bold text-lg uppercase">Influencer Support</h3>
        <p className="text-zinc-500 text-xs leading-relaxed max-w-sm mx-auto">
          We pay our ambassadors every time they hit a milestone. Payment is sent via your selected method every Friday.
        </p>
        <div className="pt-4">
          <span className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest">We believe in your reach.</span>
        </div>
      </section>
    </div>
  );
};
