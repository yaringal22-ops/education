import React from 'react';

export const Footer: React.FC = () => {
    return (
        <footer className="bg-[#050510] border-t border-white/5 py-12 relative z-10">
            <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-center md:text-right gap-8">
                
                <div className="flex flex-col gap-2">
                    <div className="text-2xl font-bold tracking-tighter text-white">
                        אקדמיה<span className="text-indigo-400">.בתיכון</span>
                    </div>
                    <p className="text-gray-500 text-sm">
                        תכנית ייחודית לתלמידי תיכון להתחיל תואר ראשון כבר בזמן הלימודים.
                    </p>
                </div>

                <div className="flex gap-8 text-gray-400 text-sm font-medium">
                    <a href="#" className="hover:text-white transition-colors">אודות</a>
                    <a href="#" className="hover:text-white transition-colors">מקצועות</a>
                    <a href="#" className="hover:text-white transition-colors">שאלות נפוצות</a>
                    <a href="#" className="hover:text-white transition-colors">צור קשר</a>
                </div>

                <div className="text-gray-600 text-xs">
                    <div dir="ltr">info@academia-highschool.co.il</div>
                    <div dir="ltr">050-000-0000</div>
                </div>

            </div>
            <div className="text-center text-gray-700 text-xs mt-12">
                © 2026 אקדמיה בתיכון. כל הזכויות שמורות.
            </div>
        </footer>
    );
};