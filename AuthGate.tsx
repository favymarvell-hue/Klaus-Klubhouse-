
import React, { useState } from 'react';
import { Button } from '../ui/Button';

interface AuthGateProps {
  onAuthStep: (provider: 'GOOGLE' | 'PHONE' | 'EMAIL', data: any) => void;
  onBack: () => void;
  mode: 'READER' | 'TEAM';
}

export const AuthGate: React.FC<AuthGateProps> = ({ onAuthStep, onBack, mode }) => {
  const [activeStep, setActiveStep] = useState<'CHOICE' | 'GOOGLE_POPUP' | 'EMAIL_FORM' | 'PHONE_FORM'>('CHOICE');
  const [emailMode, setEmailMode] = useState<'SIGNIN' | 'SIGNUP'>('SIGNIN');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    phone: ''
  });

  const mockAccounts = [
    { name: 'Klaus Von Manhwa', email: 'klaus.ceo@klubhouse.com', avatar: '🎩' },
    { name: 'System Architect', email: 'admin@matrix.io', avatar: '⚙️' },
    { name: 'Creative Muse', email: 'muse.art@gmail.com', avatar: '🎨' }
  ];

  const handleGoogleSelect = (acc: any) => {
    onAuthStep('GOOGLE', { email: acc.email, name: acc.name });
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.email && formData.password) {
      onAuthStep('EMAIL', { ...formData, mode: emailMode });
    }
  };

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.phone) {
      onAuthStep('PHONE', { phone: formData.phone });
    }
  };

  if (activeStep === 'GOOGLE_POPUP') {
    return (
      <div className="fixed inset-0 z-[500] flex items-center justify-center p-6 animate-fade-in">
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setActiveStep('CHOICE')}></div>
        <div className="relative w-full max-w-sm bg-zinc-950 border border-white/10 rounded-[2.5rem] overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.8)]">
          <div className="p-8 border-b border-white/5 text-center">
            <img src="https://www.gstatic.com/images/branding/product/1x/gsa_512dp.png" className="w-10 h-10 mx-auto mb-4" alt="Google" />
            <h2 className="text-xl font-cinzel text-white uppercase tracking-tight">Choose an account</h2>
            <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest mt-1">to continue to Klaus</p>
          </div>
          <div className="max-h-80 overflow-y-auto no-scrollbar">
            {mockAccounts.map((acc, i) => (
              <button 
                key={i} 
                onClick={() => handleGoogleSelect(acc)}
                className="w-full p-6 flex items-center gap-4 hover:bg-white/5 transition-colors border-b border-white/5 last:border-none text-left"
              >
                <div className="w-10 h-10 bg-zinc-900 rounded-full flex items-center justify-center text-xl shadow-inner border border-white/5">{acc.avatar}</div>
                <div className="flex-1 truncate">
                  <p className="text-white text-sm font-bold truncate">{acc.name}</p>
                  <p className="text-zinc-500 text-xs truncate">{acc.email}</p>
                </div>
              </button>
            ))}
          </div>
          <button 
            onClick={() => setActiveStep('CHOICE')}
            className="w-full p-6 text-zinc-600 text-[9px] font-black uppercase tracking-widest hover:text-white transition-colors border-t border-white/5"
          >
            Use another account
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 bg-[#050505] relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md space-y-12 animate-slide-up">
        
        <header className="text-center space-y-4">
          <div className="w-16 h-16 bg-zinc-900 rounded-3xl flex items-center justify-center mx-auto mb-6 border border-white/5 shadow-2xl">🏛️</div>
          <h1 className="text-4xl font-cinzel font-black text-white tracking-tighter uppercase leading-none">Identity Gate</h1>
          <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-[0.5em]">Entering as {mode}</p>
        </header>

        {activeStep === 'CHOICE' && (
          <div className="space-y-4">
            <button 
              onClick={() => setActiveStep('GOOGLE_POPUP')}
              className="w-full bg-white text-black py-5 rounded-2xl flex items-center justify-center gap-4 font-black text-[11px] uppercase tracking-widest shadow-2xl hover:scale-[1.02] active:scale-95 transition-all"
            >
              <img src="https://www.gstatic.com/images/branding/product/1x/gsa_512dp.png" className="w-5 h-5" alt="G" />
              Sign in with Google
            </button>

            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={() => setActiveStep('EMAIL_FORM')}
                className="bg-zinc-900 border border-white/5 text-white py-5 rounded-2xl flex items-center justify-center gap-3 font-black text-[10px] uppercase tracking-widest hover:border-white/20 transition-all shadow-xl"
              >
                <span>📧</span> Email
              </button>
              <button 
                onClick={() => setActiveStep('PHONE_FORM')}
                className="bg-zinc-900 border border-white/5 text-white py-5 rounded-2xl flex items-center justify-center gap-3 font-black text-[10px] uppercase tracking-widest hover:border-white/20 transition-all shadow-xl"
              >
                <span>📱</span> Phone
              </button>
            </div>
            <button onClick={onBack} className="w-full pt-8 text-zinc-600 text-[9px] font-black uppercase tracking-widest hover:text-white transition-colors">← Switch Identity</button>
          </div>
        )}

        {activeStep === 'EMAIL_FORM' && (
          <form onSubmit={handleEmailSubmit} className="space-y-6 animate-fade-in">
            <div className="flex bg-zinc-950 p-1.5 rounded-2xl border border-white/5 mb-8">
              <button 
                type="button"
                onClick={() => setEmailMode('SIGNIN')}
                className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${emailMode === 'SIGNIN' ? 'bg-white text-black shadow-lg' : 'text-zinc-600'}`}
              >
                Sign In
              </button>
              <button 
                type="button"
                onClick={() => setEmailMode('SIGNUP')}
                className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${emailMode === 'SIGNUP' ? 'bg-white text-black shadow-lg' : 'text-zinc-600'}`}
              >
                Sign Up
              </button>
            </div>

            <div className="space-y-4">
              <input 
                type="email"
                required
                placeholder="Email Address"
                value={formData.email}
                onChange={e => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-zinc-950 border border-white/5 p-5 rounded-2xl text-white outline-none focus:border-white/20 transition-all placeholder:text-zinc-800 font-medium"
              />
              <input 
                type="password"
                required
                placeholder="Password"
                value={formData.password}
                onChange={e => setFormData({ ...formData, password: e.target.value })}
                className="w-full bg-zinc-950 border border-white/5 p-5 rounded-2xl text-white outline-none focus:border-white/20 transition-all placeholder:text-zinc-800 font-medium tracking-widest"
              />
            </div>

            <Button type="submit" className="w-full py-5 rounded-2xl">
              {emailMode === 'SIGNIN' ? 'Authorize Access' : 'Create Credentials'}
            </Button>
            <button type="button" onClick={() => setActiveStep('CHOICE')} className="w-full text-zinc-700 text-[10px] font-black uppercase tracking-widest">← Back</button>
          </form>
        )}

        {activeStep === 'PHONE_FORM' && (
          <form onSubmit={handlePhoneSubmit} className="space-y-8 animate-fade-in">
            <div className="space-y-2 text-center">
              <h2 className="text-xl font-cinzel text-white uppercase tracking-tight">Mobile Verification</h2>
              <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest">Enter your terminal number</p>
            </div>
            <input 
              type="tel"
              required
              placeholder="+1 (555) 000-0000"
              value={formData.phone}
              onChange={e => setFormData({ ...formData, phone: e.target.value })}
              className="w-full bg-zinc-950 border border-white/5 p-6 rounded-3xl text-white text-center text-2xl font-black outline-none focus:border-white/20 transition-all placeholder:text-zinc-900"
            />
            <Button type="submit" className="w-full py-5 rounded-2xl">Dispatch SMS Code</Button>
            <button type="button" onClick={() => setActiveStep('CHOICE')} className="w-full text-zinc-700 text-[10px] font-black uppercase tracking-widest">← Back</button>
          </form>
        )}

      </div>
    </div>
  );
};
