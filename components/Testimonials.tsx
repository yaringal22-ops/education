
import React from 'react';
import { TESTIMONIALS } from '../constants';
import { Quote } from 'lucide-react';

export const Testimonials: React.FC = () => {
    return (
        <section className="py-20 px-4 relative z-10 max-w-7xl mx-auto">
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
                    מה אומרים <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 animate-gradient-shift">הבוגרים שלנו</span>
                </h2>
                <p className="text-gray-400 text-lg">סיפורי הצלחה מתלמידים שעברו את התוכנית</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {TESTIMONIALS.map((t, index) => {
                    // Determine color theme based on index for variety
                    const themeColor = index === 0 ? 'cyan' : index === 1 ? 'purple' : 'teal';
                    const borderColor = index === 0 ? 'hover:border-cyan-500/40' : index === 1 ? 'hover:border-purple-500/40' : 'hover:border-teal-500/40';
                    const shadowColor = index === 0 ? 'hover:shadow-[0_0_40px_-10px_rgba(34,211,238,0.2)]' : index === 1 ? 'hover:shadow-[0_0_40px_-10px_rgba(168,85,247,0.2)]' : 'hover:shadow-[0_0_40px_-10px_rgba(20,184,166,0.2)]';
                    const bgColor = index === 0 ? 'bg-cyan-500' : index === 1 ? 'bg-purple-500' : 'bg-teal-500';

                    return (
                        <div 
                            key={index} 
                            className={`
                                group relative bg-[#0f172a]/40 backdrop-blur-md border border-white/5 
                                p-8 rounded-3xl transition-all duration-500 flex flex-col h-full
                                hover:-translate-y-2 hover:bg-[#0f172a]/60
                                ${borderColor} ${shadowColor}
                            `}
                        >
                            <Quote className="w-12 h-12 text-white/5 mb-6 absolute top-6 left-6 rotate-180 group-hover:text-white/10 transition-colors" />
                            
                            <p className="text-gray-300 text-lg leading-relaxed mb-8 relative z-10 group-hover:text-white transition-colors">
                                {t.quote}
                            </p>
                            
                            <div className="mt-auto flex items-center gap-4 relative z-10 pt-6 border-t border-white/5">
                                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-xl ${bgColor} shadow-lg ring-4 ring-black/20 group-hover:scale-110 transition-transform duration-300`}>
                                    {t.initial}
                                </div>
                                <div>
                                    <div className="text-white font-bold text-lg group-hover:text-indigo-300 transition-colors">{t.name}</div>
                                    <div className="text-gray-500 text-sm">{t.role}</div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
};
