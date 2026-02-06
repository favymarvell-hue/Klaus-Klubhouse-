
import React, { useState } from 'react';
import { Button } from './ui/Button';

interface StoryInputProps {
  onSubmit: (text: string) => void;
  isLoading: boolean;
}

export const StoryInput: React.FC<StoryInputProps> = ({ onSubmit, isLoading }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim().length > 50) {
      onSubmit(text);
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-6 py-12 md:py-24 animate-fade-in">
      <div className="text-center mb-16 space-y-6">
        <div className="inline-block">
          <span className="text-[10px] font-black tracking-[0.5em] text-zinc-500 uppercase block mb-4">The Author's Forge</span>
          <h1 className="text-5xl md:text-7xl font-cinzel font-black tracking-tighter text-white leading-none">
            M<span className="text-zinc-500">ANHWA</span>M<span className="text-zinc-500">AGE</span>
          </h1>
        </div>
        <p className="text-zinc-400 font-playfair italic text-lg md:text-xl max-w-xl mx-auto leading-relaxed">
          "Transform your raw manuscript into the visual language of the elite."
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-10 relative">
        <div className="relative group bg-zinc-950 rounded-[2.5rem] p-1 border border-white/5 shadow-2xl overflow-hidden">
          {/* Animated corner accents */}
          <div className="absolute top-0 left-0 w-24 h-24 border-t-2 border-l-2 border-white/10 rounded-tl-[2.5rem]"></div>
          <div className="absolute bottom-0 right-0 w-24 h-24 border-b-2 border-r-2 border-white/10 rounded-br-[2.5rem]"></div>
          
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Begin your narrative arc here..."
            className="relative w-full h-80 md:h-[450px] bg-transparent text-zinc-200 p-10 rounded-[2.4rem] focus:outline-none transition-all resize-none placeholder:text-zinc-800 placeholder:italic font-playfair text-xl leading-relaxed no-scrollbar"
            spellCheck="false"
          />
        </div>

        <div className="flex flex-col items-center gap-6">
          <Button 
            type="submit" 
            isLoading={isLoading} 
            variant="gold"
            disabled={text.trim().length < 50}
            className="px-16 py-6"
          >
            Initiate Manifestation
          </Button>
          <p className="text-[10px] font-black tracking-[0.2em] text-zinc-700 uppercase">
            Minimum 50 characters of prose required
          </p>
        </div>
      </form>

      <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-6">
        <FeatureCard 
          icon="⚡" 
          title="Neural Scripting" 
          desc="Proprietary AI parses your prose into cinematic storyboard beats instantly." 
        />
        <FeatureCard 
          icon="🎨" 
          title="Manhwa Fidelity" 
          desc="The highest standard of Korean digital art aesthetic applied to every frame." 
        />
        <FeatureCard 
          icon="📜" 
          title="Permanent Lore" 
          desc="Your manifestations are saved to the Klaus Library for readers across the globe." 
        />
      </div>
    </div>
  );
};

const FeatureCard = ({ icon, title, desc }: { icon: string, title: string, desc: string }) => (
  <div className="bg-zinc-950/40 p-10 rounded-[2.5rem] border border-white/5 flex flex-col items-center text-center group premium-hover">
    <div className="w-16 h-16 bg-zinc-900 rounded-2xl flex items-center justify-center text-3xl mb-6 shadow-inner border border-white/5 transition-transform group-hover:scale-110">
      {icon}
    </div>
    <h3 className="text-white font-cinzel font-bold text-sm tracking-widest uppercase mb-3">{title}</h3>
    <p className="text-zinc-500 text-xs leading-relaxed font-medium">{desc}</p>
  </div>
);
