
import React, { useMemo } from 'react';

export const SparklingStars: React.FC = () => {
    // Generate static stars to avoid hydration issues and constant re-renders
    const stars = useMemo(() => {
        const starCount = 150; // Number of stars
        return Array.from({ length: starCount }).map((_, i) => ({
            id: i,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            size: Math.random() < 0.8 ? 2 : Math.random() < 0.95 ? 3 : 4, // Mostly small, some medium, few slightly larger
            animationDuration: `${Math.random() * 3 + 2}s`, // Random twinkle speed between 2s and 5s
            animationDelay: `${Math.random() * 5}s`,
            opacity: Math.random() * 0.5 + 0.3 // Base opacity
        }));
    }, []);

    return (
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden h-full w-full">
            {stars.map((star) => (
                <div
                    key={star.id}
                    className="absolute rounded-full bg-white shadow-[0_0_2px_#fff]"
                    style={{
                        top: star.top,
                        left: star.left,
                        width: `${star.size}px`,
                        height: `${star.size}px`,
                        opacity: star.opacity,
                        animation: `twinkle ${star.animationDuration} ease-in-out infinite`,
                        animationDelay: star.animationDelay,
                    }}
                />
            ))}
        </div>
    );
};
