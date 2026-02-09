
import React from 'react';
import { MARQUEE_ITEMS } from '../constants';
import { Star } from 'lucide-react';

export const Marquee: React.FC = () => {
    // Duplicate the items enough times to ensure seamless scrolling on large screens
    const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

    return (
        <div className="group overflow-hidden whitespace-nowrap relative flex py-2 hover:cursor-default">
            {/* Left fade */}
            <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#050510] to-transparent z-10 pointer-events-none"></div>
            
            <div className="animate-scroll inline-flex items-center group-hover:[animation-play-state:paused]">
                {items.map((item, index) => (
                    <div 
                        key={index} 
                        className="
                            mx-3 px-6 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm
                            flex items-center gap-2 transition-all duration-300
                            hover:bg-indigo-500/20 hover:border-indigo-400/50 hover:shadow-[0_0_15px_rgba(99,102,241,0.5)]
                            hover:scale-110 hover:z-10
                        "
                    >
                        <Star className="w-3 h-3 text-cyan-400 fill-cyan-400" />
                        <span className="text-lg font-bold text-gray-200">{item}</span>
                    </div>
                ))}
            </div>
            
             <div className="animate-scroll inline-flex items-center group-hover:[animation-play-state:paused]" aria-hidden="true">
                {items.map((item, index) => (
                    <div 
                        key={`dup-${index}`} 
                        className="
                            mx-3 px-6 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm
                            flex items-center gap-2 transition-all duration-300
                            hover:bg-indigo-500/20 hover:border-indigo-400/50 hover:shadow-[0_0_15px_rgba(99,102,241,0.5)]
                            hover:scale-110 hover:z-10
                        "
                    >
                        <Star className="w-3 h-3 text-cyan-400 fill-cyan-400" />
                        <span className="text-lg font-bold text-gray-200">{item}</span>
                    </div>
                ))}
            </div>

            {/* Right fade */}
            <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#050510] to-transparent z-10 pointer-events-none"></div>
        </div>
    );
};
