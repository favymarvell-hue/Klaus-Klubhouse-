
import React from 'react';
import { Button } from '../ui/Button';

interface PaywallProps {
  onUnlock: () => void;
  onWatchAd: () => void;
  credits: number;
}

export const Paywall: React.FC<PaywallProps> = ({ onUnlock, onWatchAd, credits }) => {
  return (
    <div className="w-full h-[60vh] bg-gradient-to-b from-transparent via-black to-black flex flex-col items-center justify-end pb-20 px-8 text-center">
      <div className="mb-6 w-16 h-16 bg-amber-500/20 rounded-full flex items-center justify-center">
        <span className="text-2xl">🔒</span>
      </div>
      <h2 className="text-2xl font-cinzel font-bold text-white mb-2 uppercase">Unlock Next Panels</h2>
      <p className="text-zinc-400 text-sm mb-8">This episode is premium. Support the creators to continue reading.</p>
      
      <div className="w-full space-y-3">
        <Button onClick={onUnlock} disabled={credits < 1} className="w-full rounded-xl">
          Use 1 Klaus Kredit (Bal: {credits})
        </Button>
        <Button onClick={onWatchAd} variant="secondary" className="w-full rounded-xl text-xs uppercase tracking-widest">
          Watch Ad to Unlock
        </Button>
      </div>
      
      <p className="mt-8 text-[10px] text-zinc-600 uppercase tracking-widest">
        Revenue shared with Author & Artist
      </p>
    </div>
  );
};
