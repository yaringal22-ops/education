import React, { useEffect, useRef } from 'react';

export const Spotlight: React.FC = () => {
    const overlayRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (overlayRef.current) {
                const x = e.clientX;
                const y = e.clientY;
                // Using standard style properties for performance
                overlayRef.current.style.background = `radial-gradient(circle 600px at ${x}px ${y}px, rgba(29, 78, 216, 0.15), transparent 80%)`;
            }
        };

        window.addEventListener('mousemove', handleMouseMove);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    return (
        <div 
            ref={overlayRef}
            className="fixed inset-0 pointer-events-none z-[1]"
            style={{ 
                background: 'radial-gradient(circle 600px at 50% 50%, rgba(29, 78, 216, 0.15), transparent 80%)' 
            }}
        />
    );
};