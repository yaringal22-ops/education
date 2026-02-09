
import React from 'react';
import { FEATURES } from '../constants';

export const WhyUs: React.FC = () => {
    return (
        <section className="py-20 px-4 relative z-10 max-w-7xl mx-auto">
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
                    למה <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 animate-gradient-shift">אקדמיה בתיכון?</span>
                </h2>
                <p className="text-gray-400 text-lg">יתרונות שיעניקו לכם התחלה טובה יותר בחיים</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {FEATURES.map((feature, index) => (
                    <div 
                        key={index} 
                        className="
                            relative group bg-[#0f172a]/40 backdrop-blur-md border border-white/5 
                            p-8 rounded-3xl transition-all duration-500 overflow-hidden
                            hover:bg-[#0f172a]/60 hover:border-cyan-500/30 hover:-translate-y-2
                            hover:shadow-[0_0_40px_-10px_rgba(34,211,238,0.2)]
                        "
                    >
                        {/* Hover Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                        <div className="relative z-10">
                            <div className="mb-6 w-14 h-14 rounded-2xl bg-[#1e293b]/80 border border-white/5 flex items-center justify-center group-hover:scale-110 group-hover:bg-cyan-950/30 group-hover:border-cyan-500/50 transition-all duration-300 shadow-lg">
                                {feature.icon}
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                                {feature.title}
                            </h3>
                            <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                                {feature.desc}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};
