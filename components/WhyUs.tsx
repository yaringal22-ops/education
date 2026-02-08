import React from 'react';
import { FEATURES } from '../constants';

export const WhyUs: React.FC = () => {
    return (
        <section className="py-20 px-4 relative z-10 max-w-7xl mx-auto">
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
                    למה <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">אקדמיה בתיכון?</span>
                </h2>
                <p className="text-gray-400 text-lg">יתרונות שיעניקו לכם התחלה טובה יותר בחיים</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {FEATURES.map((feature, index) => (
                    <div key={index} className="bg-[#0f172a]/50 backdrop-blur-sm border border-white/5 p-8 rounded-2xl hover:border-white/10 transition-all hover:bg-[#0f172a]/80 group">
                        <div className="mb-6 w-12 h-12 rounded-xl bg-[#1e293b] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                            {feature.icon}
                        </div>
                        <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                        <p className="text-gray-400 leading-relaxed">
                            {feature.desc}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
};