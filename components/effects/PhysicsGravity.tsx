
import React, { useEffect, useRef } from 'react';
import { AnimationConfig } from '../../types';
import { playThud } from '../../utils/sound';

interface Props {
  config: AnimationConfig;
}

interface Body {
  char: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  vAngle: number;
  width: number;
  height: number;
  color: string;
  isResting: boolean;
}

const PhysicsGravity: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const bodiesRef = useRef<Body[]>([]);
  const lastSoundTime = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      if (canvas.parentElement) {
        canvas.width = canvas.parentElement.clientWidth;
        canvas.height = canvas.parentElement.clientHeight;
        initBodies();
      }
    };

    const initBodies = () => {
      const text = config.text || "BOING";
      const fontSize = config.fontSize;
      ctx.font = `bold ${fontSize}px ${config.fontFamily}`;
      
      const newBodies: Body[] = [];
      const startX = (canvas.width - ctx.measureText(text).width) / 2;
      
      let currentX = startX;
      for (let i = 0; i < text.length; i++) {
        const char = text[i];
        const width = ctx.measureText(char).width;
        newBodies.push({
          char,
          x: currentX + width / 2,
          y: -100 - (Math.random() * 200), // Randomize start height for scattered drops
          vx: (Math.random() - 0.5) * 10, // More chaos
          vy: 0,
          angle: (Math.random() - 0.5) * 1,
          vAngle: 0,
          width: width,
          height: fontSize,
          color: config.textColor,
          isResting: false
        });
        currentX += width;
      }
      bodiesRef.current = newBodies;
    };

    resize();
    window.addEventListener('resize', resize);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const gravity = 0.6;
      const friction = 0.99;
      const floorFriction = 0.85;
      const floorBounce = -0.7;

      bodiesRef.current.forEach(b => {
        if (b.isResting) {
            // Wake up if shaken? For now just stay
        }

        // Apply Gravity
        b.vy += gravity;
        
        // Apply Physics
        b.x += b.vx;
        b.y += b.vy;
        b.angle += b.vAngle;
        b.vx *= friction;
        b.vy *= friction;

        // Floor Collision
        if (b.y + b.height/2 > canvas.height) {
          b.y = canvas.height - b.height/2;
          
          // Collision Sound Logic (Patatap Style)
          if (config.soundEnabled && Math.abs(b.vy) > 2) {
             const now = Date.now();
             // Simple throttle to avoid machine gun noise
             if (now - lastSoundTime.current > 30) { 
                 playThud(b.vy);
                 lastSoundTime.current = now;
             }
          }

          b.vy *= floorBounce;
          b.vx *= floorFriction;
          b.vAngle *= floorFriction;
          
          // Spin on bounce
          if (Math.abs(b.vy) > 2) {
             b.vAngle += (Math.random() - 0.5) * 0.2;
          }
          
          // Rest logic
          if (Math.abs(b.vy) < 0.5 && Math.abs(b.y - (canvas.height - b.height/2)) < 1) {
             // b.isResting = true; 
             // Keep them alive for fun re-bouncing
          }
        }

        // Wall Collision
        if (b.x - b.width/2 < 0) {
          b.x = b.width/2;
          b.vx *= -0.8;
          if (config.soundEnabled && Math.abs(b.vx) > 2) playThud(b.vx);
        }
        if (b.x + b.width/2 > canvas.width) {
          b.x = canvas.width - b.width/2;
          b.vx *= -0.8;
          if (config.soundEnabled && Math.abs(b.vx) > 2) playThud(b.vx);
        }

        // Draw
        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.rotate(b.angle);
        ctx.fillStyle = b.color;
        ctx.font = `bold ${config.fontSize}px ${config.fontFamily}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(b.char, 0, 0);
        ctx.restore();
      });
      
      requestAnimationFrame(animate);
    };
    const animId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animId);
    };
  }, [config]);

  return <canvas ref={canvasRef} className="w-full h-full block" />;
};

export default PhysicsGravity;
