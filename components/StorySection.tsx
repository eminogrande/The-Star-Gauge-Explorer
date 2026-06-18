import React from 'react';
import { STORY_TRANSLATIONS, LangKey } from '../constants';

interface StorySectionProps {
  lang: LangKey;
}

const StorySection: React.FC<StorySectionProps> = ({ lang }) => {
  const t = STORY_TRANSLATIONS[lang] || STORY_TRANSLATIONS["English"];

  // Helper to render text with markdown-style bolding (**bold**)
  const renderText = (text: string) => {
    if (!text) return null;
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={index} className="text-red-900 font-bold">{part.slice(2, -2)}</strong>;
      }
      return <span key={index}>{part}</span>;
    });
  };

  return (
    // Updated background to match the warmer #e0d6c2 theme of App.tsx
    <div className="w-full bg-[#e8decb] border-t border-[#c4b598]">
      <div className="max-w-3xl mx-auto px-6 py-16 text-stone-900 font-serif text-lg leading-relaxed">
        
        {/* Source Link */}
        <p className="text-sm text-stone-600 mb-8 italic border-b border-red-900/10 pb-4">
          {t.source}{' '}
          <a 
            href="https://x.com/RnaudBertrand/status/1999315488598622360" 
            target="_blank" 
            rel="noreferrer" 
            className="underline hover:text-red-800 font-bold transition-colors"
          >
            https://x.com/RnaudBertrand/status/1999315488598622360
          </a>
        </p>

        {/* Intro */}
        <p className="font-bold text-xl mb-6 text-red-900">
           {renderText(t.intro)}
        </p>

        <p className="mb-6">{renderText(t.suhui)}</p>

        <p className="mb-6">{renderText(t.heartbreak)}</p>

        <p className="mb-6">{renderText(t.xuanji)}</p>

        <p className="mb-8">{renderText(t.directions)}</p>

        {/* Detailed Stats */}
        <div className="bg-[#f5efe4] p-6 rounded shadow-sm border border-[#d1c4aa] mb-8 text-base text-stone-800">
          <p className="mb-4">{renderText(t.stats)}</p>
          <p>{renderText(t.heart)}</p>
        </div>

        {/* Example 1 */}
        <h3 className="text-xl font-bold text-stone-900 mt-10 mb-4">{t.example1}</h3>
        <p className="mb-4">{renderText(t.ex_intro1)}</p>
        <blockquote className="border-l-4 border-red-800 pl-4 py-2 bg-[#dcd6c3]/40 mb-4 font-chinese text-xl tracking-wider">
          仁智懷德聖虞唐，<br/>
          貞志篤終誓穹蒼，<br/>
          欽所感想妄淫荒，<br/>
          心憂增慕懷慘傷。
        </blockquote>
        <p className="mb-2 text-stone-600 text-base font-mono">
          Rén zhì huái dé shèng yú táng,<br/>
          zhēnzhì dǔ zhōng shì qióng cāng,<br/>
          qīn suǒ gǎnxiǎng wàng yín huāng,<br/>
          xīn yōu zēng mù huái cǎn shāng.
        </p>
        <p className="mb-8 italic">{renderText(t.ex_trans1)}</p>

        {/* Example 2 */}
        <p className="mb-4">{renderText(t.ex_intro2)}</p>
        <blockquote className="border-l-4 border-red-800 pl-4 py-2 bg-[#dcd6c3]/40 mb-4 font-chinese text-xl tracking-wider">
          傷慘懷慕增憂心，<br/>
          荒淫妄想感所欽，<br/>
          蒼穹誓終篤志貞，<br/>
          唐虞聖德懷智仁。
        </blockquote>
        <p className="mb-2 text-stone-600 text-base font-mono">
          Shāng cǎn huái mù zēng yōu xīn,<br/>
          huāngyín wàngxiǎng gǎn suǒ qīn,<br/>
          cāngqióng shì zhōng dǔzhì zhēn,<br/>
          táng yúshèngdé huái zhì rén.
        </p>
        <p className="mb-8 italic">{renderText(t.ex_trans2)}</p>

        <p className="font-bold text-red-900 mb-8">{t.many_more}</p>

        {/* Signature */}
        <p className="mb-4">{renderText(t.sign)}</p>
        <div className="flex flex-col gap-4 mb-8 bg-[#f5efe4] p-4 rounded border border-[#d1c4aa]">
          <div>
            <span className="font-chinese font-bold text-lg">詩圖璇玑，始平蘇氏。</span>
            <p className="text-sm italic text-stone-600">{t.sign_text1}</p>
          </div>
          <div>
            <span className="font-bold">Or reversed:</span><br/>
            <span className="font-chinese font-bold text-lg">蘇氏詩圖，璇玑始平。</span>
            <p className="text-sm italic text-stone-600">{t.sign_text2}</p>
          </div>
        </div>

        {/* History */}
        <h3 className="text-xl font-bold text-stone-900 mt-10 mb-4">{t.history_title}</h3>
        <p className="mb-4">{renderText(t.history1)}</p>
        <p className="mb-4">{renderText(t.history2)}</p>
        <p className="mb-8">{renderText(t.history3)}</p>

        {/* Complexity List */}
        <div className="bg-[#dcd6c3]/30 p-6 rounded-lg mb-8 border border-[#c4b598]/50">
            <h4 className="font-bold text-lg mb-4 text-red-900">{t.complexity_title}</h4>
            <p className="mb-4">{renderText(t.complexity_intro)}</p>
            <ul className="list-disc pl-5 space-y-3">
                <li>{renderText(t.comp1)}</li>
                <li>{renderText(t.comp2)}</li>
                <li>{renderText(t.comp3)}</li>
                <li>{renderText(t.comp4)}</li>
            </ul>
        </div>

        {/* Summary */}
        <p className="mb-4 font-bold">{t.summary}</p>
        <ul className="list-none pl-0 space-y-2 mb-8 font-medium text-stone-800">
            <li>{t.list1}</li>
            <li>{t.list2}</li>
            <li>{t.list3}</li>
            <li>{t.list4}</li>
            <li>{t.list5}</li>
        </ul>

        <p className="mb-6">{renderText(t.conclusion)}</p>

        <p className="italic text-red-900 font-medium mb-8">
          {renderText(t.happy_ending)}
        </p>
        
        <div className="mt-8 text-center text-2xl font-chinese text-red-800 tracking-widest border-t-2 border-red-900/10 pt-8">
             {t.final_line}
        </div>
      </div>
    </div>
  );
};

export default StorySection;