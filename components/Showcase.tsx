import React, { useEffect, useState } from 'react';
import { generateShowcaseData, ShowcaseItem } from '../utils/poemUtils';
import { Coordinate } from '../types';

interface ShowcaseProps {
    onLoadPoem: (coords: Coordinate[], desc: string) => void;
    uiText: any;
}

const Showcase: React.FC<ShowcaseProps> = ({ onLoadPoem, uiText }) => {
    const [items, setItems] = useState<ShowcaseItem[]>([]);

    useEffect(() => {
        setItems(generateShowcaseData());
    }, []);

    const handleRefresh = () => {
        setItems(generateShowcaseData());
    };

    return (
        <div className="bg-stone-800 text-stone-200 py-12 px-4 md:px-8 border-t-8 border-red-900">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-8 border-b border-stone-600 pb-4">
                    <div>
                        <h2 className="text-2xl md:text-3xl font-serif text-gold mb-2 text-yellow-500">{uiText.title}</h2>
                        <p className="text-stone-400 italic max-w-xl text-lg">
                            {uiText.desc}
                        </p>
                    </div>
                    <button 
                        onClick={handleRefresh}
                        className="mt-4 md:mt-0 px-6 py-3 bg-stone-700 hover:bg-stone-600 rounded text-base font-bold uppercase tracking-wider transition-colors shadow-lg"
                    >
                        🔄 {uiText.btn}
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {items.map((item) => (
                        <div key={item.id} className="bg-stone-700/50 border border-stone-600 rounded p-4 hover:border-yellow-600/50 transition-colors group">
                            <div className="flex justify-between items-start mb-3">
                                {/* Increased text size from text-xs/text-[10px] to text-sm/text-xs */}
                                <span className="text-sm font-bold uppercase text-yellow-500 tracking-widest">{item.label}</span>
                                <span className="text-xs text-stone-500">{item.desc}</span>
                            </div>
                            
                            {/* Preview Text */}
                            <div className="mb-4 font-chinese text-xl leading-relaxed text-stone-300 opacity-90 tracking-widest h-24 overflow-hidden relative">
                                {item.text}
                                <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-stone-800/90 to-transparent"></div>
                            </div>

                            <button 
                                onClick={() => {
                                    window.scrollTo({ top: 0, behavior: 'smooth' });
                                    onLoadPoem(item.coords, item.desc);
                                }}
                                className="w-full py-3 bg-stone-900 hover:bg-red-900 text-stone-300 hover:text-white rounded text-base font-bold uppercase tracking-widest transition-all shadow"
                            >
                                {uiText.load}
                            </button>
                        </div>
                    ))}
                </div>
                
                <div className="mt-12 text-center text-stone-500 text-base italic">
                    "{uiText.quote}"
                </div>
            </div>
        </div>
    );
};

export default Showcase;