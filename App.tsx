import React, { useState } from 'react';
import { Spotlight } from './components/Spotlight';
import { Bubbles } from './components/Bubbles';
import { Marquee } from './components/Marquee';
import { Modal } from './components/Modal';
import { WhyUs } from './components/WhyUs';
import { Testimonials } from './components/Testimonials';
import { FAQ } from './components/FAQ';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { SubjectKey } from './types';
import { SUBJECTS } from './constants';

const App: React.FC = () => {
  const [selectedSubject, setSelectedSubject] = useState<SubjectKey | null>(null);

  const handleOpenModal = (key: SubjectKey) => {
    setSelectedSubject(key);
  };

  const handleCloseModal = () => {
    setSelectedSubject(null);
  };

  const scrollToBubbles = () => {
    document.getElementById('subjects-section')?.scrollIntoView({ behavior: 'smooth' });
  };
  
  const scrollToContact = () => {
    document.getElementById('contact-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const currentSubjectData = selectedSubject ? SUBJECTS[selectedSubject] : null;

  return (
    <div className="min-h-screen relative flex flex-col font-[Heebo] overflow-hidden bg-[#050510]">
      {/* Background Effects */}
      <Spotlight />
      <div className="fixed inset-0 z-0 pointer-events-none opacity-20" 
           style={{ 
             backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)`,
             backgroundSize: '50px 50px'
           }}>
      </div>

      {/* Navigation */}
      <nav className="relative z-10 w-full p-6 flex justify-between items-center max-w-7xl mx-auto">
        <div className="text-2xl font-bold tracking-tighter text-white select-none">
          אקדמיה<span className="text-indigo-400">.בתיכון</span>
        </div>
        <button onClick={scrollToContact} className="bg-white/10 hover:bg-white/20 text-white px-6 py-2 rounded-full text-sm font-medium transition-colors border border-white/10 backdrop-blur-sm">
          הרשמה לתוכנית
        </button>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 flex-grow flex flex-col items-center justify-center text-center px-4 w-full mt-4">
        
        {/* Hero Section */}
        <div className="mb-16 relative z-20 max-w-7xl mx-auto">
            <div className="absolute -inset-10 bg-gradient-to-r from-purple-600/30 to-pink-600/30 rounded-[3rem] blur-3xl opacity-20 animate-pulse"></div>
            <h1 className="relative text-7xl md:text-9xl lg:text-[10rem] font-black mb-8 tracking-tighter leading-[0.9] select-none">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#c084fc] via-[#6366f1] to-[#ec4899] animate-gradient-shift filter drop-shadow-2xl">תואר ראשון</span><br />
                <span className="text-white drop-shadow-2xl">כבר בתיכון</span>
            </h1>
            <p className="text-2xl md:text-3xl text-gray-300 font-[Rubik] mt-10 max-w-3xl mx-auto font-light border-r-4 border-indigo-500 pr-6 backdrop-blur-sm bg-black/20 py-4 rounded-l-2xl shadow-xl">
                לא צריך לבחור – גם בגרות מצטיינת וגם קרדיט אקדמי.
                <br /><span className="text-indigo-400 font-bold">העתיד שלך מתחיל עכשיו.</span>
            </p>

            {/* CTAs (Image 3) */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
                 <button onClick={scrollToBubbles} className="bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white text-xl font-bold py-4 px-10 rounded-2xl shadow-lg shadow-indigo-500/25 transition-transform hover:scale-105 active:scale-95">
                    גלו את המקצועות
                 </button>
                 <button onClick={scrollToContact} className="bg-[#1e293b] hover:bg-[#28354a] text-white border border-white/10 text-xl font-bold py-4 px-10 rounded-2xl shadow-lg transition-transform hover:scale-105 active:scale-95">
                    צרו קשר
                 </button>
            </div>
        </div>

        {/* Bubbles Section */}
        <div id="subjects-section" className="w-full">
            <Bubbles onBubbleClick={handleOpenModal} />
        </div>

        {/* Why Us Features */}
        <WhyUs />

        {/* Testimonials */}
        <Testimonials />

        {/* FAQ */}
        <FAQ />

        {/* Contact Section */}
        <Contact />

      </main>

      {/* Marquee Footer */}
      <div className="w-full bg-gradient-to-r from-indigo-900/50 to-purple-900/50 border-y border-white/5 py-6 relative z-10 backdrop-blur-sm">
        <Marquee />
      </div>

      <Footer />

      {/* Modal */}
      <Modal 
        isOpen={!!selectedSubject} 
        onClose={handleCloseModal} 
        data={currentSubjectData} 
      />
    </div>
  );
};

export default App;