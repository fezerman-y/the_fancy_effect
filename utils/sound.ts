
// Web Audio API Context
let audioCtx: AudioContext | null = null;
let masterGain: GainNode | null = null;

const initAudio = () => {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = 0.3; // Master volume
    masterGain.connect(audioCtx.destination);
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return { ctx: audioCtx, master: masterGain };
};

// --- Sound Design Primitives ---

// 1. The Classic "Mario" Jump
export const playJump = () => {
  const { ctx, master } = initAudio();
  if (!ctx || !master) return;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'square';
  osc.frequency.setValueAtTime(150, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(600, ctx.currentTime + 0.2);

  gain.gain.setValueAtTime(0.2, ctx.currentTime);
  gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.2);

  osc.connect(gain);
  gain.connect(master);

  osc.start();
  osc.stop(ctx.currentTime + 0.2);
};

// 2. The Satisfying "Coin" Collect
export const playCoin = () => {
  const { ctx, master } = initAudio();
  if (!ctx || !master) return;

  const t = ctx.currentTime;
  
  // Note 1: B5
  const osc1 = ctx.createOscillator();
  const gain1 = ctx.createGain();
  osc1.type = 'square';
  osc1.frequency.setValueAtTime(988, t);
  gain1.gain.setValueAtTime(0.1, t);
  gain1.gain.exponentialRampToValueAtTime(0.01, t + 0.1);
  osc1.connect(gain1);
  gain1.connect(master);
  osc1.start();
  osc1.stop(t + 0.1);

  // Note 2: E6 (The "Ding")
  setTimeout(() => {
      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      osc2.type = 'square';
      osc2.frequency.setValueAtTime(1319, ctx.currentTime);
      gain2.gain.setValueAtTime(0.1, ctx.currentTime);
      gain2.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
      osc2.connect(gain2);
      gain2.connect(master);
      osc2.start();
      osc2.stop(ctx.currentTime + 0.4);
  }, 80);
};

// 3. Cartoon "Squish" / Wet Sound
export const playSquish = () => {
  const { ctx, master } = initAudio();
  if (!ctx || !master) return;

  const t = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const filter = ctx.createBiquadFilter();

  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(400, t);
  osc.frequency.linearRampToValueAtTime(100, t + 0.2);

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(1000, t);
  filter.frequency.exponentialRampToValueAtTime(100, t + 0.2);
  filter.Q.value = 10; // Resonant squish

  gain.gain.setValueAtTime(0.2, t);
  gain.gain.linearRampToValueAtTime(0, t + 0.2);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(master);

  osc.start();
  osc.stop(t + 0.2);
};

// 4. Retro Laser / Zap
export const playZap = () => {
  const { ctx, master } = initAudio();
  if (!ctx || !master) return;

  const t = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(880, t);
  osc.frequency.exponentialRampToValueAtTime(110, t + 0.15);

  gain.gain.setValueAtTime(0.2, t);
  gain.gain.exponentialRampToValueAtTime(0.01, t + 0.15);

  osc.connect(gain);
  gain.connect(master);

  osc.start();
  osc.stop(t + 0.15);
};

// 5. Physics Thud (Collision)
export const playThud = (velocity: number = 1) => {
  const { ctx, master } = initAudio();
  if (!ctx || !master) return;

  const vol = Math.min(Math.abs(velocity) * 0.05, 0.3);
  if (vol < 0.01) return;

  const t = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(100, t);
  osc.frequency.exponentialRampToValueAtTime(20, t + 0.1);

  gain.gain.setValueAtTime(vol, t);
  gain.gain.exponentialRampToValueAtTime(0.001, t + 0.1);

  osc.connect(gain);
  gain.connect(master);

  osc.start();
  osc.stop(t + 0.1);
};

// 6. Cartoon Slide Whistle (Movement)
export const playSlide = (speed: number) => {
    const { ctx, master } = initAudio();
    if (!ctx || !master) return;
    
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = 'triangle';
    const pitch = 200 + Math.min(speed * 5, 800);
    osc.frequency.setValueAtTime(pitch, t);
    osc.frequency.linearRampToValueAtTime(pitch + 100, t + 0.1);

    gain.gain.setValueAtTime(0.05, t);
    gain.gain.linearRampToValueAtTime(0, t + 0.1);

    osc.connect(gain);
    gain.connect(master);

    osc.start();
    osc.stop(t + 0.1);
};

// 7. Plop (Water Drop)
export const playPlop = () => {
  const { ctx, master } = initAudio();
  if (!ctx || !master) return;

  const t = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(800, t);
  osc.frequency.exponentialRampToValueAtTime(300, t + 0.1);

  gain.gain.setValueAtTime(0.3, t);
  gain.gain.linearRampToValueAtTime(0, t + 0.1);

  osc.connect(gain);
  gain.connect(master);

  osc.start();
  osc.stop(t + 0.1);
};

// 8. Magic Chime
export const playMagic = () => {
  const { ctx, master } = initAudio();
  if (!ctx || !master) return;

  const t = ctx.currentTime;
  const frequencies = [1000, 1500, 2000, 2500];
  
  frequencies.forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, t + i * 0.05);
    gain.gain.setValueAtTime(0.05, t + i * 0.05);
    gain.gain.linearRampToValueAtTime(0, t + i * 0.05 + 0.3);
    osc.connect(gain);
    gain.connect(master);
    osc.start(t + i * 0.05);
    osc.stop(t + i * 0.05 + 0.3);
  });
};

// 9. Success Chime
export const playSuccess = () => {
  const { ctx, master } = initAudio();
  if (!ctx || !master) return;

  const t = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(440, t);
  osc.frequency.linearRampToValueAtTime(880, t + 0.1);
  
  gain.gain.setValueAtTime(0.2, t);
  gain.gain.exponentialRampToValueAtTime(0.01, t + 0.4);
  
  osc.connect(gain);
  gain.connect(master);
  osc.start();
  osc.stop(t + 0.4);
};

// 10. 8-Bit Explosion (White Noise)
export const playExplosion = () => {
  const { ctx, master } = initAudio();
  if (!ctx || !master) return;

  const bufferSize = ctx.sampleRate * 0.5; // 0.5 seconds
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;
  
  const gain = ctx.createGain();
  const t = ctx.currentTime;
  gain.gain.setValueAtTime(0.5, t);
  gain.gain.exponentialRampToValueAtTime(0.01, t + 0.3);
  
  noise.connect(gain);
  gain.connect(master);
  noise.start();
};

// Random Funny Sound Selector
export const playRandomFunnySound = () => {
    const sounds = [playJump, playCoin, playSquish, playZap, playPlop, playMagic, playExplosion];
    const randomSound = sounds[Math.floor(Math.random() * sounds.length)];
    randomSound();
};

export const playBoing = playJump;
