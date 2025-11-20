import React, { useEffect, useRef } from 'react';

const MouseTrail: React.FC<{ color: string }> = ({ color }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const points = useRef<{x: number, y: number, age: number}[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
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
        points.current.push({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
            age: 0
        });
    };
    // Attach to window to catch moves even if overlay is pointer-events-none
    window.addEventListener('mousemove', handleMove);

    const animate = () => {
        if (!ctx) return;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Update points
        points.current.forEach(p => p.age++);
        points.current = points.current.filter(p => p.age < 20);

        // Draw line
        if (points.current.length > 1) {
            ctx.beginPath();
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            
            for (let i = 0; i < points.current.length - 1; i++) {
                const p1 = points.current[i];
                const p2 = points.current[i+1];
                
                ctx.beginPath();
                ctx.moveTo(p1.x, p1.y);
                ctx.lineTo(p2.x, p2.y);
                
                // Fade out based on age
                const opacity = 1 - (p1.age / 20);
                ctx.lineWidth = (1 - (p1.age / 20)) * 10;
                ctx.strokeStyle = `${color}${Math.floor(opacity * 255).toString(16).padStart(2, '0')}`;
                ctx.stroke();
            }
        }
        requestAnimationFrame(animate);
    };
    const animId = requestAnimationFrame(animate);

    return () => {
        window.removeEventListener('resize', resize);
        window.removeEventListener('mousemove', handleMove);
        cancelAnimationFrame(animId);
    };
  }, [color]);

  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-50" />;
};

export default MouseTrail;