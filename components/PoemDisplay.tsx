import React from 'react';
import { TranslationResult } from '../types';

interface PoemDisplayProps {
  loading: boolean;
  data: TranslationResult | null;
  pathDescription: string;
  uiText: any;
}

const PoemDisplay: React.FC<PoemDisplayProps> = ({ loading, data, pathDescription, uiText }) => {
  if (!data && !loading) return null;

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-6 flex flex-col gap-4 animate-fadeIn">
      {/* Path Header */}
      <div className="flex flex-col md:flex-row md:items-baseline gap-2 border-b-2 border-red-900/10 pb-2">
        <span className="font-bold text-red-900 uppercase tracking-widest text-sm">{uiText.readingPath}:</span>
        <span className="text-lg text-stone-800 font-serif italic">{pathDescription}</span>
      </div>

      <div className="flex flex-col gap-6 items-start w-full">
        
        {/* Translation Area */}
        <div className="w-full">
             {loading ? (
               <div className="py-8 flex flex-col items-center justify-center text-stone-400 gap-2">
                 <div className="animate-spin text-2xl">✦</div>
                 <span className="text-lg italic font-serif">{uiText.loading}</span>
               </div>
            ) : (
              <div className="flex flex-col gap-4">
                  {/* The Translation Quote */}
                  <blockquote className="text-2xl md:text-3xl font-serif text-stone-900 leading-relaxed border-l-4 border-red-800 pl-6 py-2">
                    "{data?.translation}"
                  </blockquote>
                  
                  {/* Notes Section */}
                  {data?.notes && (
                    <div className="text-sm text-stone-700 bg-white p-4 rounded shadow-sm border border-stone-200">
                      <span className="font-bold text-red-900 uppercase tracking-wider text-xs mr-2">{uiText.scholarNote}:</span> 
                      <span className="leading-relaxed">{data.notes}</span>
                    </div>
                  )}
              </div>
            )}
        </div>

        {/* Original Text Area - Single Column, Horizontal Text */}
        {data?.original && (
            <div className="w-full bg-white p-5 rounded shadow-sm border border-stone-200 flex flex-col items-center justify-center gap-3">
                <div className="text-2xl md:text-3xl font-chinese text-stone-800 tracking-[0.2em] text-center leading-loose break-all">
                    {data.original}
                </div>
                {data.pinyin && (
                    <div className="text-sm text-stone-500 font-mono text-center border-t border-stone-100 pt-2 w-full">
                        {data.pinyin}
                    </div>
                )}
            </div>
        )}
      </div>
    </div>
  );
};

export default PoemDisplay;