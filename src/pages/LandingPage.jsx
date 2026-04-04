import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Leaf, ArrowRight } from 'lucide-react';
import { btnGlassResponsive, SettingsToggles } from '../components/SharedComponents';

export default function LandingPage({ language, setLanguage, isDark, setIsDark }) {
  const navigate = useNavigate();
  return (
    <div className="w-full flex flex-col min-h-screen relative bg-slate-900 overflow-hidden">
       <div className="absolute inset-0 z-0">
           <img src="https://images.unsplash.com/photo-1501854140801-50d01698950b?q=80&w=2000&auto=format&fit=crop" className="w-full h-full object-cover" alt="Background"/>
           <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
       </div>
       <nav className="relative z-50 flex justify-between items-center px-4 sm:px-6 md:px-16 py-6 md:py-8 w-full text-white">
          <div className="flex items-center gap-2 sm:gap-3 font-black text-xl sm:text-2xl tracking-tight cursor-pointer">
              <div className="bg-white/20 p-2 rounded-full backdrop-blur-md border border-white/30"><Leaf size={20} className="text-white sm:w-6 sm:h-6" /></div>
              <span>EDUCYCLE</span>
          </div>
          <div className="flex items-center gap-3 sm:gap-6 font-semibold text-xs sm:text-sm drop-shadow-md">
              <button onClick={() => navigate('/login')} className={`${btnGlassResponsive} px-4 sm:px-8 py-2 sm:py-3 text-[10px] sm:text-xs uppercase tracking-widest`}>Access</button>
              <div className="hidden sm:flex items-center"><SettingsToggles language={language} setLanguage={setLanguage} isDark={true} setIsDark={setIsDark} /></div>
          </div>
       </nav>
       <main className="relative z-10 flex-1 flex items-center px-6 md:px-16 w-full max-w-[1400px] mx-auto pb-10 md:pb-20">
           <div className="max-w-3xl text-left anim-fade-up">
               <h1 className="text-5xl sm:text-6xl md:text-[6rem] font-black tracking-tighter text-white leading-[1.1] md:leading-[1] mb-6 md:mb-8 drop-shadow-2xl">
                   Start the energy <br/>revolution from <br/>
                   <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-200">your campus.</span>
               </h1>
               <p className="text-base sm:text-lg md:text-2xl text-white/90 font-medium leading-relaxed mb-8 md:mb-12 drop-shadow-lg max-w-2xl">
                   Sustainable technologies have never been so accessible. Produce, exchange, and track eco-points maximizing the power of your community.
               </p>
               <button onClick={() => navigate('/login')} className={`${btnGlassResponsive} w-full sm:w-auto px-8 md:px-10 py-4 md:py-5 text-xs md:text-sm uppercase tracking-widest shadow-[0_10px_40px_rgba(0,0,0,0.5)]`}>
                   Initialize Sequence <ArrowRight size={18} className="md:w-5 md:h-5"/>
               </button>
           </div>
       </main>
    </div>
  );
}