
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Stage from './components/Stage';
import { EffectType, AnimationConfig } from './types';
import { Maximize, Minimize } from 'lucide-react';

const App: React.FC = () => {
  const [effect, setEffect] = useState<EffectType>(EffectType.BOUNCE);
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [isRecording, setIsRecording] = useState(false);
  
  const [config, setConfig] = useState<AnimationConfig>({
    text: 'BOUNCE',
    textColor: '#ff00ff',
    bgColor: '#1a0b2e',
    bgPattern: 'dots',
    fontSize: 100,
    speed: 12,
    fontFamily: "'Luckiest Guy', cursive",
    cursorMode: 'fluid',
    cameraMode: true,
    soundEnabled: true,
    audioReactive: false
  });

  const startRecording = async () => {
    try {
      setIsRecording(true);
      let stream: MediaStream | null = null;

      // Strategy 1: Try Browser Display Media (Screen Share)
      try {
        stream = await navigator.mediaDevices.getDisplayMedia({
          video: { displaySurface: 'browser' } as any,
          audio: false
        });
      } catch (err) {
        console.warn("getDisplayMedia failed or blocked. Attempting fallback strategy.", err);
      }

      // Strategy 2: Fallback to Canvas Capture (Guaranteed for Canvas effects)
      if (!stream) {
        const canvasElement = document.querySelector('.stage-container canvas');
        if (canvasElement && (canvasElement instanceof HTMLCanvasElement)) {
          // @ts-ignore
          stream = canvasElement.captureStream(60); // 60fps capture
          console.log("Using Canvas Capture fallback");
        }
      }

      // Strategy 3: If still no stream
      if (!stream) {
        alert("Recording failed: Browser permissions blocked screen access and no active canvas found.\n\nPlease use your system's screen recorder (Windows: Win+Alt+R, Mac: Cmd+Shift+5).");
        setIsRecording(false);
        return;
      }
      
      const mediaRecorder = new MediaRecorder(stream, {
        mimeType: 'video/webm;codecs=vp9'
      });
      
      const chunks: BlobPart[] = [];
      
      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunks.push(e.data);
      };
      
      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'video/webm' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `flashtype-${effect.toLowerCase()}-${Date.now()}.webm`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        setIsRecording(false);
        
        // Stop tracks
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
        }
      };
      
      mediaRecorder.start();

      // If using getDisplayMedia, users might click "Stop sharing" in the browser UI
      if (stream.getVideoTracks()[0]) {
          stream.getVideoTracks()[0].onended = () => {
            if (mediaRecorder.state !== 'inactive') {
              mediaRecorder.stop();
            }
          };
      }

    } catch (err) {
      console.error("Error initializing recorder:", err);
      alert("Could not start recording. Please try an external screen recorder.");
      setIsRecording(false);
    }
  };

  return (
    <div 
      className="flex w-full h-screen overflow-hidden font-sans"
      style={{ 
          backgroundColor: '#4FC3F7', // Fun Blue
          backgroundImage: 'radial-gradient(white 20%, transparent 20%)',
          backgroundSize: '30px 30px'
      }}
    >
      {/* Sidebar Toggle (Mobile/Collapse) */}
      <div className={`fixed left-0 top-0 bottom-0 z-50 transition-transform duration-300 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:-translate-x-80'}`}>
         <Sidebar 
            config={config} 
            onChange={setConfig} 
            effect={effect} 
            onEffectChange={setEffect}
            onStartRecording={startRecording}
            isRecording={isRecording}
         />
      </div>
      
      {/* Toggle Button */}
      <button 
        onClick={() => setSidebarOpen(!isSidebarOpen)}
        className="fixed bottom-6 left-6 z-50 p-3 bg-fun-yellow rounded-full border-4 border-black text-black hover:bg-white transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-y-1 active:shadow-none"
      >
        {isSidebarOpen ? <Minimize className="w-6 h-6" /> : <Maximize className="w-6 h-6" />}
      </button>

      {/* Main Content */}
      <main 
        className={`flex-1 relative transition-all duration-300 h-full p-4 md:p-8 ${isSidebarOpen ? 'ml-0 md:ml-80' : 'ml-0'}`}
      >
        <div className="w-full h-full bg-black border-4 border-black rounded-3xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] relative">
             {/* Decorative 'screen' glare or UI bits could go here */}
             <Stage effect={effect} config={config} />
        </div>
      </main>
    </div>
  );
};

export default App;
