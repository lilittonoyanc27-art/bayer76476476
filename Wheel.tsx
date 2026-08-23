import React, { useRef, useEffect, useState, useCallback } from 'react';
import { WheelSector } from './types';
import { WHEEL_SECTORS } from './exercises';
import { soundManager } from './audio';
import { Play, Sparkles } from 'lucide-react';

interface WheelProps {
  onSectorSelected: (sector: WheelSector) => void;
  isSpinning: boolean;
  setIsSpinning: (spinning: boolean) => void;
  disabled?: boolean;
}

export const Wheel: React.FC<WheelProps> = ({
  onSectorSelected,
  isSpinning,
  setIsSpinning,
  disabled = false
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [currentAngle, setCurrentAngle] = useState<number>(0);
  const animationFrameRef = useRef<number | null>(null);

  const numSectors = WHEEL_SECTORS.length;
  const arcSize = (2 * Math.PI) / numSectors;

  // Draw wheel on canvas
  const drawWheel = useCallback((angle: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(centerX, centerY) - 18;

    ctx.clearRect(0, 0, width, height);

    // Draw outer golden glowing rim
    ctx.save();
    ctx.shadowBlur = 20;
    ctx.shadowColor = 'rgba(234, 179, 8, 0.6)';
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius + 10, 0, 2 * Math.PI);
    ctx.fillStyle = '#1e1b4b'; // indigo-950
    ctx.fill();
    ctx.lineWidth = 10;
    ctx.strokeStyle = '#eab308'; // yellow-500
    ctx.stroke();
    ctx.restore();

    // Draw sectors
    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate(angle);

    for (let i = 0; i < numSectors; i++) {
      const sectorAngle = i * arcSize;
      const sector = WHEEL_SECTORS[i];

      // Sector pie
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, radius, sectorAngle, sectorAngle + arcSize);
      ctx.fillStyle = sector.color;
      ctx.fill();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();

      // Sector text
      ctx.save();
      ctx.rotate(sectorAngle + arcSize / 2);
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = sector.textColor;
      ctx.font = '900 15px sans-serif';
      ctx.shadowColor = 'rgba(0,0,0,0.6)';
      ctx.shadowBlur = 4;
      ctx.fillText(sector.label, radius - 20, 0);
      ctx.restore();

      // Pegs on rim
      const pegAngle = sectorAngle;
      const pegX = (radius + 4) * Math.cos(pegAngle);
      const pegY = (radius + 4) * Math.sin(pegAngle);
      ctx.beginPath();
      ctx.arc(pegX, pegY, 4.5, 0, 2 * Math.PI);
      ctx.fillStyle = '#fef08a';
      ctx.shadowColor = '#000';
      ctx.shadowBlur = 3;
      ctx.fill();
    }

    // Center hub
    ctx.restore();
    ctx.save();
    ctx.translate(centerX, centerY);

    const hubGradient = ctx.createRadialGradient(0, 0, 5, 0, 0, 36);
    hubGradient.addColorStop(0, '#ffffff');
    hubGradient.addColorStop(0.5, '#fef08a');
    hubGradient.addColorStop(1, '#eab308');

    ctx.beginPath();
    ctx.arc(0, 0, 36, 0, 2 * Math.PI);
    ctx.fillStyle = hubGradient;
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#ca8a04';
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, 16, 0, 2 * Math.PI);
    ctx.fillStyle = '#312e81'; // indigo-900
    ctx.fill();

    ctx.restore();
  }, [numSectors, arcSize]);

  useEffect(() => {
    drawWheel(currentAngle);
  }, [currentAngle, drawWheel]);

  const spinWheel = () => {
    if (isSpinning || disabled) return;

    setIsSpinning(true);

    const spinRotations = 5 + Math.random() * 4; // 5 to 9 full spins
    const randomOffset = Math.random() * 2 * Math.PI;
    const targetAngle = currentAngle + spinRotations * 2 * Math.PI + randomOffset;
    const totalDelta = targetAngle - currentAngle;
    const duration = 4500 + Math.random() * 800; // 4.5 - 5.3s
    const startTime = performance.now();
    const startAngle = currentAngle;

    let lastTickAngle = currentAngle;

    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

    const animate = (time: number) => {
      const elapsed = time - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeOutCubic(progress);
      const current = startAngle + totalDelta * easedProgress;

      // Play tick sound when passing sector boundaries
      if (Math.abs(current - lastTickAngle) > arcSize) {
        soundManager.playTick();
        lastTickAngle = current;
      }

      setCurrentAngle(current);
      drawWheel(current);

      if (progress < 1) {
        animationFrameRef.current = requestAnimationFrame(animate);
      } else {
        setIsSpinning(false);
        soundManager.playSectorStop();

        // Calculate winning sector. Pointer is at TOP (3 * Math.PI / 2 or -Math.PI / 2)
        // Wheel rotated by current angle.
        // Pointer angle relative to wheel origin:
        const normalizedAngle = (2 * Math.PI - (current % (2 * Math.PI))) % (2 * Math.PI);
        // pointer is at top = 1.5 * PI (270 deg)
        const pointerAngle = (3 * Math.PI / 2 + normalizedAngle) % (2 * Math.PI);
        const sectorIndex = Math.floor(pointerAngle / arcSize) % numSectors;

        const chosenSector = WHEEL_SECTORS[sectorIndex];
        onSectorSelected(chosenSector);
      }
    };

    animationFrameRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  return (
    <div className="relative flex flex-col items-center justify-center p-2 sm:p-4">
      {/* Pointer Arrow at TOP */}
      <div className="relative">
        <div 
          className="absolute -top-4 left-1/2 -translate-x-1/2 z-30 w-0 h-0 border-l-[14px] border-l-transparent border-r-[14px] border-r-transparent border-t-[28px] border-t-yellow-400 filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]"
          title="Սլաք"
        />
        
        <div className="rounded-full border-8 border-yellow-500 shadow-2xl bg-indigo-900 overflow-hidden flex items-center justify-center">
          <canvas
            ref={canvasRef}
            width={340}
            height={340}
            className="rounded-full bg-indigo-950 block"
          />
        </div>
      </div>

      {/* Action Button: High-energy Vibrant button */}
      <div className="mt-6 flex flex-col items-center w-full">
        <button
          id="btn-spin-wheel"
          onClick={spinWheel}
          disabled={isSpinning || disabled}
          className={`w-full max-w-sm py-4 sm:py-5 px-6 rounded-2xl font-black text-xl sm:text-2xl tracking-wide uppercase shadow-2xl transition-all duration-150 flex items-center justify-center gap-3 ${
            isSpinning || disabled
              ? 'bg-indigo-950 text-indigo-400 border-2 border-indigo-800 cursor-not-allowed opacity-60'
              : 'bg-gradient-to-r from-red-600 via-rose-500 to-pink-600 hover:from-red-500 hover:to-pink-500 text-white border-b-8 border-red-900 active:border-b-0 active:translate-y-2 hover:brightness-110 shadow-[0_10px_25px_rgba(225,29,72,0.4)] cursor-pointer'
          }`}
        >
          {isSpinning ? (
            <>
              <Sparkles className="w-6 h-6 animate-spin text-yellow-300" />
              <span>ՊՏՏՎՈՒՄ Է...</span>
            </>
          ) : (
            <>
              <Play className="w-6 h-6 fill-current text-yellow-300" />
              <span>ՊՏՏԵՑՆԵԼ ԹԱՓԱՆԻՎԸ</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
