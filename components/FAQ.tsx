
import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../constants';

export const FAQ: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const toggle = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="py-20 px-4 relative z-10 max-w-4xl mx-auto">
            {/* Header matches Testimonials style */}
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
                    שאלות <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400 animate-gradient-shift">נפוצות</span>
                </h2>
                <p className="text-gray-400 text-lg">כל מה שרציתם לדעת על התוכנית</p>
            </div>

            <div className="space-y-4">
                {FAQS.map((faq, index) => (
                    <div 
                        key={index} 
                        className={`
                            group rounded-2xl border transition-all duration-300 overflow-hidden
                            ${openIndex === index 
                                ? 'bg-[#0f172a]/80 border-indigo-500/50 shadow-[0_0_30px_-5px_rgba(99,102,241,0.2)]' 
                                : 'bg-[#0f172a]/40 border-white/5 hover:border-white/20 hover:bg-[#0f172a]/60'}
                        `}
                    >
                        <button 
                            onClick={() => toggle(index)}
                            className="w-full flex items-center justify-between p-6 text-right transition-colors"
                        >
                            <span className={`text-lg md:text-xl font-bold transition-colors text-right ${openIndex === index ? 'text-indigo-300' : 'text-white group-hover:text-indigo-200'}`}>
                                {faq.question}
                            </span>
                            <div className={`
                                w-8 h-8 rounded-full flex items-center justify-center border transition-all duration-300
                                ${openIndex === index 
                                    ? 'bg-indigo-500 border-indigo-500 text-white rotate-180' 
                                    : 'bg-white/5 border-white/10 text-gray-400 group-hover:border-indigo-400/50'}
                            `}>
                                <ChevronDown className="w-5 h-5" />
                            </div>
                        </button>
                        
                        <div 
                            className={`
                                overflow-hidden transition-all duration-300 ease-in-out
                                ${openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}
                            `}
                        >
                            <div className="p-6 pt-0 text-gray-300 text-lg leading-relaxed border-t border-white/5 mt-2 text-right">
                                {faq.answer}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};
