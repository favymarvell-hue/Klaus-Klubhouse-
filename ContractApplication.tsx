
import React, { useState } from 'react';
import { User } from '../../types';

interface ContractApplicationProps {
  onComplete: (details: Partial<User>) => void;
  onBack: () => void;
}

export const ContractApplication: React.FC<ContractApplicationProps> = ({ onComplete, onBack }) => {
  const [formData, setFormData] = useState({
    nationality: '',
    idNumber: '',
    paymentMethod: 'Bank Transfer'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onComplete(formData);
  };

  return (
    <div className="min-h-screen p-6 animate-slide-up flex flex-col justify-center max-w-md mx-auto space-y-10">
      <div className="text-center">
        <div className="w-20 h-20 bg-amber-500/10 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl border border-amber-500/20 shadow-2xl">🏛️</div>
        <h2 className="text-3xl font-cinzel font-bold text-white mb-2">Exclusive Contract</h2>
        <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest leading-relaxed">
          Unlock your $500/week base salary. Professional verification required.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-4">
          <div className="space-y-1">
            <label className="text-[10px] font-black text-zinc-600 uppercase tracking-widest ml-2">Nationality</label>
            <input 
              required
              value={formData.nationality}
              onChange={e => setFormData({ ...formData, nationality: e.target.value })}
              placeholder="e.g. South Korean"
              className="w-full bg-zinc-900 border border-zinc-800 p-4 rounded-2xl text-white outline-none focus:border-amber-500 transition-all"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-black text-zinc-600 uppercase tracking-widest ml-2">Passport / Citizen ID Number</label>
            <input 
              required
              value={formData.idNumber}
              onChange={e => setFormData({ ...formData, idNumber: e.target.value })}
              placeholder="XXXX-XXXX-XXXX"
              className="w-full bg-zinc-900 border border-zinc-800 p-4 rounded-2xl text-white outline-none focus:border-amber-500 transition-all"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-black text-zinc-600 uppercase tracking-widest ml-2">Preferred Payment Method</label>
            <select 
              value={formData.paymentMethod}
              onChange={e => setFormData({ ...formData, paymentMethod: e.target.value })}
              className="w-full bg-zinc-900 border border-zinc-800 p-4 rounded-2xl text-white outline-none"
            >
              <option>Bank Transfer</option>
              <option>PayPal</option>
              <option>Crypto (USDT)</option>
              <option>Payoneer</option>
            </select>
          </div>
        </div>

        <div className="bg-zinc-900/50 p-6 rounded-[2rem] border border-zinc-800 space-y-4">
           <p className="text-[8px] text-zinc-500 uppercase font-black leading-relaxed">
             Terms: By submitting, you grant Klaus Klubhouse 100% exclusivity. Any edits requested by the HQ Editorial Board must be completed within 48 hours.
           </p>
           <button className="w-full py-5 bg-amber-500 text-black font-black uppercase text-xs rounded-2xl tracking-[0.2em] shadow-xl active:scale-95 transition-all">
             Submit for HQ Review
           </button>
        </div>
        <button type="button" onClick={onBack} className="w-full py-2 text-zinc-700 text-[10px] font-black uppercase tracking-widest">Cancel</button>
      </form>
    </div>
  );
};
