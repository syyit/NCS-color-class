
import React, { useState, useMemo } from 'react';
import NCSSphere from './components/NCSSphere';
import NCSTriangle from './components/NCSTriangle';
import TheoryCard from './components/TheoryCard';
import { ColorHSL, HarmonyType, AIFeedback, PaletteChallenge, TheoryMode, ColorNCS } from './types';
import { hslToCss, getHarmonyColors, PRESET_CHALLENGES, ncsToHsl, getNCSLabel } from './constants';
import { evaluatePalette } from './geminiService';

const HARMONY_DATA = [
  { type: HarmonyType.NCS_EQUI_NUANCE, desc: "在不同色相中選擇相同黑度與彩度的位置，這是 NCS 最具特色的和諧理論。" },
  { type: HarmonyType.COMPLEMENTARY, desc: "色相環上對向的兩色。具備強烈對比感。" },
  { type: HarmonyType.ANALOGOUS, desc: "相鄰的三色。過渡自然，能營造舒適氛圍。" },
  { type: HarmonyType.MONOCHROMATIC, desc: "單一色相的不同深淺度變化。" },
];

const App: React.FC = () => {
  const [mode, setMode] = useState<TheoryMode>(TheoryMode.NCS);
  const [currentHue, setCurrentHue] = useState(210);
  const [ncsNuance, setNcsNuance] = useState({ s: 10, c: 30 });
  const [activeHarmony, setActiveHarmony] = useState<HarmonyType>(HarmonyType.NCS_EQUI_NUANCE);
  const [activeChallenge, setActiveChallenge] = useState<PaletteChallenge>(PRESET_CHALLENGES[0]);
  const [feedback, setFeedback] = useState<AIFeedback | null>(null);
  const [loading, setLoading] = useState(false);

  // Generate 6 hues for the Equi-nuance circle comparison
  const hueOffsets = [0, 60, 120, 180, 240, 300];
  
  const equiNuancePalette: ColorNCS[] = useMemo(() => {
    return hueOffsets.map(offset => {
      const h = (currentHue + offset) % 360;
      return {
        hue: h < 90 ? `Y${Math.round(h/0.9)}R` : h < 180 ? `R${Math.round((h-90)/0.9)}B` : h < 270 ? `B${Math.round((h-180)/0.9)}G` : `G${Math.round((h-270)/0.9)}Y`,
        hueAngle: h,
        s: ncsNuance.s,
        c: ncsNuance.c,
        w: 100 - ncsNuance.s - ncsNuance.c
      };
    });
  }, [currentHue, ncsNuance]);

  const displayPalette = useMemo(() => {
    return equiNuancePalette.map(n => ncsToHsl(n));
  }, [equiNuancePalette]);

  const handleEvaluate = async () => {
    setLoading(true);
    try {
      const result = await evaluatePalette(
        displayPalette, 
        activeChallenge.description, 
        activeChallenge.targetMood
      );
      setFeedback(result);
    } catch (error) {
      console.error("Evaluation failed", error);
      alert("AI 評測發生錯誤。");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f1f5f9] pb-20">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
              <i className="fas fa-globe-asia text-xl"></i>
            </div>
            <div>
              <h1 className="text-xl font-black text-slate-800 tracking-tight">NCS 色彩空間實驗室</h1>
              <p className="text-[10px] text-slate-400 uppercase tracking-[0.2em] font-bold">Natural Colour System Explorer</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden md:flex bg-slate-100 p-1 rounded-xl border border-slate-200">
              <button 
                onClick={() => setMode(TheoryMode.NCS)}
                className={`px-5 py-2 rounded-lg text-xs font-bold transition-all ${mode === TheoryMode.NCS ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
              >
                NCS 空間探索
              </button>
              <button 
                onClick={() => setMode(TheoryMode.TRADITIONAL)}
                className={`px-5 py-2 rounded-lg text-xs font-bold transition-all ${mode === TheoryMode.TRADITIONAL ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
              >
                傳統對比模式
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: Interaction - The "Sphere" and "Triangle" */}
        <div className="lg:col-span-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Hue Plane Rotation */}
            <section className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center relative overflow-hidden">
               <div className="absolute top-0 right-0 p-4 opacity-5">
                 <i className="fas fa-sync-alt text-8xl"></i>
               </div>
               <h2 className="self-start text-sm font-black text-slate-400 uppercase tracking-widest mb-8 flex items-center gap-2">
                 <span className="w-2 h-2 bg-indigo-500 rounded-full"></span>
                 Step 1: 旋轉色相平面 (Rotate Plane)
               </h2>
               <NCSSphere 
                 currentHue={currentHue} 
                 onHueChange={setCurrentHue} 
               />
               <div className="mt-8 text-center">
                 <div className="text-3xl font-black text-slate-800 font-mono">{currentHue}°</div>
                 <div className="text-[10px] text-slate-400 font-bold uppercase mt-1">Current Hue Angle</div>
               </div>
            </section>

            {/* Nuance Selection */}
            <section className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center">
               <h2 className="self-start text-sm font-black text-slate-400 uppercase tracking-widest mb-8 flex items-center gap-2">
                 <span className="w-2 h-2 bg-rose-500 rounded-full"></span>
                 Step 2: 選定 Nuance 位置 (Pick Point)
               </h2>
               <NCSTriangle 
                 s={ncsNuance.s} 
                 c={ncsNuance.c} 
                 hueAngle={currentHue} 
                 onNuanceChange={(s, c) => setNcsNuance({ s, c })}
               />
               <div className="mt-8 bg-slate-900 text-white px-6 py-2 rounded-2xl font-mono text-sm font-bold shadow-xl">
                 {getNCSLabel(equiNuancePalette[0])}
               </div>
            </section>
          </div>

          {/* Result: Equi-nuance Circle */}
          <section className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-lg font-black text-slate-800">等色面配色結果 (Equi-nuance Result)</h2>
                <p className="text-xs text-slate-400 font-medium">基於選定的黑度 (S) 與彩度 (C)，在六個主要色相展現的調和效果</p>
              </div>
              <div className="flex gap-2">
                <div className="w-8 h-8 rounded-full border-2 border-indigo-100 flex items-center justify-center text-indigo-600">
                   <i className="fas fa-info-circle text-xs"></i>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {equiNuancePalette.map((n, i) => {
                const hsl = ncsToHsl(n);
                return (
                  <div key={i} className="group flex flex-col items-center">
                    <div 
                      className="w-full aspect-square rounded-2xl shadow-md transition-all group-hover:scale-105 group-hover:-rotate-3 duration-300 relative"
                      style={{ backgroundColor: hslToCss(hsl) }}
                    >
                      <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-black/5"></div>
                    </div>
                    <div className="mt-3 text-center">
                      <div className="text-[11px] font-black text-slate-800">{getNCSLabel(n)}</div>
                      <div className="text-[9px] text-slate-400 font-mono">H: {n.hueAngle}°</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Right: Challenges & Feedback */}
        <div className="lg:col-span-4 space-y-6">
          <section className="bg-indigo-600 p-8 rounded-3xl shadow-xl shadow-indigo-100 text-white">
            <h2 className="text-lg font-black mb-6 flex items-center gap-2">
              <i className="fas fa-fire"></i>
              挑戰任務
            </h2>
            <div className="space-y-4">
              {PRESET_CHALLENGES.map((challenge) => (
                <button
                  key={challenge.title}
                  onClick={() => { setActiveChallenge(challenge); setFeedback(null); }}
                  className={`w-full p-4 text-left rounded-2xl border-2 transition-all ${
                    activeChallenge.title === challenge.title 
                    ? 'border-white bg-white/10' 
                    : 'border-white/10 hover:border-white/30'
                  }`}
                >
                  <div className="font-bold text-sm">{challenge.title}</div>
                  <div className="text-[10px] opacity-70 mt-1 line-clamp-1">{challenge.description}</div>
                </button>
              ))}
            </div>

            <button
              onClick={handleEvaluate}
              disabled={loading}
              className={`w-full mt-8 py-4 rounded-2xl font-black text-indigo-600 bg-white shadow-lg transition-all flex items-center justify-center gap-2 hover:bg-indigo-50 active:scale-95 disabled:opacity-50`}
            >
              {loading ? <i className="fas fa-spinner fa-spin"></i> : <i className="fas fa-bolt"></i>}
              {loading ? 'AI 診斷中...' : '提交我的配色'}
            </button>
          </section>

          {feedback && (
            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="flex items-end justify-between mb-6">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">AI 點評報告</span>
                <span className={`text-5xl font-black ${feedback.score >= 80 ? 'text-green-500' : 'text-amber-500'}`}>{feedback.score}</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed mb-6 italic">
                "{feedback.comments}"
              </p>
              <div className="space-y-3">
                {feedback.suggestions.map((s, i) => (
                  <div key={i} className="flex gap-3 text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <i className="fas fa-lightbulb text-amber-500"></i>
                    <span>{s}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="bg-slate-800 p-6 rounded-3xl text-white/90">
             <h3 className="text-xs font-black uppercase tracking-widest mb-4 text-white/50">NCS 小教室</h3>
             <ul className="space-y-3 text-[11px] leading-relaxed">
               <li className="flex gap-2">
                 <span className="text-indigo-400 font-bold">●</span>
                 <span><b>等色面 (Hue Triangle)</b>：固定色相後，觀察黑度與彩度的變化。</span>
               </li>
               <li className="flex gap-2">
                 <span className="text-indigo-400 font-bold">●</span>
                 <span><b>等調性 (Equi-nuance)</b>：固定黑度與彩度，旋轉色相環。這能產生極高的一致性，常用於品牌與空間配色。</span>
               </li>
             </ul>
          </div>
        </div>
      </main>

      <footer className="fixed bottom-0 left-0 right-0 py-3 bg-white/50 backdrop-blur-md text-center text-[9px] text-slate-400 font-bold uppercase tracking-[0.3em] z-40 border-t border-slate-100">
        NCS - The Natural Colour System® Property of NCS Colour AB
      </footer>
    </div>
  );
};

export default App;
