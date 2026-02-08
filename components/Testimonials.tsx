import React from 'react';
import { TESTIMONIALS } from '../constants';
import { Quote } from 'lucide-react';

export const Testimonials: React.FC = () => {
    return (
        <section className="py-20 px-4 relative z-10 max-w-7xl mx-auto">
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
                    מה אומרים <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">הבוגרים שלנו</span>
                </h2>
                <p className="text-gray-400 text-lg">סיפורי הצלחה מתלמידים שעברו את התוכנית</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {TESTIMONIALS.map((t, index) => (
                    <div key={index} className="bg-[#0f172a] border border-white/5 p-8 rounded-2xl relative flex flex-col h-full">
                        <Quote className="w-10 h-10 text-white/10 mb-6 absolute top-8 right-8" />
                        <p className="text-gray-300 text-lg leading-relaxed mb-8 relative z-10">
                            {t.quote}
                        </p>
                        <div className="mt-auto flex items-center gap-4">
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-xl ${index === 0 ? 'bg-cyan-500' : index === 1 ? 'bg-purple-500' : 'bg-teal-500'}`}>
                                {t.initial}
                            </div>
                            <div>
                                <div className="text-white font-bold text-lg">{t.name}</div>
                                <div className="text-gray-500 text-sm">{t.role}</div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};