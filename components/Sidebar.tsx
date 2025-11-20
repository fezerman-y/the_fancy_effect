
import React, { useState } from 'react';
import { EffectType, AnimationConfig } from '../types';
import { generateCreativeText } from '../services/geminiService';
import { Sparkles, Type, MousePointerClick, Palette, Zap, MonitorPlay, Camera, Volume2, VolumeX, Mic, MicOff, Dices } from 'lucide-react';
import { playRandomFunnySound, playSuccess } from '../utils/sound';

interface Props {
  config: AnimationConfig;
  onChange: (newConfig: AnimationConfig) => void;
  effect: EffectType;
  onEffectChange: (effect: EffectType) => void;
  onStartRecording: () => void;
  isRecording: boolean;
}

const Sidebar: React.FC<Props> = ({ config, onChange, effect, onEffectChange, onStartRecording, isRecording }) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [topic, setTopic] = useState('');

  const playUIFeedback = () => {
      if (config.soundEnabled) {
          playRandomFunnySound();
      }
  };

  const handleGenerate = async () => {
    playUIFeedback();
    if (!topic) return;
    setIsGenerating(true);
    let style = "modern";
    if (effect === EffectType.MATRIX) style = "cyberpunk hacker";
    if (effect === EffectType.NEON) style = "vaporwave aesthetic";
    if (effect === EffectType.GLITCH) style = "dystopian warning";
    if (effect === EffectType.VAPORWAVE) style = "80s retro synthwave";
    if (effect === EffectType.DISCO) style = "funky 70s disco party";
    if (effect === EffectType.PHYSICS) style = "chaotic physics destruction";
    if (effect === EffectType.BOUNCE) style = "bouncing dvd logo meme";
    
    const text = await generateCreativeText(topic, style);
    onChange({ ...config, text });
    setIsGenerating(false);
  };

  const handleRandomize = () => {
    playSuccess();
    const effects = Object.values(EffectType);
    const randomEffect = effects[Math.floor(Math.random() * effects.length)];
    onEffectChange(randomEffect);

    const fonts = [
      "'Luckiest Guy', cursive", 
      "'Bangers', system-ui", 
      "'Fredoka One', system-ui", 
      "'Creepster', system-ui",
      "'Carter One', system-ui",
      "'Permanent Marker', cursive",
      "'Abril Fatface', cursive",
      "'Rye', serif",
      "'Special Elite', monospace",
      "'Rubik Glitch', system-ui", 
      "'Press Start 2P', cursive",
      "'Orbitron', sans-serif",
      "'Monoton', cursive"
    ];
    const patterns = ['none', 'dots', 'grid', 'checker', 'waves'];
    const cursors = ['none', 'fluid', 'elastic', 'sparkle'];
    
    const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
    const randomBg = '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');

    onChange({
      ...config,
      fontFamily: fonts[Math.floor(Math.random() * fonts.length)],
      bgPattern: patterns[Math.floor(Math.random() * patterns.length)] as any,
      cursorMode: cursors[Math.floor(Math.random() * cursors.length)] as any,
      textColor: randomColor,
      bgColor: randomBg,
      fontSize: Math.floor(Math.random() * 100) + 40,
      speed: Math.floor(Math.random() * 15) + 5,
      cameraMode: Math.random() > 0.5,
      soundEnabled: true
    });
  };

  return (
    <div className="w-full md:w-80 bg-fun-yellow border-r-4 border-black h-screen flex flex-col text-black shadow-2xl z-20">
      {/* Header */}
      <div className="p-6 border-b-4 border-black bg-white flex justify-between items-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjIiIGZpbGw9IiMwMDAiLz48L3N2Zz4=')]"></div>
        <div className="relative z-10">
           <h1 className="text-4xl font-comic text-black transform -rotate-2 hover:rotate-2 transition-transform cursor-default">
             <span className="text-fun-pink">Flash</span>Type
           </h1>
           <p className="text-xs font-bold font-mono mt-1 uppercase bg-black text-white inline-block px-2 py-1 -rotate-1">Funny Studio</p>
        </div>
        <button 
          onClick={handleRandomize}
          className="relative z-10 p-3 bg-fun-purple border-2 border-black rounded-xl text-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-[4px] active:shadow-none transition-all"
          title="GO CRAZY!"
        >
          <Dices className="w-6 h-6 animate-spin-slow" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6 scrollbar-thin scrollbar-track-yellow-200 scrollbar-thumb-pink-500">
        
        {/* Content Section */}
        <section className="bg-white p-4 rounded-xl border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transform transition-transform hover:rotate-1">
          <label className="text-lg font-comic uppercase flex items-center gap-2 mb-2">
             <Type className="w-5 h-5" /> Content
          </label>
          <div className="space-y-3">
            <textarea 
              value={config.text}
              onChange={(e) => onChange({...config, text: e.target.value})}
              placeholder="TYPE SOMETHING FUNNY..."
              className="w-full bg-gray-50 border-2 border-black rounded-lg p-3 text-xl font-comic text-black placeholder-gray-400 focus:ring-0 focus:bg-yellow-50 outline-none resize-none h-24 shadow-inner transition-all"
            />
            
            <div className="flex gap-2 items-center">
               <div className="relative flex-1">
                 <input 
                    type="text" 
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="AI Idea (e.g. Pizza)"
                    className="w-full bg-white border-2 border-black rounded-lg px-3 py-2 text-sm font-bold outline-none focus:bg-blue-50"
                  />
                  <Sparkles className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-fun-purple animate-pulse" />
               </div>
               <button 
                  onClick={handleGenerate}
                  disabled={isGenerating}
                  className="bg-fun-blue text-black border-2 border-black px-3 py-2 rounded-lg font-black uppercase text-sm shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-y-[3px] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isGenerating ? '...' : 'AI'}
                </button>
            </div>
          </div>
        </section>

        {/* Effect Selector */}
        <section className="bg-fun-pink p-4 rounded-xl border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
          <label className="text-lg font-comic text-white uppercase flex items-center gap-2 mb-3 drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]">
            <MonitorPlay className="w-5 h-5" /> Choose Style
          </label>
          <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1 custom-scroll">
            {Object.values(EffectType).map((e) => (
              <button
                key={e}
                onClick={() => { onEffectChange(e); playUIFeedback(); }}
                className={`px-2 py-2 rounded-lg text-xs font-black uppercase border-2 border-black transition-all truncate ${
                  effect === e 
                    ? 'bg-white text-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] -translate-y-1' 
                    : 'bg-black text-white opacity-80 hover:opacity-100 hover:bg-gray-800'
                }`}
              >
                {e}
              </button>
            ))}
          </div>
        </section>

        {/* Customization */}
        <section className="bg-fun-green p-4 rounded-xl border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
           <label className="text-lg font-comic text-black uppercase flex items-center gap-2 mb-3">
             <Palette className="w-5 h-5" /> Remix It
           </label>
           
           <div className="space-y-4">
             {/* Colors */}
             <div className="flex gap-2">
                <div className="flex-1 bg-white p-2 rounded-lg border-2 border-black shadow-sm">
                   <label className="text-[10px] font-black uppercase block mb-1">Text</label>
                   <div className="flex items-center gap-2">
                      <input type="color" value={config.textColor} onChange={(e) => onChange({...config, textColor: e.target.value})} className="w-8 h-8 rounded border-2 border-black cursor-pointer" />
                   </div>
                </div>
                <div className="flex-1 bg-white p-2 rounded-lg border-2 border-black shadow-sm">
                   <label className="text-[10px] font-black uppercase block mb-1">Bg</label>
                   <div className="flex items-center gap-2">
                      <input type="color" value={config.bgColor} onChange={(e) => onChange({...config, bgColor: e.target.value})} className="w-8 h-8 rounded border-2 border-black cursor-pointer" />
                   </div>
                </div>
             </div>

             {/* Toggles */}
             <div className="grid grid-cols-3 gap-2">
               {[
                 { key: 'cameraMode', icon: Camera, label: 'Cam', activeColor: 'bg-fun-blue' },
                 { key: 'audioReactive', icon: config.audioReactive ? Mic : MicOff, label: 'Mic', activeColor: 'bg-fun-red' },
                 { key: 'soundEnabled', icon: config.soundEnabled ? Volume2 : VolumeX, label: 'SFX', activeColor: 'bg-fun-purple' },
               ].map((btn) => (
                 <button
                  key={btn.label}
                  // @ts-ignore
                  onClick={() => { onChange({...config, [btn.key]: !config[btn.key]}); playUIFeedback(); }}
                  className={`py-2 rounded-lg border-2 border-black font-black text-[10px] uppercase flex flex-col items-center justify-center gap-1 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-y-[2px] transition-all ${
                    // @ts-ignore
                    config[btn.key] ? `${btn.activeColor} text-white` : 'bg-white text-gray-400'
                  }`}
                 >
                   <btn.icon className="w-4 h-4" />
                   {btn.label}
                 </button>
               ))}
             </div>

             {/* Sliders */}
             <div className="bg-white p-3 rounded-lg border-2 border-black">
                <div className="mb-3">
                   <div className="flex justify-between mb-1">
                      <label className="text-xs font-black uppercase">Size</label>
                      <span className="text-xs font-mono font-bold">{config.fontSize}</span>
                   </div>
                   <input 
                     type="range" min="20" max="200" value={config.fontSize}
                     onChange={(e) => onChange({...config, fontSize: Number(e.target.value)})}
                     className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer border-2 border-black accent-fun-pink"
                   />
                </div>
                <div>
                   <div className="flex justify-between mb-1">
                      <label className="text-xs font-black uppercase">Speed</label>
                      <span className="text-xs font-mono font-bold">{config.speed}</span>
                   </div>
                   <input 
                     type="range" min="1" max="20" value={config.speed}
                     onChange={(e) => onChange({...config, speed: Number(e.target.value)})}
                     className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer border-2 border-black accent-fun-blue"
                   />
                </div>
             </div>
             
             {/* Fonts */}
             <select 
                value={config.fontFamily}
                onChange={(e) => onChange({...config, fontFamily: e.target.value})}
                className="w-full bg-white border-2 border-black rounded-lg px-3 py-2 text-sm font-bold outline-none focus:bg-yellow-50"
              >
                 <optgroup label="Funny & Comic">
                    <option value="'Luckiest Guy', cursive">Luckiest Guy</option>
                    <option value="'Bangers', system-ui">Bangers</option>
                    <option value="'Fredoka One', system-ui">Fredoka</option>
                    <option value="'Carter One', system-ui">Carter One</option>
                    <option value="'Creepster', system-ui">Creepster</option>
                 </optgroup>
                 <optgroup label="Artistic">
                    <option value="'Permanent Marker', cursive">Marker</option>
                    <option value="'Abril Fatface', cursive">Abril</option>
                    <option value="'Lobster', cursive">Lobster</option>
                    <option value="'Rye', serif">Rye</option>
                 </optgroup>
                 <optgroup label="Tech & Retro">
                    <option value="'Press Start 2P', cursive">Pixel</option>
                    <option value="'Rubik Glitch', system-ui">Glitch</option>
                    <option value="'Orbitron', sans-serif">Sci-Fi</option>
                 </optgroup>
              </select>
           </div>
        </section>
        
        {/* Cursor */}
        <section className="bg-fun-blue p-4 rounded-xl border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
           <label className="text-lg font-comic text-black uppercase flex items-center gap-2 mb-2">
             <MousePointerClick className="w-5 h-5" /> Mouse Fun
           </label>
           <div className="grid grid-cols-2 gap-2">
              {['none', 'fluid', 'elastic', 'sparkle'].map((style) => (
                 <button
                  key={style}
                  onClick={() => { onChange({...config, cursorMode: style as any}); playUIFeedback(); }}
                  className={`px-1 py-2 rounded-lg border-2 border-black font-black text-xs capitalize shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-y-[2px] transition-all ${
                     config.cursorMode === style 
                     ? 'bg-white text-black' 
                     : 'bg-fun-blue/50 text-black/50 hover:bg-white/50'
                  }`}
                 >
                   {style}
                 </button>
              ))}
           </div>
        </section>

      </div>

      {/* Record Button */}
      <div className="p-6 border-t-4 border-black bg-white">
        <button
          onClick={onStartRecording}
          disabled={isRecording}
          className={`w-full flex items-center justify-center gap-2 py-4 rounded-xl font-black text-xl uppercase tracking-widest transition-all border-4 border-black ${
            isRecording 
            ? 'bg-red-100 text-red-500 animate-pulse cursor-not-allowed shadow-none' 
            : 'bg-fun-red text-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[2px] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-y-[6px] active:shadow-none'
          }`}
        >
          <div className={`w-4 h-4 rounded-full border-2 border-black ${isRecording ? 'bg-red-500' : 'bg-white'}`} />
          {isRecording ? 'Recording...' : 'REC'}
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
