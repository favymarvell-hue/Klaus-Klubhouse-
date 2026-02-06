
import React, { useState } from 'react';
import { WorkerRole } from '../../types';

interface ManualProps {
  onAccept: () => void;
}

export const Manual: React.FC<ManualProps> = ({ onAccept }) => {
  const [activeTab, setActiveTab] = useState<WorkerRole>('AUTHOR');

  const content: Record<WorkerRole, any> = {
    AUTHOR: {
      title: "Literary Architect (Author)",
      steps: [
        "Create your masterpiece: Use the Author Center to draft and design your book.",
        "Submit for Contract: Once you reach 8,000 words, apply for an exclusivity contract via the Manuscript Editor.",
        "HQ Editorial Audit: Our board will review for quality, plot depth, and marketability.",
        "Weekly Quota: Publish 4 to 7 chapters per week to maintain your status.",
        "Payouts: Exclusive Authors earn a $20/week base salary + 70% revenue share from reader unlocks.",
        "Climbing the Ladder: Top-performing Authors (50M+ Views) are upgraded to 'NORMAL' rank with a $300/week salary."
      ],
      vision: "We believe in your world. Your imagination feeds the Klubhouse."
    },
    ARTIST: {
      title: "Visual Visionary (Artist)",
      steps: [
        "Pickup Scripts: Browse the Artist Atelier for scripts approved by HQ.",
        "Storyboard Production: Create vertical-strip panels that capture the emotion of the prose.",
        "Reader Engagement: Use Klubs to share teasers and talk to fans.",
        "Elite Milestone: Complete 10 best-selling manhwas to unlock art school sponsorship.",
        "Payouts: Artists earn per-chapter rates plus direct reader gifts.",
        "Climbing the Ladder: Maintain high consistency to reach 'LEAD ARTIST' status ($550/week)."
      ],
      vision: "Your hand brings life to the shadows. We fund your mastery."
    },
    ANIMATOR: {
      title: "Kinetic Soul (Animator)",
      steps: [
        "Trailer Production: HQ assigns high-stakes scenes for trailerization.",
        "Quality Audit: Submissions are graded weekly on motion and impact.",
        "Anime Track: Elite consistency triggers full Anime Series production contracts.",
        "Payouts: Quality-dependent scaling from $50/wk to $1,000/wk for series leads.",
        "No Klubs: Animators focus purely on HQ production logistics."
      ],
      vision: "You turn moments into movements. The screen is your canvas."
    },
    EDITOR: {
      title: "Matrix Guardian (Editor)",
      steps: [
        "Cross-Sector Audit: Rotate weekly between Authors, Artists, and Animators.",
        "Quality Control: Ensure every pixel and word meets the Klaus Standard.",
        "Chief Rotation: One Editor is selected as Chief Editor yearly based on accuracy.",
        "Payouts: Salaries scale from $40/wk to $800/wk for Board Members.",
        "No Klubs: Editors maintain professional neutrality and HQ oversight."
      ],
      vision: "You are the filter of excellence. You decide who becomes legendary."
    },
    MERCH_PRODUCER: {
      title: "Franchise Lead (Merch)",
      steps: [
        "Asset Conversion: Turn 2D characters into physical apparel and items.",
        "Logistics: Manage global storefront production and shipping nodes.",
        "Commissions: 10% Gross Sales Commission on all branded drops.",
        "Payouts: $100/wk to $1,200/wk based on production volume."
      ],
      vision: "You make the story tangible. You bring the Klubhouse to the streets."
    },
    INFLUENCER: {
      title: "Viral Ambassador (Influencer)",
      steps: [
        "Strategic Promotion: Share your unique referral code on TikTok, IG, and YouTube.",
        "Reader Acquisition: Drive traffic to the Klaus Klubhouse portal.",
        "Track Conversions: See real-time data on how many readers have entered the matrix via your link.",
        "Event Payouts: Earn $50 for every 300 referred readers. No ceiling on earnings.",
        "Verification: Influencers must have a minimum of 10k followers on any major social platform to apply."
      ],
      vision: "You are the voice of the matrix. You bring the readers; we build the worlds."
    }
  };

  const curr = content[activeTab];

  return (
    <div className="min-h-screen p-6 pb-32 max-w-2xl mx-auto space-y-8 animate-slide-up bg-zinc-950">
      <header className="text-center space-y-2 pt-10">
        <h1 className="text-3xl font-cinzel text-white uppercase tracking-tighter">Operational Manual</h1>
        <p className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.4em]">Klaus Talent Handbook v1.0</p>
      </header>

      <div className="flex bg-zinc-900 p-1 rounded-2xl overflow-x-auto no-scrollbar border border-zinc-800">
        {Object.keys(content).map(role => (
          <button
            key={role}
            onClick={() => setActiveTab(role as any)}
            className={`flex-shrink-0 px-6 py-3 rounded-xl text-[10px] font-black uppercase transition-all ${activeTab === role ? 'bg-white text-black shadow-lg' : 'text-zinc-500 hover:text-white'}`}
          >
            {role.replace('_', ' ')}
          </button>
        ))}
      </div>

      <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-[3rem] space-y-6">
        <h2 className="text-2xl font-cinzel text-amber-500 uppercase">{curr.title}</h2>
        <div className="space-y-4">
          {curr.steps.map((step: string, i: number) => (
            <div key={i} className="flex gap-4">
              <span className="text-zinc-700 font-black text-xs">0{i+1}</span>
              <p className="text-zinc-300 text-sm leading-relaxed">{step}</p>
            </div>
          ))}
        </div>
        <div className="pt-6 border-t border-zinc-800 italic">
          <p className="text-zinc-500 text-sm">"{curr.vision}"</p>
        </div>
      </div>

      <div className="pt-10">
        <button 
          onClick={onAccept}
          className="w-full py-5 bg-white text-black font-black uppercase text-xs rounded-2xl tracking-[0.2em] shadow-2xl active:scale-95 transition-all"
        >
          Accept Duties & Onboard →
        </button>
      </div>
    </div>
  );
};
