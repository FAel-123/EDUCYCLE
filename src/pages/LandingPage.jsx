import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Leaf, BookOpen, ArrowRight, MapPin, Gift, Users, FlaskConical, Target, MoveRight, CheckCircle } from 'lucide-react';
import { TEAM_MEMBERS, FUTURE_TARGETS } from '../data/constants';
import { SettingsToggles, TeamCard } from '../components/SharedComponents';

export default function LandingPage({ t, language, setLanguage, isDark, setIsDark }) {
  const navigate = useNavigate();
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  const ceo = TEAM_MEMBERS[0];
  const subordinates = TEAM_MEMBERS.slice(1);

  return (
    <div className={`font-sans overflow-x-hidden ${isDark ? 'bg-slate-900 text-slate-100' : 'bg-slate-50 text-slate-800'}`}>
       {/* --- HERO SECTION --- */}
       <header className="relative min-h-screen flex flex-col items-center justify-center text-center px-4">
         <div className="absolute inset-0 z-0">
            <img src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=2000" className="w-full h-full object-cover" alt="Nature"/>
            <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>
         </div>
         <nav className="absolute top-0 w-full z-50 px-6 pt-8 md:pt-6 pb-4 flex justify-between items-center">
            <div className="flex items-center gap-3 font-black text-xl md:text-2xl text-white tracking-wide">
                <div className="bg-emerald-500/20 backdrop-blur-sm p-2 md:p-3 rounded-xl border border-emerald-500/50">
                    <Leaf className="text-emerald-400 w-5 h-5 md:w-6 md:h-6" strokeWidth={2.5} />
                </div>
                <span className="hidden sm:block">EDUCYCLE</span>
            </div>
            <div className="flex items-center gap-3 md:gap-5">
                <button onClick={() => scrollTo('team-section')} className="hidden md:block text-white text-sm font-bold opacity-80 hover:opacity-100 transition-opacity">Our Team</button>
                <SettingsToggles language={language} setLanguage={setLanguage} isDark={isDark} setIsDark={setIsDark} isLanding={true} />
                <button onClick={() => navigate('/login')} className="bg-emerald-600/90 backdrop-blur-md border border-emerald-500/50 text-white px-5 py-2 md:px-6 md:py-2.5 rounded-full font-bold text-xs md:text-sm hover:bg-emerald-500 transition-all shadow-lg">{t?.access || "Login"}</button>
            </div>
         </nav>
         
         <div className="relative z-10 w-full max-w-6xl mx-auto px-4 md:px-6 flex flex-col items-center justify-center h-full text-center mt-12 md:mt-0">
           <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-[10rem] font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400 leading-tight drop-shadow-2xl mb-4 md:mb-8">
               EDUCYCLE
           </h1>
           <p className="text-lg sm:text-xl md:text-3xl text-slate-100 max-w-3xl mx-auto font-medium leading-relaxed drop-shadow-md mb-10 md:mb-14">
               {t?.heroDesc || "Transforming waste into education funds."}
           </p>
           <button onClick={() => scrollTo('about-section')} className="px-6 py-3 md:px-8 md:py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white font-bold rounded-full text-sm md:text-lg transition-all flex items-center gap-3 mx-auto shadow-2xl active:scale-95">
               <CheckCircle className="text-emerald-400 w-5 h-5 md:w-6 md:h-6" /> {t?.explore || "Explore Mission"} <ArrowRight className="w-5 h-5 md:w-6 md:h-6"/>
           </button>
         </div>
       </header>
       
       {/* --- ABOUT SECTION --- */}
       <section id="about-section" className={`py-16 md:py-24 ${isDark ? 'bg-slate-900' : 'bg-white'}`}>
         <div className="max-w-7xl mx-auto px-6">
            <div className="mb-12 max-w-2xl">
                <h2 className="text-3xl md:text-4xl font-black mb-4">{t?.aboutTitle || "About Us"}</h2>
                <p className={`text-base md:text-lg leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{t?.aboutDesc || "Connecting sustainability with education."}</p>
            </div>
            <div className="flex overflow-x-auto gap-4 md:gap-6 pb-8 snap-x scrollbar-hide md:grid md:grid-cols-2 lg:grid-cols-4 md:pb-0 md:overflow-visible">
                {[
                    {t: t?.cat1, d: t?.desc1, i: MapPin, c: "bg-emerald-500", img: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?q=80&w=800"}, 
                    {t: t?.cat2, d: t?.desc2, i: Gift, c: "bg-orange-500", img: "https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=800"}, 
                    {t: t?.cat3, d: t?.desc3, i: Users, c: "bg-blue-500", img: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=800"}, 
                    {t: t?.cat4, d: t?.desc4, i: FlaskConical, c: "bg-purple-500", img: "https://images.unsplash.com/photo-1576086213369-97a306d36557?q=80&w=800"}
                ].map((item, idx) => (
                    <div key={idx} className="snap-center shrink-0 w-[85vw] sm:w-[60vw] md:w-auto h-[350px] md:h-[400px] rounded-3xl overflow-hidden relative group cursor-pointer shadow-xl">
                        <img src={item.img} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Card"/>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent p-6 md:p-8 flex flex-col justify-end">
                            <div className={`${item.c} w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-white shadow-lg`}><item.i size={24}/></div>
                            <h3 className="text-xl md:text-2xl font-bold text-white mb-2">{item.t}</h3>
                            <p className="text-slate-300 text-sm leading-relaxed opacity-90">{item.d}</p>
                        </div>
                    </div>
                ))}
            </div>
         </div>
       </section>

       {/* --- EXPANSION TARGETS --- */}
       <section className={`py-16 md:py-24 relative overflow-hidden ${isDark ? 'bg-slate-950' : 'bg-slate-50'}`}>
            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="mb-12 md:mb-16 text-center max-w-3xl mx-auto">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-500/30 bg-emerald-500/5 text-emerald-500 text-xs font-bold uppercase tracking-widest mb-4">
                        <Target size={14} /> Roadmap 2026-2027
                    </div>
                    <h2 className="text-3xl md:text-5xl font-black mb-4 tracking-tight">Expansion Targets</h2>
                    <p className={`text-base md:text-lg ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                        Bringing the EduCycle ecosystem to premier institutions nationwide.
                    </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                    {FUTURE_TARGETS.map((target) => (
                        <div key={target.id} className={`p-5 md:p-6 rounded-2xl border transition-all hover:shadow-lg hover:-translate-y-1 flex items-center gap-4 md:gap-5 group ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 hover:border-emerald-500/30'}`}>
                            <div className={`w-14 h-14 md:w-16 md:h-16 rounded-xl flex items-center justify-center border shadow-sm shrink-0 transition-transform group-hover:scale-110 ${target.color}`}>
                                <target.icon size={28} strokeWidth={1.5} />
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-start mb-1">
                                    <p className="text-xs font-bold uppercase tracking-wider opacity-60">{target.type}</p>
                                    <span className={`text-[10px] font-black px-2 py-1 rounded-md border bg-white/50 ${isDark ? 'text-slate-300 border-slate-700 bg-slate-800' : 'text-slate-600 border-slate-200'}`}>{target.year}</span>
                                </div>
                                <h4 className={`font-bold text-sm md:text-base leading-tight truncate ${isDark ? 'text-white' : 'text-slate-800'}`}>{target.name}</h4>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
       </section>

       {/* --- TEAM SECTION --- */}
       <section id="team-section" className={`py-16 md:py-24 ${isDark ? 'bg-slate-900' : 'bg-white'}`}>
           <div className="max-w-6xl mx-auto px-6 text-center">
               <h2 className="text-3xl md:text-4xl font-black mb-12">Our Organization</h2>
               <div className="flex flex-col items-center">
                   <div className="flex flex-col items-center mb-0 relative z-10">
                       <TeamCard member={ceo} isDark={isDark} />
                   </div>
                   <div className="h-8 w-px bg-slate-300"></div>
                   <div className="hidden md:block w-full max-w-3xl h-8 relative mb-4">
                        <div className={`absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 ${isDark ? 'bg-slate-700' : 'bg-slate-300'}`}></div>
                        <div className={`absolute left-[16%] right-[16%] top-1/2 h-px -translate-y-1/2 ${isDark ? 'bg-slate-700' : 'bg-slate-300'}`}></div>
                        <div className={`absolute left-[16%] top-1/2 bottom-0 w-px ${isDark ? 'bg-slate-700' : 'bg-slate-300'}`}></div>
                        <div className={`absolute right-[16%] top-1/2 bottom-0 w-px ${isDark ? 'bg-slate-700' : 'bg-slate-300'}`}></div>
                   </div>
                   <div className="flex flex-wrap justify-center gap-6 md:gap-10 w-full relative">
                       <div className="md:hidden absolute top-0 left-[20%] right-[20%] h-px bg-slate-300 -translate-y-4"></div>
                       {subordinates.map((m, idx) => (
                           <div key={idx} className="flex flex-col items-center relative">
                               <div className="hidden md:block h-8 w-px mb-2 bg-slate-300"></div>
                               <div className="md:hidden h-4 w-px bg-slate-300 absolute -top-4"></div>
                               <TeamCard member={m} isDark={isDark} />
                           </div>
                       ))}
                   </div>
               </div>
           </div>
       </section>
    </div>
  );
}