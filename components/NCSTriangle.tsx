
import React, { useRef, useEffect } from 'react';

interface NCSTriangleProps {
  s: number; // blackness
  c: number; // chromaticness
  hueAngle: number;
  onNuanceChange: (s: number, c: number) => void;
  size?: number;
}

const NCSTriangle: React.FC<NCSTriangleProps> = ({ s, c, hueAngle, onNuanceChange, size = 260 }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Triangle vertices
    const padding = 20;
    const w = { x: padding, y: padding }; // White (Top Left)
    const black = { x: padding, y: size - padding }; // Black (Bottom Left)
    const chromatic = { x: size - padding, y: (size / 2) }; // Chromatic (Right)

    ctx.clearRect(0, 0, size, size);

    // Create gradient fill to simulate NCS Triangle
    // This is an approximation for visual aid
    for(let y = 0; y < size; y++) {
      for(let x = 0; x < size; x++) {
        // Barycentric coordinates check if point is in triangle
        // Simplified rendering for speed:
        // We calculate s, c, w based on position
      }
    }

    // Draw triangle border
    ctx.beginPath();
    ctx.moveTo(w.x, w.y);
    ctx.lineTo(black.x, black.y);
    ctx.lineTo(chromatic.x, chromatic.y);
    ctx.closePath();
    ctx.strokeStyle = '#e2e8f0';
    ctx.stroke();

    // Labels
    ctx.fillStyle = '#64748b';
    ctx.font = '12px sans-serif';
    ctx.fillText('W (白)', w.x - 10, w.y - 5);
    ctx.fillText('S (黑)', black.x - 10, black.y + 15);
    ctx.fillText('C (彩)', chromatic.x + 5, chromatic.y + 5);

    // Current selection point
    // Map s and c back to coordinates
    // s=0, c=0 -> W
    // s=100, c=0 -> S
    // s=0, c=100 -> C
    
    // Position = W*(1-s/100-c/100) + S*(s/100) + C*(c/100)
    const px = w.x * (1 - s/100 - c/100) + black.x * (s/100) + chromatic.x * (c/100);
    const py = w.y * (1 - s/100 - c/100) + black.y * (s/100) + chromatic.y * (c/100);

    ctx.beginPath();
    ctx.arc(px, py, 8, 0, Math.PI * 2);
    ctx.fillStyle = `hsl(${hueAngle}, ${c}%, ${100 - s - c/2}%)`;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = 'white';
    ctx.stroke();
    ctx.strokeStyle = '#334155';
    ctx.stroke();

  }, [s, c, hueAngle, size]);

  const handleInteraction = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

    const x = clientX - rect.left;
    const y = clientY - rect.top;

    // Rough mapping to s and c (can be improved with linear algebra)
    const padding = 20;
    const innerSize = size - padding * 2;
    
    // Normalized coords
    let nx = (x - padding) / innerSize;
    let ny = (y - padding) / innerSize;

    // Simple constraint: s is vertical, c is horizontal
    let newC = Math.max(0, Math.min(100, Math.round(nx * 100)));
    let newS = Math.max(0, Math.min(100 - newC, Math.round(ny * 100)));

    onNuanceChange(newS, newC);
  };

  return (
    <div className="flex flex-col items-center bg-slate-50 p-4 rounded-xl border border-slate-200">
      <div className="text-xs font-bold text-slate-400 mb-2 uppercase tracking-tighter">NCS Nuance Triangle</div>
      <canvas
        ref={canvasRef}
        width={size}
        height={size}
        onMouseDown={handleInteraction}
        className="cursor-crosshair touch-none"
      />
      <div className="flex gap-4 mt-2 text-xs font-mono">
        <span className="text-slate-600">S: {s}%</span>
        <span className="text-slate-600">C: {c}%</span>
        <span className="text-slate-400">W: {100-s-c}%</span>
      </div>
    </div>
  );
};

export default NCSTriangle;
