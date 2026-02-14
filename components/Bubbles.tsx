
import React from 'react';
import { SubjectKey } from '../types';
import { SUBJECTS } from '../constants';

interface BubblesProps {
    onBubbleClick: (key: SubjectKey) => void;
    selectedSubject?: SubjectKey | null;
}

const SubjectCard: React.FC<{ 
    subjectKey: SubjectKey; 
    onClick: () => void; 
    isSelected: boolean;
    index: number;
}> = ({ subjectKey, onClick, isSelected, index }) => {
    const subject = SUBJECTS[subjectKey];
    const glowHex = subject.glowHex || '#ffffff';

    return (
        <button 
            onClick={onClick}
            className={`
                relative aspect-square rounded-2xl flex flex-col items-center justify-center text-center p-3 md:p-4
                group backdrop-blur-md transition-all duration-500 cursor-pointer
                bg-[#0f172a]/40 border-2
                ${isSelected 
                    ? `scale-105 bg-white/10 z-20 border-white/40` 
                    : `border-white/5 hover:border-white/20 hover:scale-[1.03] hover:bg-[#1e293b]/60`}
            `}
            style={{ 
                animationDelay: `${index * 0.05}s`,
                boxShadow: isSelected ? `0 0 20px ${glowHex}33` : 'none'
            }}
        >
            {/* Halo Effect - Colored glow around the square */}
            <div 
                className={`
                    absolute -inset-[1px] rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-sm
                    ${isSelected ? 'opacity-100' : ''}
                `}
                style={{ backgroundColor: `${glowHex}15` }}
            ></div>

            {/* Icon with subject color and glow - Smaller for 5-per-row layout */}
            <div 
                className={`
                    w-8 h-8 md:w-10 md:h-10 mb-2 md:mb-3 transition-all duration-500
                    ${isSelected ? 'scale-110 rotate-3' : 'group-hover:scale-110 group-hover:-rotate-3'}
                    ${subject.color}
                `}
                style={{ filter: `drop-shadow(0 0 6px ${glowHex}88)` }}
            >
                {subject.icon}
            </div>

            {/* Title - Smaller font for 5-per-row layout */}
            <h3 className={`
                font-bold text-sm md:text-base lg:text-lg leading-tight transition-colors duration-300
                ${isSelected ? 'text-white' : 'text-gray-200 group-hover:text-white'}
            `}>
                {subject.title}
            </h3>
            
            {/* Bottom Glow Bar */}
            <div 
                className={`
                    absolute bottom-0 left-1/2 -translate-x-1/2 w-1/4 h-0.5 rounded-full transition-all duration-500
                    ${isSelected ? `w-1/2 opacity-100` : `opacity-0 group-hover:opacity-100`}
                `}
                style={{ backgroundColor: glowHex }}
            ></div>
        </button>
    );
};

export const Bubbles: React.FC<BubblesProps> = ({ onBubbleClick, selectedSubject }) => {
    const keys = Object.keys(SUBJECTS) as SubjectKey[];

    return (
        <div className="w-full max-w-6xl mx-auto px-4 mt-16 relative">
            {/* Section Heading */}
            <div className="text-center mb-10">
                 <h2 className="text-3xl md:text-5xl font-black text-white mb-4">
                    בחרו את <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-500">מסלול ההצלחה</span> שלכם
                 </h2>
                 <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto">
                    לחצו על מקצוע כדי לראות את הקורסים הנדרשים ואת היתרונות שתקבלו
                 </p>
            </div>

            {/* Grid Layout - Forced 5 columns on LG/XL screens */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-5">
                {keys.map((key, index) => (
                    <SubjectCard
                        key={key}
                        subjectKey={key}
                        onClick={() => onBubbleClick(key)}
                        isSelected={selectedSubject === key}
                        index={index}
                    />
                ))}
            </div>

            {/* Background Decorative Element */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-indigo-500/5 blur-[100px] rounded-full pointer-events-none"></div>
        </div>
    );
};
