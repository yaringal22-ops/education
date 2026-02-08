import React from 'react';
import { Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react';

export const Contact: React.FC = () => {
    return (
        <section id="contact-section" className="py-20 px-4 relative z-10 max-w-7xl mx-auto">
            <div className="text-center mb-16">
                <h2 className="text-5xl md:text-7xl font-black mb-4 text-white uppercase tracking-tight">
                    <span className="text-cyan-400">בואו</span> <span className="text-purple-400">נדבר</span>
                </h2>
                <p className="text-gray-400 text-xl max-w-2xl mx-auto">
                    השאירו פרטים ונחזור אליכם בהקדם עם כל המידע שתצטרכו
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Left Side: WhatsApp & Info (Desktop: Order 1, Mobile Order 2) */}
                <div className="lg:col-span-4 space-y-6 order-2 lg:order-1">
                    
                    {/* WhatsApp Box */}
                    <div className="bg-[#0f172a] border border-white/10 rounded-3xl p-8 text-center flex flex-col items-center justify-center h-80">
                         <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-6">
                            <MessageCircle className="w-8 h-8 text-green-500" />
                         </div>
                         <h3 className="text-2xl font-bold text-white mb-2">פנו אלינו בוואטסאפ</h3>
                         <p className="text-gray-400 mb-8">לתשובות מהירות ושיחה אישית</p>
                         <button className="bg-[#1e2f25] hover:bg-[#263c30] text-green-500 border border-green-800/50 py-3 px-8 rounded-xl font-bold transition-colors w-full flex items-center justify-center gap-2">
                            שלחו הודעה ב-WhatsApp
                         </button>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-4">
                        <div className="text-right mb-4">
                            <h3 className="text-2xl font-bold text-white mb-2">פרטי התקשרות</h3>
                            <p className="text-gray-400">אנחנו כאן לכל שאלה. אל תהססו לפנות אלינו.</p>
                        </div>

                        <div className="bg-[#0f172a] p-4 rounded-xl flex items-center gap-4 border border-white/5">
                            <div className="w-12 h-12 bg-[#0d2830] rounded-xl flex items-center justify-center shrink-0">
                                <Mail className="w-6 h-6 text-cyan-500" />
                            </div>
                            <div className="text-right">
                                <div className="text-gray-400 text-sm">אימייל</div>
                                <div className="text-white font-medium" dir="ltr">info@academia-highschool.co.il</div>
                            </div>
                        </div>

                        <div className="bg-[#0f172a] p-4 rounded-xl flex items-center gap-4 border border-white/5">
                            <div className="w-12 h-12 bg-[#1e1a2e] rounded-xl flex items-center justify-center shrink-0">
                                <Phone className="w-6 h-6 text-purple-500" />
                            </div>
                            <div className="text-right">
                                <div className="text-gray-400 text-sm">טלפון</div>
                                <div className="text-white font-medium" dir="ltr">03-123-4567</div>
                            </div>
                        </div>

                         <div className="bg-[#0f172a] p-4 rounded-xl flex items-center gap-4 border border-white/5">
                            <div className="w-12 h-12 bg-[#0d2830] rounded-xl flex items-center justify-center shrink-0">
                                <MapPin className="w-6 h-6 text-teal-500" />
                            </div>
                            <div className="text-right">
                                <div className="text-gray-400 text-sm">כתובת</div>
                                <div className="text-white font-medium">רחוב האוניברסיטה 1, תל אביב</div>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Right Side: Form (Desktop: Order 2, Mobile Order 1) */}
                <div className="lg:col-span-8 bg-[#0f172a] border border-white/10 rounded-3xl p-6 md:p-10 order-1 lg:order-2">
                    <form className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2 text-right">
                                <label className="text-white text-sm">שם מלא</label>
                                <input type="text" placeholder="הכניסו את שמכם" className="w-full bg-[#1e293b] border border-white/5 rounded-xl p-4 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-colors text-right" />
                            </div>
                            <div className="space-y-2 text-right">
                                <label className="text-white text-sm">טלפון</label>
                                <input type="tel" placeholder="050-0000000" className="w-full bg-[#1e293b] border border-white/5 rounded-xl p-4 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-colors text-right" dir="ltr" />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                             <div className="space-y-2 text-right">
                                <label className="text-white text-sm">אימייל</label>
                                <input type="email" placeholder="your@email.com" className="w-full bg-[#1e293b] border border-white/5 rounded-xl p-4 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-colors text-right" dir="ltr" />
                            </div>
                             <div className="space-y-2 text-right">
                                <label className="text-white text-sm">מקצוע מועדף</label>
                                <div className="relative">
                                    <select className="w-full bg-[#1e293b] border border-white/5 rounded-xl p-4 text-white appearance-none focus:outline-none focus:border-cyan-500 transition-colors text-right">
                                        <option>מתמטיקה</option>
                                        <option>מדעי המחשב</option>
                                        <option>ביולוגיה</option>
                                        <option>פיזיקה</option>
                                        <option>כימיה</option>
                                        <option>מדעי הרוח</option>
                                    </select>
                                    <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
                                        <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-2 text-right">
                            <label className="text-white text-sm">הערות</label>
                            <textarea rows={4} placeholder="ספרו לנו קצת על עצמכם..." className="w-full bg-[#1e293b] border border-white/5 rounded-xl p-4 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-colors text-right resize-none"></textarea>
                        </div>

                        <button type="button" className="w-full bg-[#3b82f6] hover:bg-blue-600 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-blue-500/20 active:scale-[0.98] flex items-center justify-center gap-2">
                             שליחה
                             <Send className="w-5 h-5" />
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};