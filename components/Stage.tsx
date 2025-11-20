
import React, { useState, useRef, useEffect } from 'react';
import { EffectType, AnimationConfig } from '../types';
import MatrixRain from './effects/MatrixRain';
import GlitchText from './effects/GlitchText';
import NeonSign from './effects/NeonSign';
import Typewriter from './effects/Typewriter';
import ParticleText from './effects/ParticleText';
import KineticText from './effects/KineticText';
import Vaporwave from './effects/Vaporwave';
import Spotlight from './effects/Spotlight';
import DiscoParty from './effects/DiscoParty';
import PhysicsGravity from './effects/PhysicsGravity';
import JellyBounce from './effects/JellyBounce';
import EmojiRain from './effects/EmojiRain';
import PopArt from './effects/PopArt';
import BounceRoom from './effects/BounceRoom';
import RainbowWave from './effects/RainbowWave';
import SolitaireWin from './effects/SolitaireWin';
import SpiralTrip from './effects/SpiralTrip';
import FunnyCursor from './effects/FunnyCursor';
import { playRandomFunnySound } from '../utils/sound';

interface Props {
  effect: EffectType;
  config: AnimationConfig;
}

const Stage: React.FC<Props> = ({ effect, config }) => {
  const stageRef = useRef<HTMLDivElement>(null);
  
  // Physics state for camera
  const cam = useRef({ 
      x: 0, y: 0, 
      vx: 0, vy: 0,
      rotateX: 0, rotateY: 0,
      vRotateX: 0, vRotateY: 0,
      scale: 1,
      baseScale: 1
  });
  const target = useRef({ x: 0, y: 0 });
  const [transformStyle, setTransformStyle] = useState('');

  // Audio Context State
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const dataArrayRef = useRef<Uint8Array | null>(null);
  const volumeRef = useRef(0);

  // Init Microphone for Audio Reactive Mode
  useEffect(() => {
    if (config.audioReactive) {
      const initMic = async () => {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
          const analyser = audioCtx.createAnalyser();
          const source = audioCtx.createMediaStreamSource(stream);
          
          analyser.fftSize = 64;
          source.connect(analyser);
          
          audioContextRef.current = audioCtx;
          analyserRef.current = analyser;
          dataArrayRef.current = new Uint8Array(analyser.frequencyBinCount);
        } catch (err) {
          console.error("Mic permission denied or error", err);
        }
      };
      initMic();
    } else {
      // Cleanup mic
      if (audioContextRef.current) {
        audioContextRef.current.close();
        audioContextRef.current = null;
        analyserRef.current = null;
      }
    }
  }, [config.audioReactive]);

  // Smooth camera loop with Spring Physics + Audio
  useEffect(() => {
    let animId: number;

    const animateCamera = () => {
      // Audio Processing
      let audioScaleBoost = 0;
      if (config.audioReactive && analyserRef.current && dataArrayRef.current) {
         analyserRef.current.getByteFrequencyData(dataArrayRef.current);
         const avg = dataArrayRef.current.reduce((a, b) => a + b, 0) / dataArrayRef.current.length;
         // Normalize 0-255 to 0-1
         const vol = avg / 128; 
         // Smooth volume
         volumeRef.current += (vol - volumeRef.current) * 0.1;
         audioScaleBoost = volumeRef.current * 0.8; // Max 0.8 extra scale
      }

      if (config.cameraMode) {
        // Spring config
        const tension = 0.05;
        const friction = 0.85;
        
        // Distance to target
        const dx = target.current.x - cam.current.x;
        const dy = target.current.y - cam.current.y;

        // Apply forces (Spring acceleration)
        cam.current.vx += dx * tension;
        cam.current.vy += dy * tension;

        // Apply friction
        cam.current.vx *= friction;
        cam.current.vy *= friction;

        // Update pos
        cam.current.x += cam.current.vx;
        cam.current.y += cam.current.vy;
        
        // Rotation Physics (Tilt)
        const maxTilt = 20; 
        const targetRY = (cam.current.x / 400) * maxTilt;
        const targetRX = -(cam.current.y / 400) * maxTilt;
        
        cam.current.vRotateY += (targetRY - cam.current.rotateY) * tension;
        cam.current.vRotateX += (targetRX - cam.current.rotateX) * tension;
        
        cam.current.vRotateY *= friction;
        cam.current.vRotateX *= friction;
        
        cam.current.rotateY += cam.current.vRotateY;
        cam.current.rotateX += cam.current.vRotateX;

        // Dynamic Zoom (Movement + Audio)
        const speed = Math.sqrt(cam.current.vx**2 + cam.current.vy**2);
        const targetScale = 1.3 - Math.min(speed * 0.01, 0.4) + audioScaleBoost;
        
        cam.current.baseScale += (targetScale - cam.current.baseScale) * 0.05;
        cam.current.scale = cam.current.baseScale;

        setTransformStyle(
          `perspective(1000px) scale(${cam.current.scale}) translate(${cam.current.x}px, ${cam.current.y}px) rotateX(${cam.current.rotateX}deg) rotateY(${cam.current.rotateY}deg)`
        );
      } else {
        // Even if camera mode is off, allow Audio Scaling if enabled
        if (config.audioReactive && audioScaleBoost > 0.01) {
           setTransformStyle(`scale(${1 + audioScaleBoost})`);
        } else {
           if (transformStyle !== 'none') setTransformStyle('none');
        }
      }
      animId = requestAnimationFrame(animateCamera);
    };
    
    animId = requestAnimationFrame(animateCamera);
    return () => cancelAnimationFrame(animId);
  }, [config.cameraMode, config.audioReactive, transformStyle]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    target.current.x = (centerX - mouseX) * 0.6;
    target.current.y = (centerY - mouseY) * 0.6;
  };

  const handleMouseDown = () => {
      if (config.soundEnabled) {
          playRandomFunnySound();
      }
      cam.current.vy -= 20; 
  };

  const renderEffect = () => {
    switch (effect) {
      case EffectType.MATRIX: return <MatrixRain config={config} />;
      case EffectType.GLITCH: return <GlitchText config={config} />;
      case EffectType.NEON: return <NeonSign config={config} />;
      case EffectType.TYPEWRITER: return <Typewriter config={config} />;
      case EffectType.PARTICLES: return <ParticleText config={config} />;
      case EffectType.KINETIC: return <KineticText config={config} />;
      case EffectType.VAPORWAVE: return <Vaporwave config={config} />;
      case EffectType.SPOTLIGHT: return <Spotlight config={config} />;
      case EffectType.DISCO: return <DiscoParty config={config} />;
      case EffectType.PHYSICS: return <PhysicsGravity config={config} />;
      case EffectType.JELLY: return <JellyBounce config={config} />;
      case EffectType.EMOJI: return <EmojiRain config={config} />;
      case EffectType.POPART: return <PopArt config={config} />;
      case EffectType.BOUNCE: return <BounceRoom config={config} />;
      case EffectType.WAVE: return <RainbowWave config={config} />;
      case EffectType.SOLITAIRE: return <SolitaireWin config={config} />;
      case EffectType.SPIRAL: return <SpiralTrip config={config} />;
      default: return <GlitchText config={config} />;
    }
  };

  // Background Pattern Logic
  const getBackgroundPattern = () => {
    const color = config.textColor + '15';
    const solid = config.bgColor;
    
    const baseStyle: React.CSSProperties = {
        backgroundColor: solid,
        backgroundSize: '40px 40px',
        animation: 'bg-scroll 20s linear infinite' 
    };

    switch (config.bgPattern) {
      case 'dots':
        return {
          ...baseStyle,
          backgroundImage: `radial-gradient(${color} 2px, transparent 2px)`,
        };
      case 'grid':
        return {
          ...baseStyle,
          backgroundImage: `linear-gradient(${color} 1px, transparent 1px), linear-gradient(90deg, ${color} 1px, transparent 1px)`,
        };
      case 'checker':
        return {
          ...baseStyle,
          backgroundImage: `linear-gradient(45deg, ${color} 25%, transparent 25%), linear-gradient(-45deg, ${color} 25%, transparent 25%), linear-gradient(45deg, transparent 75%, ${color} 75%), linear-gradient(-45deg, transparent 75%, ${color} 75%)`,
          backgroundPosition: '0 0, 0 20px, 20px -20px, -20px 0px'
        };
        case 'waves':
        return {
          ...baseStyle,
          backgroundImage: `repeating-radial-gradient(circle at 0 0, transparent 0, ${solid} 20px), repeating-linear-gradient(${color}, ${color})`,
          backgroundSize: '20px 20px'
        };
      default:
        return { backgroundColor: solid };
    }
  };

  return (
    <div 
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseDown={handleMouseDown}
      className="w-full h-full relative overflow-hidden shadow-inner stage-container transition-colors duration-500 cursor-none"
      style={{
        ...getBackgroundPattern(),
      }}
    >
      <div 
        className="w-full h-full will-change-transform origin-center"
        style={{ transform: transformStyle }}
      >
          {renderEffect()}
      </div>
      
      <FunnyCursor config={config} />
      
      <div className="absolute bottom-6 right-6 pointer-events-none select-none mix-blend-difference z-40">
        <div className="text-[10px] tracking-[0.3em] font-black text-white/30 uppercase border-l-2 border-white/20 pl-3">
          FLASHTYPE STUDIO
        </div>
      </div>
    </div>
  );
};

export default Stage;
