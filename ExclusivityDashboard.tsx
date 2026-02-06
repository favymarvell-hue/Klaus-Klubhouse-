
import React from 'react';
import { User } from '../../types';

interface ExclusivityDashboardProps {
  user: User;
  onApplyForContract: () => void;
}

export const ExclusivityDashboard: React.FC<ExclusivityDashboardProps> = ({ user, onApplyForContract }) => {
  const viewGoal = 500000000;
  const currentViews = user.views || 0;
  const progress = Math.min((currentViews / viewGoal) * 100, 100);

  const renderRoleSpecial = () => {
    if (user.workerRole === 'ARTIST' && (user.completedWorks || 0) >= 10) {
      return (
        <div className="bg-green-500/10 border border-green-500/20 p-6 rounded-3xl mt-4">
          <p className="text-green-500 text-[10px] font-black uppercase mb-1">Elite Milestone Reached</p>
          <h4 className="text-white font-bold text-lg">Art School Sponsorship Eligible</h4>
          <p className="text-zinc-400 text-xs">The Klubhouse is ready to fund your overseas art degree. Contact HQ to begin the paperwork.</p>
        </div>
      );
    }
    if (user.workerRole === 'ANIMATOR' && user.rank === 'TOP_CREATOR') {
      return (
        <div className="bg-purple-500/10 border border-purple-500/20 p-6 rounded-3xl mt-4">
          <p className="text-purple-400 text-[10px] font-black uppercase mb-1">Elite Milestone Reached</p>
          <h4 className="text-white font-bold text-lg">Anime Production Track</h4>
          <p className="text-zinc-400 text-xs">Your quality has triggered a Studio Review. We are discussing turning your project into a full Anime Series.</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="p-6 space-y-8 animate-slide-up">
      <div className="bg-zinc-900 rounded-[2.5rem] border border-zinc-800 p-8 relative overflow-hidden">
        <div className={`absolute top-0 right-0 p-5 rounded-bl-3xl text-[10px] font-black uppercase tracking-widest ${user.isExclusive ? 'bg-amber-500 text-black shadow-lg' : 'bg-zinc-800 text-zinc-500'}`}>
          {user.isExclusive ? `${user.rank || 'BASIC'} ${user.workerRole}` : 'FREELANCE'}
        </div>
        
        <div className="flex items-center gap-5 mb-10">
          <div className="w-20 h-20 bg-gradient-to-br from-zinc-700 to-zinc-900 rounded-3xl flex items-center justify-center text-3xl border-2 border-zinc-600 shadow-xl">
            {user.rank === 'TOP_CREATOR' ? '👑' : '👤'}
          </div>
          <div>
            <h2 className="text-2xl font-cinzel font-bold text-white leading-none mb-1">{user.username}</h2>
            <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
              {user.isExclusive ? 'Exclusivity Contract Signed' : 'Independent Talent'}
            </p>
          </div>
        </div>

        <div className="space-y-3 mb-10">
          <div className="flex justify-between items-end">
            <p className="text-[10px] font-black text-amber-500 uppercase tracking-widest">Global Influence Tracker</p>
            <p className="text-[10px] font-bold text-zinc-500">{currentViews.toLocaleString()} / 500M</p>
          </div>
          <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-amber-600 to-amber-300 transition-all duration-1000" 
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-zinc-950/50 p-5 rounded-3xl border border-zinc-800/50">
            <p className="text-[8px] text-zinc-600 font-bold uppercase tracking-widest mb-1">Weekly Salary</p>
            <p className="text-2xl font-black text-white">${user.allowance || 0}</p>
          </div>
          <div className="bg-zinc-950/50 p-5 rounded-3xl border border-zinc-800/50">
            <p className="text-[8px] text-zinc-600 font-bold uppercase tracking-widest mb-1">Total Payouts</p>
            <p className="text-2xl font-black text-green-500">${user.earnings || 0}</p>
          </div>
        </div>
      </div>

      {renderRoleSpecial()}

      {(user.rank === 'TOP_CREATOR' || currentViews >= 100000000) && (
        <div className="bg-zinc-900 border border-zinc-800 rounded-[2.5rem] p-8 space-y-6">
          <h3 className="text-white font-cinzel font-bold">Your Specialized Team</h3>
          <div className="grid grid-cols-1 gap-3">
            <div className="bg-zinc-950 p-4 rounded-2xl flex items-center justify-between border border-zinc-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center text-lg">✍️</div>
                <div>
                  <p className="text-white font-bold text-xs">Lead Editor</p>
                  <p className="text-[9px] text-zinc-500 font-bold uppercase tracking-widest">HQ Assigned</p>
                </div>
              </div>
              <div className="text-[9px] font-black text-blue-400 border border-blue-400/20 px-2 py-1 rounded">ONLINE</div>
            </div>
          </div>
        </div>
      )}

      {!user.isExclusive && (
        <div className="bg-gradient-to-br from-zinc-900 to-black p-8 rounded-[2.5rem] border border-zinc-800">
          <h3 className="text-white font-cinzel font-bold text-lg mb-4 italic">Transition to Exclusive</h3>
          <p className="text-zinc-500 text-xs mb-8 leading-relaxed">
            By signing, you agree to the Klaus Quality Control protocol. We manage the editing and logistics; you focus on the soul of the work.
          </p>
          <button 
            onClick={onApplyForContract}
            className="w-full py-4 bg-white text-black text-xs font-black rounded-2xl uppercase tracking-[0.2em] shadow-2xl active:scale-95 transition-all"
          >
            Sign My Future Away
          </button>
        </div>
      )}
    </div>
  );
};
