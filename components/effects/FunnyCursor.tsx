
import React, { useEffect, useRef } from 'react';
import { AnimationConfig } from '../../types';
import { playSlide } from '../../utils/sound';

interface Props {
  config: AnimationConfig;
}

interface Point {
  x: number;
  y: number;
  age: number;
}

const FunnyCursor: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // Store history of points for trails
  const pointsRef = useRef<Point[]>([]);
  // Mouse position reference for physics
  const mouseRef = useRef({ x: 0, y: 0, vx: 0, vy: 0, lastX: 0, lastY: 0 });
  const lastSoundRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      if (canvas.parentElement) {
        canvas.width = canvas.parentElement.clientWidth;
        canvas.height = canvas.parentElement.clientHeight;
      }
    };
    resize();
    window.addEventListener('resize', resize);

    const handleMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      // Physics calc
      const dx = x - mouseRef.current.lastX;
      const dy = y - mouseRef.current.lastY;
      
      // Update velocity with some smoothing
      mouseRef.current.vx = dx;
      mouseRef.current.vy = dy;
      
      mouseRef.current.lastX = x;
      mouseRef.current.lastY = y;
      mouseRef.current.x = x;
      mouseRef.current.y = y;

      // Sound Trigger on fast movement (Cartoon Slide)
      const speed = Math.sqrt(dx*dx + dy*dy);
      const now = Date.now();
      if (config.soundEnabled && speed > 50 && now - lastSoundRef.current > 150) {
        playSlide(speed);
        lastSoundRef.current = now;
      }

      if (config.cursorMode !== 'none') {
         pointsRef.current.push({ x, y, age: 0 });
      }
    };

    // Use window listener to capture even if cursor moves fast
    window.addEventListener('mousemove', handleMove);

    const draw = () => {
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const mode = config.cursorMode;

      // 1. Draw the "Squishy Head" (Since default cursor is hidden)
      // Squash and stretch based on velocity
      const velocity = Math.sqrt(mouseRef.current.vx**2 + mouseRef.current.vy**2);
      const angle = Math.atan2(mouseRef.current.vy, mouseRef.current.vx);
      const maxStretch = 2.0;
      // Clamp stretch
      const stretch = Math.min(Math.max(1 + velocity / 50, 1), maxStretch); 
      const squash = 1 / stretch; // Maintain volume-ish
      
      ctx.save();
      ctx.translate(mouseRef.current.x, mouseRef.current.y);
      ctx.rotate(angle);
      
      // Visual Style for the Cursor Head
      ctx.fillStyle = config.textColor;
      ctx.shadowColor = config.textColor;
      ctx.shadowBlur = 15;
      
      ctx.beginPath();
      // Draw ellipse
      ctx.ellipse(0, 0, 10 * stretch, 10 * squash, 0, 0, Math.PI * 2);
      ctx.fill();
      
      // Add a white "eye" or glint for extra cuteness
      ctx.fillStyle = 'white';
      ctx.shadowBlur = 0;
      ctx.beginPath();
      ctx.arc(3, -2, 3 * squash, 0, Math.PI*2);
      ctx.fill();

      ctx.restore();


      // 2. Draw Trails
      if (mode === 'none') {
         requestAnimationFrame(draw);
         return;
      }

      // Age points
      for (let i = pointsRef.current.length - 1; i >= 0; i--) {
        pointsRef.current[i].age++;
        if (pointsRef.current[i].age > 30) { // Short trail
          pointsRef.current.splice(i, 1);
        }
      }

      if (mode === 'fluid') {
        // FLUID: Smooth quadratic curves with varying width based on age
        if (pointsRef.current.length > 1) {
           ctx.beginPath();
           ctx.lineCap = 'round';
           ctx.lineJoin = 'round';
           
           // Draw segments
           for (let i = 0; i < pointsRef.current.length - 1; i++) {
             const p1 = pointsRef.current[i];
             const p2 = pointsRef.current[i+1];
             
             if (i === 0) ctx.moveTo(p1.x, p1.y);
             
             const midX = (p1.x + p2.x) / 2;
             const midY = (p1.y + p2.y) / 2;
             ctx.quadraticCurveTo(midX, midY, p2.x, p2.y);
           }
           
           ctx.lineWidth = 8; 
           ctx.strokeStyle = config.textColor;
           // Fade out tail
           const gradient = ctx.createLinearGradient(
               pointsRef.current[0].x, pointsRef.current[0].y,
               pointsRef.current[pointsRef.current.length-1].x, pointsRef.current[pointsRef.current.length-1].y
           );
           gradient.addColorStop(0, config.textColor); // Newest
           gradient.addColorStop(1, 'transparent');    // Oldest
           ctx.strokeStyle = gradient;
           
           ctx.stroke();
        }
      } 
      else if (mode === 'elastic') {
        if (pointsRef.current.length > 1) {
            ctx.beginPath();
            for (let i = 0; i < pointsRef.current.length - 1; i++) {
                const p = pointsRef.current[i];
                // Add some sine wave wobble based on age
                const wobble = Math.sin(p.age * 0.8 + Date.now() / 100) * 5; 
                if (i === 0) ctx.moveTo(p.x, p.y);
                else ctx.lineTo(p.x + wobble, p.y + wobble);
            }
            ctx.strokeStyle = config.textColor;
            ctx.lineWidth = 4;
            ctx.stroke();
        }
      }
      else if (mode === 'sparkle') {
         pointsRef.current.forEach(p => {
             const size = (Math.random() * 6 + 2) * (1 - p.age/30);
             ctx.fillStyle = Math.random() > 0.5 ? '#ffffff' : config.textColor;
             ctx.globalAlpha = 1 - p.age/30;
             // Random scatter
             const scatterX = (Math.random() - 0.5) * p.age * 2;
             const scatterY = (Math.random() - 0.5) * p.age * 2;
             
             ctx.beginPath();
             ctx.rect(p.x + scatterX, p.y + scatterY, size, size);
             ctx.fill();
         });
         ctx.globalAlpha = 1;
      }

      requestAnimationFrame(draw);
    };

    const animId = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMove);
      cancelAnimationFrame(animId);
    };
  }, [config.cursorMode, config.textColor, config.soundEnabled]);

  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-50 mix-blend-screen" />;
};

export default FunnyCursor;
