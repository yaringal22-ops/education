
import React, { useEffect, useState } from 'react';
import { X, BookOpen, Trophy } from 'lucide-react';
import { SubjectData } from '../types';

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    data: SubjectData | null;
}

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, data }) => {
    const [isVisible, setIsVisible] = useState(false);
    const [isRendered, setIsRendered] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setIsRendered(true);
            const timer = setTimeout(() => setIsVisible(true), 10);
            return () => clearTimeout(timer);
        } else {
            setIsVisible(false);
            const timer = setTimeout(() => setIsRendered(false), 300);
            return () => clearTimeout(timer);
        }
    }, [isOpen]);

    if (!isRendered || !data) return null;

    return (
        <div 
            className={`
                fixed inset-0 z-50 flex items-center justify-center 
                bg-black/80 backdrop-blur-sm transition-opacity duration-300 
                ${isVisible ? 'opacity-100' : 'opacity-0'}
            `}
            onClick={onClose}
        >
            <div 
                className={`
                    relative bg-[#0f172a] border border-white/10 
                    rounded-3xl p-8 max-w-2xl w-full mx-4 shadow-2xl shadow-indigo-500/10
                    transform transition-all duration-300 overflow-hidden text-right
                    ${isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}
                `}
                onClick={(e) => e.stopPropagation()}
            >
                {/* Close Button */}
                <button 
                    onClick={onClose}
                    className="absolute top-6 left-6 text-gray-400 hover:text-white transition-colors bg-white/5 p-2 rounded-full hover:bg-white/10"
                >
                    <X className="w-5 h-5" />
                </button>

                {/* Header Content */}
                <div className="flex flex-col items-center mb-8">
                    <div className={`mb-4 w-16 h-16 flex items-center justify-center rounded-full bg-gradient-to-br from-white/10 to-transparent border border-white/10 ${data.color}`}>
                        <div className="w-8 h-8">
                            {data.icon}
                        </div>
                    </div>
                    <h2 className={`text-4xl font-bold mb-3 ${data.color} drop-shadow-sm`}>{data.title}</h2>
                    <p className="text-gray-400 text-center max-w-md leading-relaxed">
                        {data.desc}
                    </p>
                </div>

                {/* Courses List (Formerly Study Options) */}
                <div className="mb-8">
                    <div className="flex items-center gap-2 mb-4 text-white font-bold text-lg">
                        <BookOpen className="w-5 h-5 text-cyan-400" />
                        קורסים
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {data.subTopics?.map((topic, index) => (
                            <div key={index} className="bg-[#1e293b] p-4 rounded-xl border border-white/5 text-gray-300 text-center hover:bg-[#253045] transition-colors cursor-default text-sm">
                                {topic}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Benefits List */}
                <div className="mb-10">
                    <div className="flex items-center gap-2 mb-4 text-white font-bold text-lg">
                        <Trophy className="w-5 h-5 text-cyan-400" />
                        יתרונות
                    </div>
                    <div className="space-y-3">
                        {data.benefits?.map((benefit, index) => (
                            <div key={index} className="flex items-center gap-3 text-gray-300">
                                <div className="w-2 h-2 rounded-full bg-cyan-400 shrink-0"></div>
                                <span className="text-sm md:text-base">{benefit}</span>
                            </div>
                        ))}
                    </div>
                </div>
                
                {/* CTA Button */}
                <button 
                    onClick={() => {
                        onClose();
                        document.getElementById('contact-section')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="w-full bg-teal-500 hover:bg-teal-600 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-teal-500/20 active:scale-[0.98] flex items-center justify-center gap-2"
                >
                    <div className="w-6 h-6">🎓</div>
                    רוצה ללמוד {data.title}? צרו קשר
                </button>
            </div>
        </div>
    );
};
