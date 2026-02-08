import React from 'react';
import { MARQUEE_ITEMS } from '../constants';

export const Marquee: React.FC = () => {
    // Duplicate the items enough times to ensure seamless scrolling on large screens
    const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

    return (
        <div className="overflow-hidden whitespace-nowrap relative flex">
            <div className="animate-scroll inline-block">
                {items.map((item, index) => (
                    <span key={index} className="mx-4 text-2xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-gray-600 opacity-80 inline-block">
                        {item} •
                    </span>
                ))}
            </div>
            {/* Duplicate for seamless effect if screen is very wide, but CSS animation handles wrapping if setup correctly. 
                However, for a simple CSS translation loop, having a second identical block usually helps cover the gap. 
            */}
             <div className="animate-scroll inline-block" aria-hidden="true">
                {items.map((item, index) => (
                    <span key={`dup-${index}`} className="mx-4 text-2xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-gray-600 opacity-80 inline-block">
                        {item} •
                    </span>
                ))}
            </div>
        </div>
    );
};