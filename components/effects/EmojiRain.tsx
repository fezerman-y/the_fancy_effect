
import React, { useEffect, useRef } from 'react';
import { AnimationConfig } from '../../types';

interface Props {
  config: AnimationConfig;
}

const EmojiRain: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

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

    const emojis = ['😀', '🤣', '🤡', '👻', '💩', '👽', '🦄', '🍌', '💣', '💎', '🎉', '🍕'];
    const drops: any[] = [];
    const dropCount = 50;

    for (let i = 0; i < dropCount; i++) {
      drops.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height - canvas.height,
        vy: Math.random() * 5 + 2,
        emoji: emojis[Math.floor(Math.random() * emojis.length)],
        size: Math.random() * 30 + 20,
        angle: Math.random() * 360,
        spin: (Math.random() - 0.5) * 0.1
      });
    }

    let animationId: number;

    const draw = () => {
      // Clear
      ctx.fillStyle = config.bgColor;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Update and Draw Drops
      drops.forEach(drop => {
        drop.y += drop.vy * (config.speed / 10);
        drop.angle += drop.spin;

        if (drop.y > canvas.height) {
          drop.y = -50;
          drop.x = Math.random() * canvas.width;
        }

        ctx.save();
        ctx.translate(drop.x, drop.y);
        ctx.rotate(drop.angle);
        ctx.font = `${drop.size}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(drop.emoji, 0, 0);
        ctx.restore();
      });

      // Draw Main Text on Top
      ctx.fillStyle = config.textColor;
      ctx.font = `bold ${config.fontSize}px ${config.fontFamily}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowColor = 'rgba(0,0,0,0.5)';
      ctx.shadowBlur = 20;
      ctx.fillText(config.text || "LOL", canvas.width / 2, canvas.height / 2);

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationId);
    };
  }, [config]);

  return <canvas ref={canvasRef} className="w-full h-full block" />;
};

export default EmojiRain;
