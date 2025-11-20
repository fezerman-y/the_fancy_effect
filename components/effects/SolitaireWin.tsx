
import React, { useEffect, useRef } from 'react';
import { AnimationConfig } from '../../types';
import { playBoing } from '../../utils/sound';

interface Props {
  config: AnimationConfig;
}

interface Trail {
  x: number;
  y: number;
  color: string;
  text: string;
}

const SolitaireWin: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const trailsRef = useRef<Trail[]>([]);
  
  const state = useRef({
    x: 100,
    y: 100,
    vx: 5,
    vy: 0,
    gravity: 0.5,
    bounce: -0.85,
    color: config.textColor
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      if (canvas.parentElement) {
        canvas.width = canvas.parentElement.clientWidth;
        canvas.height = canvas.parentElement.clientHeight;
        // Clear trails on resize to avoid weird scaling artifacts
        trailsRef.current = [];
      }
    };
    resize();
    window.addEventListener('resize', resize);

    const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#00ffff', '#ff00ff', '#ffffff'];
    let animId: number;

    const draw = () => {
      // Do NOT clearRect to keep trails? 
      // Actually, real solitaire draws over previous. 
      // But we need to handle transparent backgrounds if we want patterns.
      // So we redraw the whole trail history. Limit to last 200 to save perf.
      
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Physics
      const s = state.current;
      s.vy += s.gravity;
      s.x += s.vx * (config.speed / 10);
      s.y += s.vy * (config.speed / 10);

      // Floor Bounce
      if (s.y > canvas.height - config.fontSize) {
        s.y = canvas.height - config.fontSize;
        s.vy *= s.bounce;
        // Change color
        s.color = colors[Math.floor(Math.random() * colors.length)];
        if (Math.abs(s.vy) > 2 && config.soundEnabled) playBoing();
      }

      // Wall Bounce
      if (s.x > canvas.width - config.fontSize || s.x < 0) {
        s.vx *= -1;
      }

      // Add to trail
      if (Math.abs(s.vx) > 0.1 || Math.abs(s.vy) > 0.1) {
        trailsRef.current.push({
            x: s.x,
            y: s.y,
            color: s.color,
            text: config.text || "WIN"
        });
        if (trailsRef.current.length > 300) trailsRef.current.shift();
      }

      // Draw Trails
      ctx.font = `bold ${config.fontSize}px ${config.fontFamily}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';

      trailsRef.current.forEach(t => {
        ctx.fillStyle = t.color;
        ctx.fillText(t.text, t.x, t.y);
        // Add a slight border to separate overlapping text
        ctx.strokeStyle = 'rgba(0,0,0,0.2)';
        ctx.lineWidth = 1;
        ctx.strokeText(t.text, t.x, t.y);
      });

      // Draw Current
      ctx.fillStyle = s.color;
      ctx.fillText(config.text || "WIN", s.x, s.y);

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animId);
    };
  }, [config]);

  return <canvas ref={canvasRef} className="w-full h-full block" />;
};

export default SolitaireWin;
