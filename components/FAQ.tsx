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
            <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center text-indigo-400">
                שאלות נפוצות
            </h2>

            <div className="bg-[#0f172a] border border-white/10 rounded-2xl overflow-hidden p-2 md:p-6">
                {FAQS.map((faq, index) => (
                    <div key={index} className="border-b border-white/5 last:border-0">
                        <button 
                            onClick={() => toggle(index)}
                            className="w-full flex items-center justify-between p-6 text-right hover:bg-white/5 transition-colors rounded-lg"
                        >
                            <span className="text-lg md:text-xl font-medium text-white pl-4">{faq.question}</span>
                            <ChevronDown 
                                className={`w-6 h-6 text-gray-400 transition-transform duration-300 ${openIndex === index ? 'rotate-180 text-indigo-400' : ''}`} 
                            />
                        </button>
                        <div 
                            className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
                        >
                            <div className="p-6 pt-0 text-gray-400 text-lg leading-relaxed border-t border-transparent">
                                {faq.answer}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};