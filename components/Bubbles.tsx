
import React from 'react';
import { SubjectKey } from '../types';
import { SUBJECTS } from '../constants';

interface BubblesProps {
    onBubbleClick: (key: SubjectKey) => void;
    selectedSubject?: SubjectKey | null;
}

interface BubbleConfig {
    key: SubjectKey;
    left: number; // percentage
    top: number; // percentage
    sizeClass: string;
    delay: string;
}

// Optimized Layout: Concentric circles with uniform spacing to prevent overlap
const BUBBLE_LAYOUT: BubbleConfig[] = [
    // --- Center (Core) ---
    { key: 'cs', left: 50, top: 50, sizeClass: 'w-32 h-32 md:w-48 md:h-48', delay: '0s' },

    // --- Inner Cross (Immediate Neighbors) ---
    { key: 'math', left: 50, top: 29, sizeClass: 'w-24 h-24 md:w-36 md:h-36', delay: '0.1s' },
    { key: 'physics', left: 71, top: 50, sizeClass: 'w-24 h-24 md:w-36 md:h-36', delay: '0.2s' },
    { key: 'bio', left: 50, top: 71, sizeClass: 'w-24 h-24 md:w-36 md:h-36', delay: '0.3s' },
    { key: 'chemistry', left: 29, top: 50, sizeClass: 'w-24 h-24 md:w-36 md:h-36', delay: '0.4s' },

    // --- Inner Diagonals (Interstitials) ---
    { key: 'arab', left: 64, top: 36, sizeClass: 'w-22 h-22 md:w-32 md:h-32', delay: '0.5s' },
    { key: 'cinema', left: 64, top: 64, sizeClass: 'w-22 h-22 md:w-32 md:h-32', delay: '0.6s' },
    { key: 'communication', left: 36, top: 64, sizeClass: 'w-22 h-22 md:w-32 md:h-32', delay: '0.7s' },
    { key: 'social', left: 36, top: 36, sizeClass: 'w-22 h-22 md:w-32 md:h-32', delay: '0.8s' },

    // --- Outer Ring (Periphery) ---
    { key: 'humanities', left: 50, top: 12, sizeClass: 'w-20 h-20 md:w-28 md:h-28', delay: '0.9s' }, // Top
    { key: 'history', left: 78, top: 23, sizeClass: 'w-20 h-20 md:w-28 md:h-28', delay: '1.0s' }, // Top-Right
    { key: 'literature', left: 88, top: 50, sizeClass: 'w-20 h-20 md:w-28 md:h-28', delay: '1.1s' }, // Right
    { key: 'hebrew', left: 78, top: 77, sizeClass: 'w-20 h-20 md:w-28 md:h-28', delay: '1.2s' }, // Bottom-Right
    { key: 'geography', left: 50, top: 88, sizeClass: 'w-20 h-20 md:w-28 md:h-28', delay: '1.3s' }, // Bottom
    { key: 'philosophy', left: 22, top: 77, sizeClass: 'w-20 h-20 md:w-28 md:h-28', delay: '1.4s' }, // Bottom-Left
    { key: 'art', left: 12, top: 50, sizeClass: 'w-20 h-20 md:w-28 md:h-28', delay: '1.5s' }, // Left
    { key: 'civics', left: 22, top: 23, sizeClass: 'w-20 h-20 md:w-28 md:h-28', delay: '1.6s' }, // Top-Left
];

const Bubble: React.FC<{ 
    subjectKey: SubjectKey; 
    onClick: () => void; 
    className?: string; 
    style?: React.CSSProperties;
    delay: string; 
    isSelected: boolean;
}> = ({ subjectKey, onClick, className, style, delay, isSelected }) => {
    const subject = SUBJECTS[subjectKey];

    return (
        <button 
            onClick={onClick}
            className={`
                absolute bubble rounded-full flex flex-col items-center justify-center text-center p-2 md:p-4
                group backdrop-blur-md 
                transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]
                animate-float cursor-pointer z-20
                ${isSelected 
                    ? 'bg-white/20 border-2 border-indigo-500 shadow-[0_0_40px_rgba(99,102,241,0.6)] scale-110 text-white z-50' 
                    : 'bg-white/5 border border-white/10 hover:text-white hover:bg-white/10 hover:border-white/20 hover:scale-110 hover:shadow-[0_20px_50px_rgba(8,112,184,0.3)]'}
                ${className}
            `}
            style={{ animationDelay: delay, ...style }}
        >
            <div className={`h-8 w-8 md:h-12 md:w-12 mb-1 md:mb-3 transition-transform duration-300 ${isSelected ? 'scale-110' : 'group-hover:scale-110'} ${subject.color}`}>
                {subject.icon}
            </div>
            <span className="font-bold text-sm md:text-base lg:text-lg leading-tight whitespace-pre-wrap">{subject.title}</span>
        </button>
    );
};

export const Bubbles: React.FC<BubblesProps> = ({ onBubbleClick, selectedSubject }) => {
    return (
        <div className="relative w-full max-w-7xl h-[700px] md:h-[900px] flex justify-center items-center perspective-[1000px] mx-auto overflow-visible mt-8">
            
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 z-0 w-full text-center pointer-events-none">
                 <div className="text-2xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-300 to-white animate-pulse drop-shadow-[0_0_15px_rgba(34,211,238,0.3)] mb-2">
                    לחצו על המקצועות למידע נוסף
                 </div>
                 <div className="text-gray-400 text-sm md:text-lg">גלו את עולם האפשרויות שלכם</div>
            </div>

            {BUBBLE_LAYOUT.map((config) => (
                <Bubble
                    key={config.key}
                    subjectKey={config.key}
                    onClick={() => onBubbleClick(config.key)}
                    className={config.sizeClass}
                    delay={config.delay}
                    isSelected={selectedSubject === config.key}
                    style={{
                        left: `${config.left}%`,
                        top: `${config.top}%`,
                        transform: 'translate(-50%, -50%)' // Centers the bubble on the coordinate
                    }}
                />
            ))}

        </div>
    );
};
