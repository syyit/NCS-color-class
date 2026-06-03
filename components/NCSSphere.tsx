
import React, { useState, useRef, useEffect } from 'react';

interface NCSSphereProps {
  currentHue: number;
  onHueChange: (hue: number) => void;
  size?: number;
}

const NCSSphere: React.FC<NCSSphereProps> = ({ currentHue, onHueChange, size = 300 }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handlePointerDown = () => setIsDragging(true);
  const handlePointerUp = () => setIsDragging(false);
  
  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging || !containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const angle = Math.atan2(e.clientY - centerY, e.clientX - centerX) * (180 / Math.PI) + 90;
    const normalizedAngle = (angle + 360) % 360;
    onHueChange(Math.round(normalizedAngle));
  };

  return (
    <div 
      ref={containerRef}
      className="relative flex items-center justify-center cursor-grab active:cursor-grabbing select-none"
      style={{ width: size, height: size }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
    >
      {/* The "Sphere" - Using CSS to create a double-cone perspective feel */}
      <div className="absolute inset-0 rounded-full border border-slate-200/50 shadow-inner flex items-center justify-center">
        {/* Hue Ring Backdrop */}
        <div className="absolute inset-4 rounded-full border-4 border-dashed border-slate-100 opacity-50" />
        
        {/* The 3D Cone Visualization */}
        <div 
          className="relative w-48 h-48 transition-transform duration-500 ease-out"
          style={{ transform: `rotateY(${currentHue}deg) rotateX(15deg)` }}
        >
          {/* Vertical Axis (Black to White) */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-white via-slate-400 to-black transform -translate-x-1/2" />
          
          {/* Equator (Hues) */}
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-slate-300 transform -translate-y-1/2 opacity-30" />
          
          {/* Active Plane Slice */}
          <div 
            className="absolute top-0 bottom-0 left-1/2 w-32 origin-left border-l-2 border-indigo-500/50 bg-indigo-500/10"
            style={{ transform: `rotateY(0deg)` }}
          >
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-white/20 to-transparent" />
          </div>
        </div>

        {/* Interactive Hue Handle on Outer Ring */}
        <div 
          className="absolute w-full h-full transition-transform duration-150 ease-out"
          style={{ transform: `rotate(${currentHue - 90}deg)` }}
        >
          <div className="absolute top-1/2 -right-4 w-8 h-8 -translate-y-1/2 bg-white border-2 border-indigo-600 rounded-full shadow-lg flex items-center justify-center text-[8px] font-black text-indigo-600">
            H
          </div>
        </div>
      </div>
      
      {/* Directional Indicators */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 text-[10px] font-bold text-slate-300 uppercase">White</div>
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-[10px] font-bold text-slate-300 uppercase">Black</div>
      <div className="absolute top-1/2 left-0 -translate-y-1/2 text-[10px] font-bold text-slate-300 uppercase -rotate-90 origin-center">Equator</div>
    </div>
  );
};

export default NCSSphere;
