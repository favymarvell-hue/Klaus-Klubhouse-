
import React, { useState } from 'react';
import { WorkerRole, CreatorRank } from '../../types';

interface BenefitsCatalogProps {
  onSelect: (role: WorkerRole) => void;
  onBack: () => void;
}

export const BenefitsCatalog: React.FC<BenefitsCatalogProps> = ({ onSelect, onBack }) => {
  const [activeTab, setActiveTab] = useState<WorkerRole>('AUTHOR');

  const roleDetails: Record<WorkerRole, any> = {
    AUTHOR: {
      title: 'Writing Author',
      icon: '✒️',
      desc: 'Build legendary worlds. Full editorial support once exclusive.',
      tiers: [
        { rank: 'BASIC', pay: '$20/wk', target: '1 Ep weekly' },
        { rank: 'NORMAL', pay: '$300/wk', target: '50M Views' },
        { rank: 'TOP', pay: '$500/wk', target: 'High Quality' }
      ],
      legend: '500M Readers: Fully Funded Overseas Event + Private HQ Team.',
      special: 'Skip to NORMAL with proof of success from other platforms.'
    },
    ARTIST: {
      title: 'Manhwa Artist',
      icon: '🎨',
      desc: 'Turn scripts into visions. Direct reader gifting enabled.',
      tiers: [
        { rank: 'BASIC', pay: '$20/wk', target: '1 Ep weekly' },
        { rank: 'NORMAL', pay: '$350/wk', target: '10M Views' },
        { rank: 'TOP', pay: '$550/wk', target: 'Series Lead' }
      ],
      legend: '10 Bestsellers: Overseas Art School Sponsorship. (Condition: Train a replacement).',
      special: 'High reader-gift revenue share for all Artist tiers.'
    },
    ANIMATOR: {
      title: 'Animator',
      icon: '🎬',
      desc: 'Cinematic trailers. Performance-based scaling.',
      tiers: [
        { rank: 'BASIC', pay: '$50/wk', target: 'Entry Trailing' },
        { rank: 'NORMAL', pay: '$500/wk', target: 'Viral Content' },
        { rank: 'TOP', pay: '$1,000/wk', target: 'Series Trailer' }
      ],
      legend: 'Elite quality triggers full Anime Series Production contracts + Royalties.',
      special: 'Pay is strictly quality-dependent. Better trailers = Higher Payouts.'
    },
    MERCH_PRODUCER: {
      title: 'Franchise Team',
      icon: '👟',
      desc: 'Product design and physical scaling.',
      tiers: [
        { rank: 'BASIC', pay: '$100/wk', target: 'Sticker/Case Drops' },
        { rank: 'NORMAL', pay: '$600/wk', target: 'Apparel Production' },
        { rank: 'TOP', pay: '$1,200/wk', target: 'Global Sneaker Lead' }
      ],
      legend: 'Elite Perk: 10% Gross Sales Commission + Global Storefront Manager status.',
      special: 'Direct access to Klaus production facilities and logistics.'
    },
    EDITOR: {
      title: 'Editor Suite',
      icon: '✂️',
      desc: 'Polish and refine the next legends. Quality control lead.',
      tiers: [
        { rank: 'BASIC', pay: '$40/wk', target: '2 Series Review' },
        { rank: 'NORMAL', pay: '$400/wk', target: 'HQ Assigned' },
        { rank: 'TOP', pay: '$800/wk', target: 'Editorial Board' }
      ],
      legend: 'Chief Editor: Manage the entire Klaus library + share of total platform revenue.',
      special: 'Editors have final say on project exclusivity status.'
    },
    INFLUENCER: {
      title: 'Viral Ambassador',
      icon: '📣',
      desc: 'Drive growth and earn rewards. Unlimited scaling.',
      tiers: [
        { rank: 'BASIC', pay: '$50+', target: '300 Referrals' },
        { rank: 'NORMAL', pay: '$200+', target: '1000 Referrals' },
        { rank: 'TOP', pay: '$1,200+', target: '5000 Referrals' }
      ],
      legend: 'Diamond Ambassador: $5,000 bonus + Equity stake in the platform for 50k refs.',
      special: 'Unlimited earning potential. Get paid for every milestone reached.'
    }
  };

  const current = roleDetails[activeTab];

  return (
    <div className="p-6 pb-32 max-w-2xl mx-auto space-y-8 animate-slide-up">
      <button onClick={onBack} className="text-zinc-600 text-[10px] font-black uppercase tracking-widest bg-zinc-900 px-4 py-2 rounded-full border border-zinc-800">← Exit</button>

      <div className="text-center">
        <h1 className="text-3xl font-cinzel font-bold text-white tracking-tighter uppercase">Production HQ</h1>
        <p className="text-zinc-500 text-[10px] font-bold tracking-[0.3em] uppercase">Join as a Professional Creator</p>
      </div>

      <div className="flex bg-zinc-900 p-1 rounded-2xl overflow-x-auto no-scrollbar border border-zinc-800">
        {(['AUTHOR', 'ARTIST', 'ANIMATOR', 'MERCH_PRODUCER', 'EDITOR', 'INFLUENCER'] as WorkerRole[]).map(role => (
          <button
            key={role}
            onClick={() => setActiveTab(role)}
            className={`flex-shrink-0 px-6 py-3 rounded-xl text-[10px] font-black uppercase transition-all ${activeTab === role ? 'bg-white text-black shadow-lg' : 'text-zinc-500 hover:text-white'}`}
          >
            {roleDetails[role].icon} {role.replace('_', ' ')}
          </button>
        ))}
      </div>

      <div className="bg-gradient-to-br from-amber-600 to-amber-400 p-8 rounded-[2.5rem] text-black relative overflow-hidden">
        <h3 className="text-2xl font-black uppercase tracking-tighter mb-1 italic">Career Zenith</h3>
        <p className="text-xs font-bold leading-tight mb-4 max-w-[240px]">{current.legend}</p>
        <div className="bg-black/10 backdrop-blur-md p-3 rounded-xl">
           <p className="text-[10px] font-black italic">"Klaus Klubhouse is your family. We fund your future."</p>
        </div>
      </div>

      <div className="space-y-3">
        {current.tiers.map((tier: any) => (
          <div key={tier.rank} className="bg-zinc-900 border border-zinc-800 p-5 rounded-3xl flex justify-between items-center group hover:border-white transition-all">
            <div>
              <p className="text-[9px] font-black text-zinc-600 uppercase tracking-widest">{tier.rank}</p>
              <p className="text-2xl font-black text-white group-hover:text-amber-400 transition-colors">{tier.pay}</p>
            </div>
            <div className="text-right">
              <p className="text-[9px] font-black text-zinc-500 uppercase">Goal</p>
              <p className="text-xs font-bold text-zinc-200">{tier.target}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="p-5 bg-zinc-950 rounded-3xl border border-zinc-900 border-dashed text-center">
         <p className="text-[10px] text-zinc-500 font-bold uppercase italic">{current.special}</p>
      </div>

      <button 
        onClick={() => onSelect(activeTab)}
        className="w-full py-5 bg-white text-black font-black text-sm rounded-2xl uppercase tracking-[0.2em] shadow-2xl active:scale-95 transition-all"
      >
        Submit Application for {current.title}
      </button>
    </div>
  );
};
