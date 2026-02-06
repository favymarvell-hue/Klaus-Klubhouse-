
import React, { useRef, useEffect, useState } from 'react';
import { Button } from '../ui/Button';

interface CanvasProps {
  onSave: (dataUrl: string) => void;
  onClose: () => void;
}

export const Canvas: React.FC<CanvasProps> = ({ onSave, onClose }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [color, setColor] = useState('#ffffff');
  const [brushSize, setBrushSize] = useState(3);
  const [tool, setTool] = useState<'brush' | 'eraser'>('brush');

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Professional Manhwa Canvas Size (Vertical)
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    ctx.fillStyle = '#111111';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }, []);

  const getPos = (e: any) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
    const y = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;
    return { x, y };
  };

  const startDrawing = (e: any) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { x, y } = getPos(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = tool === 'eraser' ? '#111111' : color;
    ctx.lineWidth = brushSize;
    setIsDrawing(true);
  };

  const draw = (e: any) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { x, y } = getPos(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  return (
    <div className="fixed inset-0 z-[200] bg-black flex flex-col animate-slide-up">
      <header className="bg-zinc-950 border-b border-zinc-900 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <button onClick={onClose} className="text-zinc-600 hover:text-white transition-colors">✕</button>
          <div>
            <h2 className="text-white font-bold text-sm">Artist Atelier</h2>
            <p className="text-[8px] font-black text-zinc-500 uppercase tracking-widest">Drafting Panel 01</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => onSave(canvasRef.current?.toDataURL() || '')} className="py-2 px-6 text-[10px] uppercase font-black">Finalize Panel</Button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Toolbox */}
        <aside className="w-16 bg-zinc-950 border-r border-zinc-900 flex flex-col items-center py-6 gap-6">
           <button onClick={() => setTool('brush')} className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${tool === 'brush' ? 'bg-white text-black' : 'text-zinc-600 hover:text-zinc-300'}`}>🖌️</button>
           <button onClick={() => setTool('eraser')} className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${tool === 'eraser' ? 'bg-white text-black' : 'text-zinc-600 hover:text-zinc-300'}`}>🧹</button>
           <div className="w-8 h-8 rounded-full border border-zinc-800 overflow-hidden relative">
             <input type="color" value={color} onChange={(e) => setColor(e.target.value)} className="absolute inset-0 w-full h-full p-0 border-none bg-transparent cursor-pointer scale-150" />
           </div>
           <div className="flex flex-col items-center gap-2">
             <span className="text-[8px] font-black text-zinc-700">SIZE</span>
             <input type="range" min="1" max="50" vertical="true" value={brushSize} onChange={(e) => setBrushSize(parseInt(e.target.value))} className="w-1.5 h-32 accent-white appearance-none bg-zinc-800 rounded-full" />
           </div>
        </aside>

        {/* Canvas Area */}
        <main className="flex-1 bg-zinc-900 p-8 flex items-center justify-center overflow-auto no-scrollbar">
          <div className="w-[380px] h-[580px] shadow-2xl bg-zinc-950 relative border border-zinc-800">
            <canvas
              ref={canvasRef}
              onMouseDown={startDrawing}
              onMouseMove={draw}
              onMouseUp={() => setIsDrawing(false)}
              onMouseLeave={() => setIsDrawing(false)}
              onTouchStart={startDrawing}
              onTouchMove={draw}
              onTouchEnd={() => setIsDrawing(false)}
              className="w-full h-full touch-none cursor-crosshair"
            />
          </div>
        </main>
      </div>
    </div>
  );
};
