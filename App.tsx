import React, { useState, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import Grid from './components/Grid';
import PoemDisplay from './components/PoemDisplay';
import Showcase from './components/Showcase';
import StorySection from './components/StorySection';
import { UI_TRANSLATIONS, LangKey } from './constants';
import { Coordinate, TranslationResult } from './types';
import { translatePoem } from './llmService';
import { 
    extractLinear, 
    extractOuterRing, 
    extractDiagonal, 
    extractSpiral, 
    extractRandomSurprise, 
    extractCross,
    getPoemText
} from './utils/poemUtils';

const App: React.FC = () => {
  const [activeCoords, setActiveCoords] = useState<Coordinate[]>([]);
  const [translationData, setTranslationData] = useState<TranslationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [currentPathDesc, setCurrentPathDesc] = useState<string>("");
  const [targetLang, setTargetLang] = useState<LangKey>("English");
  
  const showcaseRef = useRef<HTMLDivElement>(null);
  const topRef = useRef<HTMLDivElement>(null);

  // Get current UI strings based on language
  const T = UI_TRANSLATIONS[targetLang] || UI_TRANSLATIONS["English"];

  const handlePoemExtraction = async (data: {coords: Coordinate[], desc: string}) => {
    setActiveCoords(data.coords);
    setCurrentPathDesc(data.desc);
    setLoading(true);
    setTranslationData(null);
    
    // Scroll to the display area (just below hero) rather than absolute top
    const displayElement = document.getElementById('poem-display');
    if (displayElement) {
        displayElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    
    const poemText = getPoemText(data.coords);
    const result = await translatePoem(poemText, data.desc, targetLang);
    setTranslationData(result);
    setLoading(false);
  };

  const onGridClick = (row: number, col: number) => {
     handlePoemExtraction(extractCross(row, col));
  };

  const scrollToShowcase = () => {
      showcaseRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const LANGUAGES: LangKey[] = ["English", "Spanish", "French", "Japanese", "German", "Korean", "Modern Chinese", "Swahili"];

  const READING_OPTIONS = [
      { id: 'h_lr', label: T.buttons.h_lr, fn: () => extractLinear(true, false) },
      { id: 'h_rl', label: T.buttons.h_rl, fn: () => extractLinear(true, true) },
      { id: 'v_tb', label: T.buttons.v_tb, fn: () => extractLinear(false, false) },
      { id: 'v_bt', label: T.buttons.v_bt, fn: () => extractLinear(false, true) },
      { id: 'd_main', label: T.buttons.d_main, fn: () => extractDiagonal(false, false) },
      { id: 'd_rev', label: T.buttons.d_rev, fn: () => extractDiagonal(false, true) },
      { id: 'ad_main', label: T.buttons.ad_main, fn: () => extractDiagonal(true, false) },
      { id: 'ad_rev', label: T.buttons.ad_rev, fn: () => extractDiagonal(true, true) },
      { id: 'ring_cw', label: T.buttons.ring_cw, fn: () => extractOuterRing(true) },
      { id: 'ring_ccw', label: T.buttons.ring_ccw, fn: () => extractOuterRing(false) },
      { id: 'spiral_out', label: T.buttons.spiral_out, fn: () => extractSpiral(true) },
      { id: 'spiral_in', label: T.buttons.spiral_in, fn: () => extractSpiral(false) },
  ];

  return (
    // Updated background to match the Silk aesthetic (warmer/darker than before)
    // bg-[#e0d6c2] is a warm antique silk/parchment color
    <div ref={topRef} className="min-h-screen w-full bg-[#e0d6c2] font-serif flex flex-col text-stone-900">
      
      {/* 0. HERO IMAGE SECTION */}
      <div className="w-full relative shadow-lg z-0 bg-[#cbb898]">
         {/* Direct URL to the full image to ensure loading */}
         <img 
            src="https://nrs.harvard.edu/urn-3:HUAM:74665_dynmc?width=3000&height=3000" 
            alt="Su Hui's Star Gauge (Original Painting)" 
            className="w-full h-auto max-h-[65vh] object-cover object-top opacity-100"
         />
         <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#e0d6c2] to-transparent"></div>
         <div className="absolute bottom-2 right-4 text-stone-700/80 text-xs italic mix-blend-multiply font-bold">
            Qing Dynasty depiction of Su Hui and the Xuanji Tu
         </div>
      </div>

      {/* 1. CONTROL PANEL & HEADER */}
      {/* Warmer background and borders */}
      <div className="w-full bg-[#e8decb] shadow-md z-30 border-b border-[#c4b598] px-4 py-6 flex flex-col gap-4 relative">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="flex flex-col gap-2 max-w-4xl">
                <div className="flex flex-wrap items-center gap-3">
                    <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-red-900 tracking-tight font-serif">
                        {T.title}
                    </h1>
                    <select 
                        className="bg-[#f5efe4] border border-[#d1c4aa] rounded px-2 py-1 text-base text-stone-800 outline-none hover:border-red-800 transition-colors shadow-sm cursor-pointer"
                        value={targetLang}
                        onChange={(e) => setTargetLang(e.target.value as LangKey)}
                    >
                        {LANGUAGES.map(l => <option key={l} value={l}>{l}</option>)}
                    </select>
                </div>
                {/* Chinese Title as Subheader */}
                <h2 className="text-stone-600 font-chinese text-xl tracking-widest">{T.exploreHeader}</h2>
                
                {/* Credits & Donation */}
                <div className="text-xs text-stone-600 font-sans mt-1 leading-relaxed opacity-80 hover:opacity-100 transition-opacity">
                   (vibe coded by <a href="https://emino.app" target="_blank" rel="noreferrer" className="underline hover:text-red-800 transition-colors">emino.app</a> from <a href="https://nuri.com" target="_blank" rel="noreferrer" className="underline hover:text-red-800 transition-colors">nuri.com</a> please feel welcome to sponsor some Bitcoin to run the AI calls for this project <a href="bitcoin:bc1pnl6zzjk9eqsyk35yd8qml0rx0py9k8qpemleyjvg0d5waxdz7chsge7cm3" className="font-mono bg-[#dcd6c3] border border-[#c8bfaa] px-1 rounded hover:bg-red-50 hover:text-red-900 transition-colors break-all">bc1pnl6zzjk9eqsyk35yd8qml0rx0py9k8qpemleyjvg0d5waxdz7chsge7cm3</a>)
                </div>
            </div>
            
            <button 
                onClick={scrollToShowcase}
                className="text-sm md:text-base font-bold uppercase tracking-widest text-stone-600 hover:text-red-900 transition-colors border-b border-transparent hover:border-red-900 shrink-0"
            >
                {T.showcase.title} &darr;
            </button>
        </div>

        {/* Buttons Row */}
        <div className="flex flex-wrap gap-2 justify-center pt-2">
             {READING_OPTIONS.map((opt) => (
                <button 
                    key={opt.id}
                    onClick={() => handlePoemExtraction(opt.fn())}
                    className="px-4 py-3 bg-[#f3efe6] hover:bg-white text-stone-800 text-sm font-bold rounded-sm border border-[#c4b598] uppercase tracking-tight shadow-sm active:translate-y-0.5 transition-all hover:border-red-900/40"
                >
                    {opt.label}
                </button>
            ))}
        </div>
        
        {/* Surprise Button */}
        <div className="flex justify-center mt-1">
             <button 
                onClick={() => handlePoemExtraction(extractRandomSurprise())}
                className="w-full md:w-auto px-8 py-3 bg-gradient-to-r from-[#8B3A3A] to-[#6d2c2c] text-[#f5f2eb] text-base font-bold rounded-sm shadow hover:shadow-lg hover:brightness-110 uppercase tracking-widest transition-all border border-red-900"
            >
                {T.randomBtn}
            </button>
        </div>
      </div>

      {/* 2. TRANSLATION DISPLAY AREA */}
      <div id="poem-display" className="w-full bg-[#f0eadd] border-b border-[#c4b598] relative">
          <PoemDisplay 
             loading={loading} 
             data={translationData} 
             pathDescription={currentPathDesc} 
             uiText={T} 
          />
      </div>

      {/* 3. MAIN GRID AREA */}
      <div className="w-full bg-[#e0d6c2] p-2 md:p-8 flex items-start justify-center min-h-[50vh]">
          {/* Constrain max width for very large screens, but allow full width on others */}
          <div className="w-full max-w-[1000px] shadow-2xl rounded-sm overflow-hidden border-8 border-[#c4b598] bg-[#e3d1b3]">
              <Grid activeCoordinates={activeCoords} onCellClick={onGridClick} />
          </div>
      </div>

      {/* 4. STORY SECTION */}
      <StorySection lang={targetLang} />

      {/* 5. SHOWCASE SECTION (Bottom of page) */}
      <div ref={showcaseRef}>
        <Showcase onLoadPoem={handlePoemExtraction} uiText={T.showcase} />
      </div>

    </div>
  );
};

const root = createRoot(document.getElementById('root')!);
root.render(<App />);

export default App;