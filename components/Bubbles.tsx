import React from 'react';
import { SubjectKey } from '../types';
import { SUBJECTS } from '../constants';

interface BubblesProps {
    onBubbleClick: (key: SubjectKey) => void;
}

const Bubble: React.FC<{ 
    subjectKey: SubjectKey; 
    onClick: () => void; 
    className?: string; 
    style?: React.CSSProperties;
    delay: string; 
}> = ({ subjectKey, onClick, className, style, delay }) => {
    const subject = SUBJECTS[subjectKey];

    return (
        <button 
            onClick={onClick}
            className={`
                absolute bubble rounded-full flex flex-col items-center justify-center text-center p-4 
                hover:text-white group backdrop-blur-md bg-white/5 border border-white/10
                transition-all duration-300 ease-out hover:scale-110 hover:shadow-[0_0_30px_rgba(99,102,241,0.3)]
                animate-float cursor-pointer z-20
                ${className}
            `}
            style={{ animationDelay: delay, ...style }}
        >
            <div className={`h-8 w-8 mb-2 group-hover:scale-110 transition-transform duration-300 ${subject.color}`}>
                {subject.icon}
            </div>
            <span className="font-bold text-lg leading-none">{subject.title}</span>
        </button>
    );
};

export const Bubbles: React.FC<BubblesProps> = ({ onBubbleClick }) => {
    return (
        <div className="relative w-full max-w-5xl h-[400px] md:h-[500px] flex justify-center items-center perspective-[1000px] mx-auto">
            
            <div className="absolute top-0 text-gray-500 text-sm animate-pulse select-none">
                לחצו על המקצועות למידע נוסף
            </div>

            {/* CS - Top Right */}
            <Bubble 
                subjectKey="cs" 
                onClick={() => onBubbleClick('cs')}
                className="w-32 h-32 md:w-48 md:h-48 md:top-10 md:right-20 right-4 top-12"
                delay="0s"
            />

            {/* Math - Bottom Right */}
            <Bubble 
                subjectKey="math" 
                onClick={() => onBubbleClick('math')}
                className="w-28 h-28 md:w-40 md:h-40 md:bottom-20 md:right-1/4 right-8 bottom-4"
                delay="1s"
            />

            {/* Biology - Top Left Center */}
            <Bubble 
                subjectKey="bio" 
                onClick={() => onBubbleClick('bio')}
                className="w-32 h-32 md:w-44 md:h-44 md:top-20 md:left-1/3 left-1/3 top-24"
                delay="2s"
            />

            {/* Physics - Bottom Left */}
            <Bubble 
                subjectKey="physics" 
                onClick={() => onBubbleClick('physics')}
                className="w-24 h-24 md:w-36 md:h-36 md:bottom-10 md:left-20 left-4 bottom-12"
                delay="1.5s"
            />

            {/* Humanities - Top Left */}
            <Bubble 
                subjectKey="humanities" 
                onClick={() => onBubbleClick('humanities')}
                className="w-28 h-28 md:w-36 md:h-36 md:top-5 md:left-10 left-8 top-4"
                delay="3s"
            />

            {/* Chemistry - Bottom Center Right */}
            <Bubble 
                subjectKey="chemistry" 
                onClick={() => onBubbleClick('chemistry')}
                className="w-24 h-24 md:w-32 md:h-32 md:bottom-32 md:left-[55%] left-[60%] bottom-32"
                delay="2.5s"
            />

        </div>
    );
};