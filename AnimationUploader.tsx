
import React, { useState, useRef } from 'react';
import { Button } from '../ui/Button';

interface AnimationUploaderProps {
  onUpload: (file: File) => void;
  onCancel: () => void;
}

export const AnimationUploader: React.FC<AnimationUploaderProps> = ({ onUpload, onCancel }) => {
  const [file, setFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUpload = () => {
    if (file) onUpload(file);
  };

  return (
    <div className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-xl flex items-center justify-center p-6 animate-slide-up">
      <div className="bg-zinc-900 border border-zinc-800 p-10 rounded-[3rem] w-full max-w-lg space-y-8 text-center shadow-2xl">
        <div className="space-y-2">
          <div className="w-20 h-20 bg-blue-500/10 rounded-3xl flex items-center justify-center mx-auto text-4xl border border-blue-500/20">🎬</div>
          <h2 className="text-2xl font-cinzel font-bold text-white">Project Submission</h2>
          <p className="text-zinc-500 text-[10px] font-black uppercase tracking-widest">Klaus Studio Delivery</p>
        </div>

        <div 
          onClick={() => fileInputRef.current?.click()}
          className="bg-zinc-950 border-2 border-dashed border-zinc-800 rounded-3xl p-12 relative group hover:border-blue-500/50 transition-all cursor-pointer"
        >
          <input 
            ref={fileInputRef}
            type="file" 
            accept="video/*"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="hidden" 
          />
          {file ? (
            <div className="space-y-2">
              <p className="text-white font-bold text-sm truncate">{file.name}</p>
              <p className="text-[10px] text-zinc-500 uppercase font-black">{(file.size / 1024 / 1024).toFixed(2)} MB • READY</p>
            </div>
          ) : (
            <div className="space-y-2">
              <p className="text-zinc-400 font-bold text-sm">Select Animation Trailer</p>
              <p className="text-[10px] text-zinc-600 uppercase font-black">MP4, MOV, or WEBM</p>
            </div>
          )}
        </div>

        <div className="flex flex-col gap-3">
          <Button 
            disabled={!file} 
            onClick={handleUpload}
            className="w-full py-4 rounded-2xl font-black text-xs uppercase tracking-[0.2em]"
          >
            Submit to HQ Review
          </Button>
          <button onClick={onCancel} className="text-zinc-700 text-[10px] font-black uppercase tracking-widest">Cancel Submission</button>
        </div>
      </div>
    </div>
  );
};
