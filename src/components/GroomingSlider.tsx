import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { Scissors, Sparkles, ShieldCheck } from 'lucide-react';

export default function GroomingSlider() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (e.buttons === 1) { // Left click held down
      handleMove(e.clientX);
    }
  };

  const handleClick = (e: React.MouseEvent) => {
    handleMove(e.clientX);
  };

  return (
    <div className="bg-[#F97316]/5 border border-[#F97316]/10 rounded-3xl p-6 sm:p-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#F97316]/10 text-[#F97316]">
            <Scissors className="w-3 h-3" /> Estética Pet de Elite
          </span>
          <h3 className="text-2xl font-display font-semibold text-gray-900 mt-2">
            Transformação Banho & Tosa
          </h3>
          <p className="text-gray-600 text-sm mt-1">
            Arraste a linha central ou toque na foto para ver o antes e depois do Pipoca!
          </p>
        </div>
        
        <div className="flex gap-2">
          <span className="flex items-center gap-1 text-xs text-gray-500 bg-white shadow-xs border border-gray-100 px-3 py-1.5 rounded-lg font-mono">
            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse"></span>
            Shampoo Hipoalergênico
          </span>
          <span className="flex items-center gap-1 text-xs text-gray-500 bg-white shadow-xs border border-gray-100 px-3 py-1.5 rounded-lg font-mono">
            <Sparkles className="w-3 h-3 text-[#FACC15]" /> Hidratação
          </span>
        </div>
      </div>

      {/* Interactive Slider Area */}
      <div 
        id="grooming-comparison-slider"
        ref={containerRef}
        onClick={handleClick}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
        className="relative h-80 sm:h-96 w-full rounded-2xl overflow-hidden cursor-ew-resize select-none border-4 border-white shadow-lg bg-gray-100"
      >
        {/* Before Image (Left/Bottom) - Clean Unsplash photo of a dirty/playful puppy */}
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&w=1000&q=80" 
            alt="Pet Antes" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute bottom-4 left-4 bg-gray-900/70 text-white font-mono text-xs px-2.5 py-1 rounded-md tracking-wider">
            ANTES (Baguncinha)
          </div>
        </div>

        {/* After Image (Right/Top Slider Cover) - Clean fluffy white puppy after grooming */}
        <div 
          className="absolute inset-0 overflow-hidden" 
          style={{ width: `${sliderPosition}%` }}
        >
          <img 
            src="https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=1000&q=80" 
            alt="Pet Depois" 
            className="absolute inset-0 w-full h-full object-cover"
            style={{ width: containerRef.current?.getBoundingClientRect().width || '100vw' }}
            referrerPolicy="no-referrer"
          />
          <div className="absolute bottom-4 left-4 bg-[#10B981]/90 text-white font-mono text-xs px-2.5 py-1 rounded-md tracking-wider whitespace-nowrap">
            DEPOIS (Prontinho e Perfumado) ✨
          </div>
        </div>

        {/* Separating Bar handle */}
        <div 
          className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize flex items-center justify-center pointer-events-none"
          style={{ left: `${sliderPosition}%` }}
        >
          <div className="w-8 h-8 rounded-full bg-[#F97316] text-white flex items-center justify-center shadow-md border-2 border-white -translate-x-1/2">
            <Scissors className="w-4 h-4 animate-pulse" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
        <div className="bg-white p-4 rounded-xl shadow-xs border border-gray-100">
          <h4 className="font-semibold text-gray-900 text-sm flex items-center gap-1.5 mb-1 text-[#F97316]">
            <Check className="w-4 h-4" /> 1. Escovação Suave
          </h4>
          <p className="text-gray-500 text-xs text-balance">
            Remoção de subpelos sem puxões artificiais, ideal para raças de pelos longos e curtos.
          </p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-xs border border-gray-100">
          <h4 className="font-semibold text-gray-900 text-sm flex items-center gap-1.5 mb-1 text-[#10B981]">
            <Check className="w-4 h-4" /> 2. Água Climatizada
          </h4>
          <p className="text-gray-500 text-xs text-balance">
            Banho relaxante sempre com água quentinha regulada e secadores silenciosos ultraconfortáveis.
          </p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-xs border border-gray-100">
          <h4 className="font-semibold text-gray-900 text-sm flex items-center gap-1.5 mb-1 text-[#2563EB]">
            <Check className="w-4 h-4" /> 3. Corte de Unhas e Ouvidos
          </h4>
          <p className="text-gray-500 text-xs text-balance">
            Higiene auricular preventiva e aparo seguro de unhas para evitar fraturas dolorosas.
          </p>
        </div>
      </div>
    </div>
  );
}

// Simple internal icon proxy to bypass import conflicts
function Check({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}
