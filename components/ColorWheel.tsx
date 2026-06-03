
import React, { useRef, useEffect } from 'react';
import { ColorHSL } from '../types';

interface ColorWheelProps {
  hue: number;
  onHueChange: (hue: number) => void;
  size?: number;
}

const ColorWheel: React.FC<ColorWheelProps> = ({ hue, onHueChange, size = 300 }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDragging = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const radius = size / 2 - 20;
    const centerX = size / 2;
    const centerY = size / 2;

    // Draw the color wheel
    for (let angle = 0; angle < 360; angle++) {
      const startAngle = (angle - 0.5) * Math.PI / 180;
      const endAngle = (angle + 1.5) * Math.PI / 180;
      
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.arc(centerX, centerY, radius, startAngle, endAngle);
      ctx.closePath();
      
      ctx.fillStyle = `hsl(${angle}, 100%, 50%)`;
      ctx.fill();
    }

    // Overlay to make it a ring
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius - 40, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();

    // Draw handle
    const handleAngle = (hue - 90) * Math.PI / 180;
    const handleX = centerX + (radius - 20) * Math.cos(handleAngle);
    const handleY = centerY + (radius - 20) * Math.sin(handleAngle);

    ctx.beginPath();
    ctx.arc(handleX, handleY, 12, 0, Math.PI * 2);
    ctx.fillStyle = 'white';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#333';
    ctx.stroke();

  }, [hue, size]);

  const handleInteraction = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

    const x = clientX - rect.left - size / 2;
    const y = clientY - rect.top - size / 2;
    
    let angle = Math.atan2(y, x) * 180 / Math.PI + 90;
    if (angle < 0) angle += 360;
    onHueChange(Math.round(angle));
  };

  return (
    <div className="relative flex justify-center items-center">
      <canvas
        ref={canvasRef}
        width={size}
        height={size}
        className="cursor-pointer touch-none"
        onMouseDown={(e) => {
          isDragging.current = true;
          handleInteraction(e);
        }}
        onMouseMove={(e) => {
          if (isDragging.current) handleInteraction(e);
        }}
        onMouseUp={() => isDragging.current = false}
        onMouseLeave={() => isDragging.current = false}
        onTouchStart={(e) => {
          isDragging.current = true;
          handleInteraction(e);
        }}
        onTouchMove={(e) => {
          if (isDragging.current) handleInteraction(e);
        }}
        onTouchEnd={() => isDragging.current = false}
      />
      <div className="absolute flex flex-col items-center justify-center pointer-events-none">
        <span className="text-sm font-medium text-slate-500 uppercase">Hue</span>
        <span className="text-3xl font-bold text-slate-800">{hue}°</span>
      </div>
    </div>
  );
};

export default ColorWheel;
