
import React, { useState } from 'react';
import { Spotlight } from './components/Spotlight';
import { SparklingStars } from './components/SparklingStars';
import { Bubbles } from './components/Bubbles';
import { Marquee } from './components/Marquee';
import { Modal } from './components/Modal';
import { WhyUs } from './components/WhyUs';
import { Testimonials } from './components/Testimonials';
import { FAQ } from './components/FAQ';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { SubjectKey } from './types';
import { SUBJECTS } from './constants';
import { GraduationCap } from 'lucide-react';

const App: React.FC = () => {
  const [selectedSubject, setSelectedSubject] = useState<SubjectKey | null>(null);

  const handleOpenModal = (key: SubjectKey) => {
    setSelectedSubject(key);
  };

  const handleCloseModal = () => {
    setSelectedSubject(null);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const currentSubjectData = selectedSubject ? SUBJECTS[selectedSubject] : null;

  return (
    <div className="min-h-screen relative flex flex-col font-[Heebo] overflow-hidden bg-[#050510]">
      {/* Background Effects */}
      <Spotlight />
      <SparklingStars />
      <div className="fixed inset-0 z-0 pointer-events-none opacity-20" 
           style={{ 
             backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)`,
             backgroundSize: '50px 50px'
           }}>
      </div>

      {/* Navigation */}
      <nav className="relative z-10 w-full p-6 flex justify-between items-start max-w-7xl mx-auto">
        <div className="flex flex-col gap-1">
            {/* Interactive Logo */}
            <div className="group cursor-default flex items-center gap-3">
              <div className="relative">
                 <div className="absolute inset-0 bg-indigo-500 blur-lg opacity-0 group-hover:opacity-40 transition-opacity duration-500 rounded-full"></div>
                 <GraduationCap className="w-10 h-10 text-indigo-400 group-hover:text-white group-hover:-translate-y-1 group-hover:rotate-12 transition-all duration-300 relative z-10" />
              </div>
              <div className="flex flex-col">
                 <div className="text-2xl font-black tracking-tighter text-white select-none leading-none group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-l group-hover:from-indigo-400 group-hover:to-cyan-400 transition-all duration-300">
                    אקדמיה
                 </div>
                 <div className="text-sm font-bold tracking-[0.2em] text-indigo-400 select-none group-hover:text-white transition-colors duration-300 group-hover:tracking-[0.3em]">
                    בתיכון
                 </div>
              </div>
            </div>
            {/* Creator Credit */}
            <div className="text-[10px] text-gray-500 pr-14 font-medium -mt-1 opacity-60 hover:opacity-100 transition-opacity select-none">
                עיצוב ופיתוח: <span className="text-indigo-400">ירין פרנק</span>
            </div>
        </div>
      </nav>

      {/* Main Content with increased spacing */}
      <main className="relative z-10 flex-grow flex flex-col items-center justify-center text-center px-4 w-full mt-4 gap-20 pb-32">
        
        {/* Hero Section */}
        <div className="relative z-20 max-w-7xl mx-auto pt-10">
            <div className="absolute -inset-10 bg-gradient-to-r from-purple-600/30 to-pink-600/30 rounded-[3rem] blur-3xl opacity-20 animate-pulse pointer-events-none"></div>
            <h1 className="relative text-7xl md:text-9xl lg:text-[10rem] font-black mb-8 tracking-tighter leading-[0.9] select-none">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#c084fc] via-[#6366f1] to-[#ec4899] animate-gradient-shift filter drop-shadow-2xl">תואר ראשון</span><br />
                <span className="text-white drop-shadow-2xl">כבר בתיכון</span>
            </h1>
            <p className="text-2xl md:text-3xl text-gray-300 font-[Rubik] mt-10 max-w-3xl mx-auto font-light border-r-4 border-indigo-500 pr-6 backdrop-blur-sm bg-black/20 py-4 rounded-l-2xl shadow-xl">
                לא צריך לבחור – גם בגרות מצטיינת וגם קרדיט אקדמי.
                <br /><span className="text-indigo-400 font-bold">העתיד שלך מתחיל עכשיו.</span>
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12 relative z-30">
                 <button 
                    onClick={() => scrollToSection('subjects-section')}
                    className="
                        bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 
                        text-white text-xl font-bold py-4 px-10 rounded-2xl 
                        shadow-lg shadow-indigo-500/25 transition-transform hover:scale-105 active:scale-95
                        inline-flex items-center justify-center cursor-pointer select-none
                    "
                 >
                    גלו את המקצועות
                 </button>
                 <button 
                    onClick={() => scrollToSection('contact-section')}
                    className="
                        bg-[#1e293b] hover:bg-[#28354a] text-white border border-white/10 
                        text-xl font-bold py-4 px-10 rounded-2xl 
                        shadow-lg transition-transform hover:scale-105 active:scale-95
                        inline-flex items-center justify-center cursor-pointer select-none
                    "
                 >
                    צרו קשר
                 </button>
            </div>
        </div>

        {/* Marquee moved here - Full width breakout */}
        <div className="w-screen relative left-1/2 -translate-x-1/2 mt-8 mb-8">
            <Marquee />
        </div>

        {/* Why Us Features (Swapped to be before Bubbles) */}
        <WhyUs />

        {/* Subjects Section (Now a Grid of Squares) */}
        <div id="subjects-section" className="w-full scroll-mt-20">
            <Bubbles onBubbleClick={handleOpenModal} selectedSubject={selectedSubject} />
        </div>

        {/* Testimonials */}
        <Testimonials />

        {/* FAQ */}
        <FAQ />

        {/* Contact Section */}
        <Contact />

      </main>

      <Footer />

      {/* Modal */}
      <Modal 
        isOpen={!!selectedSubject} 
        onClose={handleCloseModal} 
        data={currentSubjectData} 
      />
      
      {/* Scroll to Top Button */}
      <ScrollToTop />
    </div>
  );
};

export default App;
