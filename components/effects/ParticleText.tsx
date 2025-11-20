import React, { useEffect, useRef } from 'react';
import { AnimationConfig } from '../../types';

interface Props {
  config: AnimationConfig;
}

interface Particle {
  x: number;
  y: number;
  originX: number;
  originY: number;
  color: string;
  size: number;
  vx: number;
  vy: number;
  force: number;
  angle: number;
  distance: number;
  friction: number;
  ease: number;
}

const ParticleText: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    
    // Mouse interaction
    let mouse = { x: 0, y: 0, radius: 100 };
    const handleMouseMove = (e: MouseEvent) => {
        const rect = canvas.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
    }
    canvas.addEventListener('mousemove', handleMouseMove);


    const resizeCanvas = () => {
      if (canvas.parentElement) {
        canvas.width = canvas.parentElement.clientWidth;
        canvas.height = canvas.parentElement.clientHeight;
        initParticles();
      }
    };

    const initParticles = () => {
        particles = [];
        // Draw text first to get pixel data
        ctx.fillStyle = config.textColor;
        ctx.font = `${config.fontSize}px ${config.fontFamily}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        
        const text = config.text || "PARTICLES";
        
        // Clear and draw text
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillText(text, canvas.width / 2, canvas.height / 2);

        // Analyze pixels
        // Performance optimization: scan with gaps
        const gap = 4; 
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;

        for (let y = 0; y < canvas.height; y += gap) {
            for (let x = 0; x < canvas.width; x += gap) {
                const index = (y * canvas.width + x) * 4;
                const alpha = data[index + 3];
                
                if (alpha > 128) {
                    const r = data[index];
                    const g = data[index + 1];
                    const b = data[index + 2];
                    const color = `rgb(${r},${g},${b})`;
                    
                    particles.push({
                        x: Math.random() * canvas.width, // Start random
                        y: Math.random() * canvas.height,
                        originX: x,
                        originY: y,
                        color: color,
                        size: Math.random() * 2 + 1,
                        vx: 0,
                        vy: 0,
                        force: 0,
                        angle: 0,
                        distance: 0,
                        friction: 0.90, // Higher = slower stop
                        ease: 0.15 * (config.speed / 5) // Affected by speed config
                    });
                }
            }
        }
    };

    const animate = () => {
        ctx.fillStyle = config.bgColor;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            
            // Physics: Interaction with mouse
            const dx = mouse.x - p.x;
            const dy = mouse.y - p.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            const forceDirectionX = dx / distance;
            const forceDirectionY = dy / distance;
            const maxDistance = mouse.radius;
            
            // Repel force
            let force = 0;
            if (distance < maxDistance) {
                force = (maxDistance - distance) / maxDistance;
            }
            
            const directionX = forceDirectionX * force * 40; // Strength of push
            const directionY = forceDirectionY * force * 40;

            p.vx -= directionX;
            p.vy -= directionY;

            // Return to origin
            p.vx += (p.originX - p.x) * p.ease;
            p.vy += (p.originY - p.y) * p.ease;

            p.x += p.vx;
            p.y += p.vy;
            
            p.vx *= p.friction;
            p.vy *= p.friction;

            // Draw
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
        }
        animationFrameId = requestAnimationFrame(animate);
    };

    // Init
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    animate();

    return () => {
        window.removeEventListener('resize', resizeCanvas);
        canvas.removeEventListener('mousemove', handleMouseMove);
        cancelAnimationFrame(animationFrameId);
    };
  }, [config]);

  return <canvas ref={canvasRef} className="w-full h-full block cursor-crosshair" />;
};

export default ParticleText;
