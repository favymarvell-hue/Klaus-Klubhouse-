
import React, { useState, useEffect } from 'react';
import { Button } from '../ui/Button';

interface AuthVerifyProps {
  provider: 'PHONE' | 'EMAIL';
  data: any;
  onSuccess: (password?: string) => void;
  onCancel: () => void;
}

export const AuthVerify: React.FC<AuthVerifyProps> = ({ provider, data, onSuccess, onCancel }) => {
  const [step, setStep] = useState<'OTP' | 'PASSWORD'>('OTP');
  const [otp, setOtp] = useState('');
  const [password, setPassword] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);

  const identifier = provider === 'PHONE' ? data.phone : data.email;

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length === 6) {
      setIsVerifying(true);
      // Mock network delay
      setTimeout(() => {
        setIsVerifying(false);
        if (provider === 'PHONE') {
          setStep('PASSWORD');
        } else {
          onSuccess();
        }
      }, 1500);
    }
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length >= 6) {
      onSuccess(password);
    }
  };

  if (step === 'PASSWORD') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-8 bg-[#050505] animate-fade-in">
        <div className="w-full max-w-md space-y-10 text-center">
          <header className="space-y-2">
            <div className="w-16 h-16 bg-white/5 border border-white/10 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl">🔐</div>
            <h2 className="text-3xl font-cinzel text-white uppercase tracking-tighter">Secure Your Link</h2>
            <p className="text-zinc-500 text-[10px] font-black uppercase tracking-widest">Establish a master password for {identifier}</p>
          </header>

          <form onSubmit={handlePasswordSubmit} className="space-y-6">
            <input 
              type="password"
              required
              placeholder="Enter Master Password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full bg-zinc-950 border border-white/5 p-5 rounded-2xl text-white text-center text-xl tracking-widest outline-none focus:border-white/20 transition-all shadow-2xl"
              autoFocus
            />
            <Button type="submit" className="w-full py-5 rounded-2xl">Confirm Identity</Button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 bg-[#050505] animate-fade-in">
      <div className="w-full max-w-md space-y-12 text-center">
        <header className="space-y-4">
          <div className="w-20 h-20 bg-white/5 border border-white/10 rounded-[2.5rem] flex items-center justify-center mx-auto mb-8 animate-pulse text-3xl">
            {provider === 'EMAIL' ? '📧' : '📱'}
          </div>
          <h2 className="text-4xl font-cinzel text-white uppercase tracking-tighter leading-none">Awaiting Verification</h2>
          <div className="space-y-1 pt-2">
            <p className="text-zinc-600 text-[9px] font-black uppercase tracking-widest">Secret code dispatched to</p>
            <p className="text-white font-bold tracking-tight text-lg">{identifier}</p>
          </div>
        </header>

        <form onSubmit={handleOtpSubmit} className="space-y-10">
          <div className="relative">
            <input 
              type="text"
              maxLength={6}
              required
              placeholder="000000"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
              className="w-full bg-zinc-950 border border-white/5 p-8 rounded-[3rem] text-center text-6xl font-black text-white tracking-[0.4em] outline-none focus:border-white/10 transition-all shadow-[0_0_50px_rgba(0,0,0,0.5)] placeholder:text-zinc-900"
              autoFocus
            />
            {isVerifying && (
              <div className="absolute inset-0 bg-black/60 backdrop-blur-sm rounded-[3rem] flex items-center justify-center">
                <div className="w-10 h-10 border-4 border-white/10 border-t-white rounded-full animate-spin"></div>
              </div>
            )}
          </div>

          <div className="space-y-4">
            <Button type="submit" isLoading={isVerifying} className="w-full py-5 rounded-2xl">Validate Session</Button>
            <div className="flex flex-col gap-4">
              <button 
                type="button" 
                onClick={() => setOtp('')}
                className="text-zinc-500 text-[9px] font-black uppercase tracking-widest hover:text-white transition-colors"
              >
                Resend Code
              </button>
              <button 
                type="button" 
                onClick={onCancel}
                className="text-zinc-800 text-[9px] font-black uppercase tracking-widest hover:text-zinc-600 transition-colors"
              >
                Abort Connection
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
