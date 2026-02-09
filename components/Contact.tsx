
import React from 'react';
import { Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react';

export const Contact: React.FC = () => {
    const whatsappNumber = "972524228831";
    const whatsappMessage = "שלום ירין, אני מתעניין בתוכנית ״אקדמיה בתיכון״ אשמח לשמוע פרטים נוספים";
    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    return (
        <section id="contact-section" className="py-20 px-4 relative z-10 max-w-7xl mx-auto">
            {/* Header matches Testimonials style */}
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
                    בואו <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 animate-gradient-shift">נדבר</span>
                </h2>
                <p className="text-gray-400 text-lg">השאירו פרטים ונחזור אליכם בהקדם עם כל המידע</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Left Side: WhatsApp & Info (Desktop: Order 1, Mobile Order 2) */}
                <div className="lg:col-span-4 space-y-6 order-2 lg:order-1">
                    
                    {/* WhatsApp Box */}
                    <div className="
                        group bg-[#0f172a]/40 backdrop-blur-md border border-white/10 rounded-3xl p-8 
                        text-center flex flex-col items-center justify-center h-80
                        transition-all duration-500 hover:border-green-500/50 hover:shadow-[0_0_50px_-10px_rgba(34,197,94,0.2)]
                    ">
                         <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-green-500/20 transition-all duration-300">
                            <MessageCircle className="w-10 h-10 text-green-500" />
                         </div>
                         <h3 className="text-2xl font-bold text-white mb-2">פנו אלינו בוואטסאפ</h3>
                         <p className="text-gray-400 mb-8 group-hover:text-gray-300 transition-colors">לתשובות מהירות ושיחה אישית</p>
                         <a 
                            href={whatsappLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="
                                bg-[#1e2f25] text-green-500 border border-green-800/50 py-3 px-8 rounded-xl font-bold w-full 
                                flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer
                                hover:bg-green-600 hover:text-white hover:border-green-500 hover:shadow-lg hover:shadow-green-500/20
                            "
                         >
                            שלחו הודעה ב-WhatsApp
                         </a>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-4">
                        {[
                            { icon: <Mail className="w-6 h-6 text-cyan-500" />, label: 'אימייל', value: 'gal_y@bialik.ort.org.il', ltr: true },
                            { icon: <Phone className="w-6 h-6 text-purple-500" />, label: 'טלפון', value: '052-4228831 (ירין פרנק)', ltr: false },
                            { icon: <MapPin className="w-6 h-6 text-teal-500" />, label: 'כתובת', value: 'ניר עם 3, קריית ביאליק', ltr: false }
                        ].map((item, idx) => (
                            <div key={idx} className="
                                group bg-[#0f172a]/40 backdrop-blur-md p-4 rounded-2xl flex items-center gap-4 border border-white/5
                                transition-all duration-300 hover:border-indigo-500/30 hover:bg-[#0f172a]/70 hover:translate-x-1
                            ">
                                <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center shrink-0 border border-white/5 group-hover:border-white/20 transition-colors">
                                    {item.icon}
                                </div>
                                <div className="text-right">
                                    <div className="text-gray-400 text-sm">{item.label}</div>
                                    <div className="text-white font-medium group-hover:text-indigo-200 transition-colors" dir={item.ltr ? "ltr" : "rtl"}>{item.value}</div>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>

                {/* Right Side: Form (Desktop: Order 2, Mobile Order 1) */}
                <div className="
                    lg:col-span-8 bg-[#0f172a]/40 backdrop-blur-md border border-white/10 rounded-3xl p-6 md:p-10 order-1 lg:order-2
                    transition-all duration-500 hover:border-cyan-500/30 hover:shadow-[0_0_60px_-15px_rgba(8,145,178,0.15)]
                ">
                    <form className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2 text-right">
                                <label className="text-white text-sm font-medium">שם מלא</label>
                                <input type="text" placeholder="הכניסו את שמכם" className="w-full bg-[#1e293b]/50 border border-white/10 rounded-xl p-4 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:bg-[#1e293b] focus:shadow-[0_0_20px_rgba(6,182,212,0.15)] transition-all text-right" />
                            </div>
                            <div className="space-y-2 text-right">
                                <label className="text-white text-sm font-medium">טלפון</label>
                                <input type="tel" placeholder="050-0000000" className="w-full bg-[#1e293b]/50 border border-white/10 rounded-xl p-4 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:bg-[#1e293b] focus:shadow-[0_0_20px_rgba(6,182,212,0.15)] transition-all text-right" dir="ltr" />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                             <div className="space-y-2 text-right">
                                <label className="text-white text-sm font-medium">אימייל</label>
                                <input type="email" placeholder="your@email.com" className="w-full bg-[#1e293b]/50 border border-white/10 rounded-xl p-4 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:bg-[#1e293b] focus:shadow-[0_0_20px_rgba(6,182,212,0.15)] transition-all text-right" dir="ltr" />
                            </div>
                             <div className="space-y-2 text-right">
                                <label className="text-white text-sm font-medium">מקצוע מועדף</label>
                                <div className="relative">
                                    <select className="w-full bg-[#1e293b]/50 border border-white/10 rounded-xl p-4 text-white appearance-none focus:outline-none focus:border-cyan-500 focus:bg-[#1e293b] focus:shadow-[0_0_20px_rgba(6,182,212,0.15)] transition-all text-right cursor-pointer">
                                        <option>מתמטיקה</option>
                                        <option>מדעי המחשב</option>
                                        <option>ביולוגיה</option>
                                        <option>פיזיקה</option>
                                        <option>כימיה</option>
                                        <option>עולם הערבים והאיסלאם</option>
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
                            <label className="text-white text-sm font-medium">הערות</label>
                            <textarea rows={4} placeholder="ספרו לנו קצת על עצמכם..." className="w-full bg-[#1e293b]/50 border border-white/10 rounded-xl p-4 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:bg-[#1e293b] focus:shadow-[0_0_20px_rgba(6,182,212,0.15)] transition-all text-right resize-none"></textarea>
                        </div>

                        <button type="button" className="
                            w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-4 rounded-xl 
                            shadow-lg shadow-indigo-500/30 transition-all duration-300 
                            hover:scale-[1.02] hover:shadow-indigo-500/50 active:scale-[0.98] 
                            flex items-center justify-center gap-2 border border-white/10
                        ">
                             שליחה
                             <Send className="w-5 h-5" />
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};
