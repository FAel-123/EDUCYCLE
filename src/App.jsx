import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import { 
  Leaf, ArrowRight, ArrowLeft, LayoutDashboard, History, 
  LogOut, Plus, Minus, CheckCircle, XCircle, X, MapPin, Loader2, 
  Megaphone, Zap, CloudRain, ChevronRight, Calendar,
  Coffee, FileText, Database, Smartphone, Lock, 
  ShieldCheck, TrendingUp, Heart,
  ShoppingBag, Star, Briefcase, Cpu, Camera, Truck,
  Sun, Moon, Settings, CreditCard, HeartHandshake, Package, User, Eye, EyeOff
} from 'lucide-react';

import { supabase } from './supabaseClient';

// ==========================================
// 1. CONSTANTS & DATA
// ==========================================
const getLocalISOString = (daysOffset = 0) => { const d = new Date(); d.setDate(d.getDate() - daysOffset); return d.toISOString().split('T')[0]; };

const WASTE_OPTIONS = [
    { id: 'Plastic', icon: Coffee, rate: 10 }, 
    { id: 'Paper', icon: FileText, rate: 5 }, 
    { id: 'Tin', icon: Database, rate: 15 }, 
    { id: 'E-Waste', icon: Smartphone, rate: 50 }
];

const INITIAL_LOCATIONS = [
    { id: 1, name: "Student Library (Foyer)", votes: 145 },
    { id: 2, name: "Sports Complex", votes: 89 },
    { id: 3, name: "Faculty of Engineering", votes: 210 }
];

const LEADERBOARD_DATA = [
    { rank: 1, name: "Faculty of Engineering", points: 24500 },
    { rank: 2, name: "Block A Hostel", points: 19800 },
    { rank: 3, name: "Science Faculty", points: 15430 },
    { rank: 4, name: "Business School", points: 12100 },
];

const LANG = {
  en: { access: "Access Portal", welcome: "Welcome," },
  ms: { access: "Akses Portal", welcome: "Selamat Datang," }
};

// ==========================================
// 2. SHARED COMPONENTS (RESPONSIVE GLASSMORPHISM)
// ==========================================
const glassClass = (isDark) => isDark ? 'bg-slate-950/40 backdrop-blur-2xl border border-white/10 shadow-2xl' : 'bg-white/70 backdrop-blur-2xl border border-white/50 shadow-xl';
const inputClass = (isDark) => `w-full bg-black/5 dark:bg-white/5 border rounded-2xl p-4 font-bold text-sm outline-none transition-all ${isDark ? 'border-white/10 focus:border-emerald-500 text-white placeholder-slate-500' : 'border-slate-200 focus:border-emerald-500 text-slate-900 placeholder-slate-400'}`;
const btnGlassResponsive = "relative overflow-hidden bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_40px_rgba(255,255,255,0.2)] shadow-[0_8px_30px_rgba(0,0,0,0.2)] active:scale-95 font-bold rounded-full flex justify-center items-center gap-2";

const Toast = ({ message, type, onClose }) => {
  useEffect(() => { const timer = setTimeout(onClose, 3000); return () => clearTimeout(timer); }, [onClose]);
  return (
    <div className={`fixed top-6 right-6 z-50 px-4 md:px-6 py-3 md:py-4 rounded-2xl flex items-center gap-3 animate-in slide-in-from-right duration-500 backdrop-blur-2xl border shadow-2xl max-w-[90vw] ${type === 'error' ? 'bg-red-950/90 border-red-500/50 text-red-200' : 'bg-emerald-950/90 border-emerald-500/50 text-emerald-200'}`}>
      {type === 'error' ? <XCircle size={20} className="shrink-0"/> : <CheckCircle size={20} className="shrink-0"/>}
      <span className="font-bold text-xs md:text-sm tracking-wide">{message}</span>
    </div>
  );
};

const ThemeToggle = ({ isDark, setIsDark }) => (
    <button onClick={setIsDark} className={`p-2 rounded-xl transition-all border ${isDark ? 'bg-white/5 border-white/10 hover:bg-white/20 text-yellow-400' : 'bg-white border-slate-200 hover:bg-slate-100 text-slate-700'}`}>
        {isDark ? <Sun size={16}/> : <Moon size={16}/>}
    </button>
);

const SettingsToggles = ({ language, setLanguage, isDark, setIsDark }) => (
    <div className={`group flex items-center rounded-xl transition-all duration-500 ease-in-out border backdrop-blur-md cursor-pointer ${isDark ? 'bg-white/10 border-white/20 hover:bg-white/20' : 'bg-white/50 border-black/10 hover:bg-white/80 hover:shadow-sm'}`}>
        <div className="p-2"><Settings size={18} className={`transition-transform duration-500 group-hover:rotate-90 ${isDark ? 'text-white' : 'text-slate-800'}`} /></div>
        <div className="flex items-center overflow-hidden max-w-0 opacity-0 group-hover:max-w-[200px] group-hover:opacity-100 transition-all duration-500 ease-in-out">
            <div className="flex items-center gap-2 pr-2 py-1 w-max">
                <button onClick={setLanguage} className={`px-3 py-1.5 rounded-lg border font-bold text-[10px] uppercase tracking-widest transition-all ${isDark ? 'text-zinc-300 border-white/20 hover:bg-white/10 hover:text-white' : 'text-slate-700 border-slate-300 hover:bg-slate-200 hover:text-slate-900'}`}>{language === 'en' ? 'EN' : 'MS'}</button>
                <ThemeToggle isDark={isDark} setIsDark={setIsDark} />
            </div>
        </div>
    </div>
);

// ---------------------------------------------------------
// COMPONENT: AI SCANNER MODAL
// ---------------------------------------------------------
const AIScannerModal = ({ isOpen, onClose, isDark }) => {
    const [scanning, setScanning] = useState(true);
    const [result, setResult] = useState(null);

    useEffect(() => {
        if (isOpen) {
            setScanning(true);
            setResult(null);
            const timer = setTimeout(() => {
                setScanning(false);
                setResult({ type: 'PET Plastic Bottle', confidence: '98.5%', estPoints: '+15 PTS' });
            }, 3500);
            return () => clearTimeout(timer);
        }
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 backdrop-blur-xl animate-in fade-in">
            <div className={`w-full max-w-md rounded-[2.5rem] md:rounded-[3rem] p-6 md:p-8 relative shadow-2xl transition-all duration-500 border ${isDark ? 'bg-slate-900/90 border-white/10' : 'bg-white/90 border-white/50'}`}>
                <button onClick={onClose} className="absolute top-4 right-4 md:top-6 md:right-6 opacity-50 hover:opacity-100 bg-black/10 rounded-full p-2 z-10"><X size={20}/></button>
                <div className="text-center mb-6 mt-4 md:mt-0">
                    <h2 className="text-xl md:text-2xl font-black tracking-tight flex items-center justify-center gap-2"><Camera className="text-emerald-500"/> AI Vision</h2>
                    <p className="text-[10px] opacity-60 font-bold uppercase tracking-widest mt-1">Smart Waste Recognition</p>
                </div>
                <div className="relative w-full h-48 md:h-64 bg-black/90 rounded-2xl md:rounded-3xl overflow-hidden border border-white/10 mb-6 flex items-center justify-center">
                    <div className="absolute top-4 left-4 w-6 h-6 border-t-4 border-l-4 border-emerald-500 rounded-tl-lg"></div>
                    <div className="absolute top-4 right-4 w-6 h-6 border-t-4 border-r-4 border-emerald-500 rounded-tr-lg"></div>
                    <div className="absolute bottom-4 left-4 w-6 h-6 border-b-4 border-l-4 border-emerald-500 rounded-bl-lg"></div>
                    <div className="absolute bottom-4 right-4 w-6 h-6 border-b-4 border-r-4 border-emerald-500 rounded-br-lg"></div>
                    {scanning ? (
                        <>
                            <div className="text-emerald-500 opacity-50 animate-pulse"><ScanIcon /></div>
                            <div className="absolute top-0 left-0 w-full h-1 bg-emerald-400 shadow-[0_0_20px_rgba(52,211,153,1)] animate-[scan_2s_ease-in-out_infinite]"></div>
                            <p className="absolute bottom-4 text-emerald-400 text-[10px] font-mono tracking-widest uppercase animate-pulse">Analyzing...</p>
                            <style>{`@keyframes scan { 0% { top: 0; } 50% { top: 100%; } 100% { top: 0; } }`}</style>
                        </>
                    ) : (
                        <div className="flex flex-col items-center animate-in zoom-in duration-300">
                            <div className="w-12 h-12 md:w-16 md:h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mb-3 border border-emerald-500/50"><CheckCircle size={28}/></div>
                            <span className="text-white font-black tracking-widest text-sm md:text-base">MATCH FOUND</span>
                        </div>
                    )}
                </div>
                <div className={`p-4 md:p-5 rounded-2xl border transition-all duration-500 ${scanning ? 'opacity-30' : 'opacity-100 bg-emerald-500/10 border-emerald-500/30'}`}>
                    {scanning ? (
                        <div className="flex items-center justify-center gap-2 text-sm font-bold opacity-50"><Loader2 className="animate-spin" size={16}/> Awaiting Data...</div>
                    ) : (
                        <div className="text-center">
                            <p className="text-[10px] font-bold uppercase tracking-widest opacity-50 mb-1">Identified Material</p>
                            <h3 className="text-lg md:text-xl font-black text-emerald-500 mb-2">{result.type}</h3>
                            <div className="flex flex-col sm:flex-row justify-between items-center gap-2 px-4 py-2 bg-black/20 rounded-xl">
                                <span className="text-xs font-bold opacity-70">Accuracy: <span className="text-white">{result.confidence}</span></span>
                                <span className="text-sm font-black text-emerald-400">{result.estPoints}</span>
                            </div>
                        </div>
                    )}
                </div>
                {!scanning && (<button onClick={onClose} className={`w-full py-3 md:py-4 mt-4 md:mt-6 rounded-xl font-black text-xs md:text-sm uppercase tracking-widest transition-all active:scale-95 shadow-xl ${isDark ? 'bg-emerald-500 text-slate-900' : 'bg-slate-900 text-white'}`}>Proceed</button>)}
            </div>
        </div>
    );
};
const ScanIcon = () => <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 7V5a2 2 0 0 1 2-2h2"></path><path d="M17 3h2a2 2 0 0 1 2 2v2"></path><path d="M21 17v2a2 2 0 0 1-2 2h-2"></path><path d="M7 21H5a2 2 0 0 1-2-2v-2"></path></svg>;

// ---------------------------------------------------------
// COMPONENT: RADIAL ECO-WHEEL
// ---------------------------------------------------------
const RadialEcoWheel = ({ onSelectWaste, isDark }) => {
    const [open, setOpen] = useState(false);
    const radius = window.innerWidth < 640 ? 70 : 85; // Responsive radius

    return (
        <div className="relative flex items-center justify-center w-full h-full min-h-[200px] md:min-h-[220px]">
            {WASTE_OPTIONS.map((item, index) => {
                const angle = (index * (360 / WASTE_OPTIONS.length)) * (Math.PI / 180);
                const x = open ? Math.cos(angle) * radius : 0;
                const y = open ? Math.sin(angle) * radius : 0;
                return (
                    <button key={item.id} onClick={() => { setOpen(false); onSelectWaste(item.id); }} className={`absolute z-10 w-12 h-12 md:w-14 md:h-14 rounded-full shadow-xl flex items-center justify-center border-2 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group ${isDark ? 'bg-slate-800 border-slate-600 text-slate-300 hover:border-emerald-400 hover:text-emerald-400' : 'bg-white border-slate-200 text-slate-600 hover:border-emerald-500 hover:text-emerald-500'}`} style={{ transform: `translate(${x}px, ${y}px) scale(${open ? 1 : 0.4})`, opacity: open ? 1 : 0, transitionDelay: `${open ? index * 40 : 0}ms` }}>
                        <item.icon size={18} strokeWidth={2} className="md:w-5 md:h-5"/>
                        <span className="absolute -bottom-6 md:-bottom-7 text-[8px] md:text-[9px] font-bold tracking-widest uppercase bg-black/80 text-white px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">{item.id}</span>
                    </button>
                );
            })}
            {!open && <div className="absolute w-16 h-16 md:w-20 md:h-20 bg-emerald-500/30 rounded-full animate-ping"></div>}
            <button onClick={() => setOpen(!open)} className={`relative z-20 w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center transition-all duration-300 shadow-[0_0_30px_rgba(16,185,129,0.5)] ${open ? 'bg-red-500 text-white rotate-45 hover:bg-red-600 hover:shadow-red-500/50' : 'bg-emerald-500 text-white hover:bg-emerald-400 hover:scale-105 active:scale-95'}`}><Plus size={32} strokeWidth={2.5}/></button>
            <div className={`absolute bottom-0 md:bottom-2 text-center transition-all duration-300 ${open ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0'}`}><p className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest opacity-50 mt-4">Tap to Recycle</p></div>
        </div>
    );
};

// ---------------------------------------------------------
// COMPONENT: PAYMENT GATEWAY
// ---------------------------------------------------------
const PaymentModal = ({ isOpen, onClose, onPaymentSuccess, isDark }) => {
    const [amount, setAmount] = useState(50);
    const [method, setMethod] = useState('fpx');
    const [status, setStatus] = useState('idle'); 
    if (!isOpen) return null;
    const handlePay = () => {
        setStatus('processing');
        let paymentLink = method === 'fpx' ? "https://toyyibpay.com" : "https://stripe.com"; 
        window.open(paymentLink, '_blank');
        setTimeout(() => {
            setStatus('success');
            setTimeout(() => { onPaymentSuccess(amount); setStatus('idle'); onClose(); }, 3000);
        }, 2000);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 backdrop-blur-xl animate-in fade-in">
            <div className={`w-full max-w-md rounded-[2.5rem] p-6 md:p-8 relative shadow-2xl transition-all duration-500 ${glassClass(isDark)}`}>
                {status === 'idle' && (
                    <>
                        <button onClick={onClose} className="absolute top-4 right-4 md:top-6 md:right-6 opacity-50 hover:opacity-100 bg-black/10 rounded-full p-2"><X size={20}/></button>
                        <div className="text-center mb-6 mt-4 md:mt-0">
                            <div className="w-14 h-14 md:w-16 md:h-16 mx-auto bg-emerald-500/20 text-emerald-500 border border-emerald-500/30 rounded-2xl flex items-center justify-center mb-3"><HeartHandshake size={24}/></div>
                            <h2 className="text-xl md:text-2xl font-black tracking-tight">Support Our Mission</h2>
                            <p className="text-[10px] md:text-xs opacity-60 font-bold uppercase tracking-widest mt-1">Select Donation Amount</p>
                        </div>
                        <div className="grid grid-cols-3 gap-2 md:gap-3 mb-6">
                            {[10, 50, 100].map(val => (
                                <button key={val} onClick={() => setAmount(val)} className={`py-2 md:py-3 rounded-xl font-black text-base md:text-lg border-2 transition-all ${amount === val ? 'border-emerald-500 bg-emerald-500/20 text-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.2)]' : isDark ? 'border-white/10 text-white hover:bg-white/5' : 'border-slate-200 text-slate-800 hover:bg-slate-50'}`}>RM{val}</button>
                            ))}
                        </div>
                        <div className="mb-6">
                            <p className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest opacity-50 mb-3 text-center">Payment Method</p>
                            <div className="grid grid-cols-2 gap-3">
                                <div onClick={() => setMethod('fpx')} className={`p-3 md:p-4 rounded-xl border-2 text-center cursor-pointer flex flex-col items-center gap-2 transition-all ${method === 'fpx' ? 'border-blue-500 bg-blue-500/10 text-blue-500' : isDark ? 'border-white/10 opacity-50 hover:opacity-100' : 'border-slate-200 opacity-50 hover:opacity-100'}`}><Building2 size={20}/><span className="text-[10px] md:text-xs font-bold">FPX Online</span></div>
                                <div onClick={() => setMethod('card')} className={`p-3 md:p-4 rounded-xl border-2 text-center cursor-pointer flex flex-col items-center gap-2 transition-all ${method === 'card' ? 'border-purple-500 bg-purple-500/10 text-purple-500' : isDark ? 'border-white/10 opacity-50 hover:opacity-100' : 'border-slate-200 opacity-50 hover:opacity-100'}`}><CreditCard size={20}/><span className="text-[10px] md:text-xs font-bold">Card</span></div>
                            </div>
                        </div>
                        <button onClick={handlePay} className={`w-full py-4 rounded-2xl font-black text-xs md:text-sm tracking-widest uppercase transition-all active:scale-95 shadow-xl flex justify-center items-center gap-2 ${isDark ? 'bg-emerald-500 text-slate-900 hover:bg-emerald-400' : 'bg-slate-900 text-white'}`}>Pay RM{amount}.00 <ArrowRight size={16}/></button>
                    </>
                )}
                {status === 'processing' && (<div className="py-12 text-center flex flex-col items-center"><Loader2 size={40} className="text-emerald-500 animate-spin mb-6" /><h3 className="text-lg md:text-xl font-black tracking-tight">Redirecting...</h3></div>)}
                {status === 'success' && (<div className="py-12 text-center flex flex-col items-center animate-in zoom-in"><div className="w-20 h-20 bg-emerald-500 text-white rounded-full flex items-center justify-center mb-6"><CheckCircle size={40}/></div><h3 className="text-2xl md:text-3xl font-black text-emerald-500">Logged</h3><p className="text-xs md:text-sm font-bold opacity-80 mt-2">Thank you!</p></div>)}
            </div>
        </div>
    );
};

// ==========================================
// MODALS (SHOP, ECOCUBE)
// ==========================================
const EcoCubeModal = ({ isOpen, onClose, isDark, topLocations = [] }) => {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 backdrop-blur-md">
            <div className={`w-full max-w-lg p-6 md:p-8 rounded-[2rem] md:rounded-[2.5rem] relative shadow-2xl ${glassClass(isDark)}`}>
                <button onClick={onClose} className="absolute top-4 right-4 opacity-50 hover:opacity-100 bg-black/10 rounded-full p-2"><X size={20}/></button>
                <div className="flex flex-col sm:flex-row items-center gap-4 mb-6 sm:mb-8 mt-4 sm:mt-0 text-center sm:text-left">
                    <div className="bg-emerald-500/20 border border-emerald-500/30 p-3 sm:p-4 rounded-2xl text-emerald-500"><Package size={24} className="sm:w-7 sm:h-7"/></div>
                    <div><h3 className="text-xl sm:text-2xl font-black tracking-tight">Eco-Cube Matrix</h3><p className="text-[10px] sm:text-xs opacity-60 font-bold tracking-widest uppercase mt-1">Active Drop Zones</p></div>
                </div>
                <div className={`rounded-2xl sm:rounded-3xl border overflow-x-auto mb-4 sm:mb-8 ${isDark ? 'border-white/10' : 'border-black/5'}`}>
                    <table className="w-full text-xs sm:text-sm text-left min-w-[300px]">
                        <thead className={isDark ? 'bg-white/5' : 'bg-black/5'}><tr><th className="p-4 sm:p-5 font-bold opacity-60 uppercase tracking-widest text-[9px] sm:text-[10px]">Rank</th><th className="p-4 sm:p-5 font-bold opacity-60 uppercase tracking-widest text-[9px] sm:text-[10px]">Coordinates</th></tr></thead>
                        <tbody className={`divide-y ${isDark ? 'divide-white/5' : 'divide-black/5'}`}>{topLocations.map((loc, idx) => (<tr key={idx} className="transition-colors hover:bg-white/5"><td className="p-4 sm:p-5 font-black text-emerald-500 text-base sm:text-lg">0{idx+1}</td><td className="p-4 sm:p-5 font-bold text-sm sm:text-base">{loc.name}</td></tr>))}</tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

const ShopModal = ({ isOpen, onClose, products = [], isDark }) => {
    const [purchasing, setPurchasing] = useState(null);
    if (!isOpen) return null;
    const handleBuy = (id) => { setPurchasing(id); setTimeout(() => { setPurchasing(null); alert("Order Placed!"); }, 1000); };
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 backdrop-blur-md py-10">
            <div className={`w-full max-w-3xl p-6 md:p-8 rounded-[2rem] md:rounded-[3rem] shadow-2xl relative max-h-full flex flex-col ${glassClass(isDark)}`}>
                <button onClick={onClose} className="absolute top-4 right-4 md:top-6 md:right-6 opacity-50 hover:opacity-100 bg-black/10 rounded-full p-2"><X size={20}/></button>
                <div className="flex flex-col sm:flex-row items-center gap-4 mb-6 sm:mb-10 mt-4 sm:mt-0 text-center sm:text-left">
                    <div className="bg-orange-500/20 border border-orange-500/30 p-3 sm:p-4 rounded-2xl text-orange-500"><ShoppingBag size={24} className="sm:w-7 sm:h-7"/></div>
                    <div><h3 className="text-xl sm:text-2xl font-black tracking-tight">Eco Market</h3><p className="text-[10px] sm:text-xs opacity-60 font-bold tracking-widest uppercase mt-1">Redeem Merchandise</p></div>
                </div>
                <div className="overflow-y-auto flex-1 pr-2 pb-4">
                    {products.length === 0 ? <p className="text-center py-10 opacity-50 font-bold text-sm">Inventory Empty.</p> : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                            {products.map(p => (
                                <div key={p.id} className={`p-4 md:p-5 rounded-2xl md:rounded-3xl border flex flex-col transition-all hover:-translate-y-1 hover:border-emerald-500 ${isDark ? 'bg-white/5 border-white/10' : 'bg-white/50 border-black/5'}`}>
                                    <div className="h-32 md:h-36 bg-black/10 rounded-xl md:rounded-2xl mb-4 overflow-hidden"><img src={p.img} className="w-full h-full object-cover"/></div>
                                    <h4 className="font-black text-sm md:text-base mb-1 truncate">{p.name}</h4>
                                    <div className="flex justify-between items-end mt-auto pt-3 border-t border-black/5 dark:border-white/10">
                                        <div><p className="text-[8px] md:text-[10px] font-bold uppercase tracking-widest opacity-50 mb-1">{p.sold || 0} Acquired</p><p className="text-emerald-500 font-black text-xs md:text-sm">{p.price}</p></div>
                                        <button onClick={() => handleBuy(p.id)} className="bg-emerald-500 text-white p-2.5 md:p-3 rounded-lg md:rounded-xl hover:bg-emerald-400 transition-transform active:scale-95 shadow-lg shadow-emerald-500/30">{purchasing === p.id ? <Loader2 size={16} className="animate-spin"/> : <ShoppingBag size={16}/>}</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

// ==========================================
// 3. MAIN APP COMPONENT
// ==========================================
export default function App() {
  const [currentUser, setCurrentUser] = useState(() => { try { const saved = localStorage.getItem('educycle_user'); return saved ? JSON.parse(saved) : null; } catch(e) { return null; } });
  const [appLang, setAppLang] = useState(() => { try { return localStorage.getItem('educycle_lang') || 'en'; } catch(e) { return 'en'; } }); 
  const [isDarkMode, setIsDarkMode] = useState(() => { try { return localStorage.getItem('educycle_theme') === 'dark'; } catch(e) { return true; } });
  
  const [dbRequests, setDbRequests] = useState([]);
  const [dbEvents, setDbEvents] = useState([]);
  const [dbNews, setDbNews] = useState([]);
  const [dbProducts, setDbProducts] = useState([]);
  
  const [companyFund, setCompanyFund] = useState(() => {
      try { const saved = localStorage.getItem('educycle_fund'); return saved ? parseInt(saved) : 3250; } catch(e) { return 3250; }
  });
  const fundGoal = 10000;

  useEffect(() => { localStorage.setItem('educycle_fund', companyFund); }, [companyFund]);

  const fetchData = async () => {
    const DUMMY_REQUESTS = [
        { id: 101, student: "Sarah Lee", type: "Plastic", weight: 5.5, points: 55, status: "Approved", date: getLocalISOString(0), method: "Pickup", location: "Hostel Block A" },
        { id: 102, student: "Muhamad Amir", type: "Paper", weight: 12.0, points: 60, status: "Approved", date: getLocalISOString(0), method: "Drop-off", location: "Library" },
    ];
    
    const DUMMY_EVENTS = [
        { id: 1, title: "Beach Cleanup Vol. 2", date: getLocalISOString(5), loc: "Pantai Merdeka", img: "https://images.unsplash.com/photo-1618477461853-cf6ed80fabe5?q=80&w=800" },
        { id: 2, title: "E-Waste Collection Drive", date: getLocalISOString(10), loc: "Student Mall", img: "https://images.unsplash.com/photo-1595278069441-2cf29f8005a4?q=80&w=800" }
    ];

    const DUMMY_NEWS = [
        { id: 1, title: "New Eco-Cube Deployed", content: "We have added a new smart bin at the Engineering Faculty. Start dropping your e-waste today!", date: getLocalISOString(1) },
        { id: 2, title: "Double Points Weekend!", content: "Earn 2x points for all plastic recycling this coming weekend.", date: getLocalISOString(3) }
    ];

    const DUMMY_PRODUCTS = [
        { id: 1, name: "Eco Canvas Tote", price: "2000 pts", sold: 45, img: "https://images.unsplash.com/photo-1597348989645-46b190ce4918?q=80&w=800" },
        { id: 2, name: "Bamboo Flask", price: "3500 pts", sold: 12, img: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?q=80&w=800" }
    ];

    try {
        const { data: reqs } = await supabase.from('requests').select('*').order('id', { ascending: false });
        const { data: evs } = await supabase.from('events').select('*').order('id', { ascending: false });
        const { data: news } = await supabase.from('news').select('*').order('id', { ascending: false });
        const { data: prods } = await supabase.from('products').select('*');

        setDbRequests([...(reqs || []), ...DUMMY_REQUESTS]);
        setDbEvents([...(evs || []), ...DUMMY_EVENTS]);
        setDbNews([...(news || []), ...DUMMY_NEWS]);
        setDbProducts([...(prods || []), ...DUMMY_PRODUCTS]);
    } catch(e) { 
        setDbRequests(DUMMY_REQUESTS);
        setDbEvents(DUMMY_EVENTS);
        setDbNews(DUMMY_NEWS);
        setDbProducts(DUMMY_PRODUCTS);
    }
  };

  useEffect(() => { fetchData(); const interval = setInterval(fetchData, 5000); return () => clearInterval(interval); }, []);

  const handleSetUser = (user) => { setCurrentUser(user); if(user) localStorage.setItem('educycle_user', JSON.stringify(user)); else localStorage.removeItem('educycle_user'); };
  const toggleLang = () => { const newL = appLang === 'en' ? 'ms' : 'en'; setAppLang(newL); localStorage.setItem('educycle_lang', newL); };
  const toggleTheme = () => { const newT = !isDarkMode; setIsDarkMode(newT); localStorage.setItem('educycle_theme', newT ? 'dark' : 'light'); };

  const props = { 
      currentUser, setCurrentUser: handleSetUser, 
      dbRequests, setDbRequests, dbEvents, dbNews, dbProducts, fetchData, 
      companyFund, setCompanyFund, fundGoal, 
      language: appLang, setLanguage: toggleLang, isDark: isDarkMode, setIsDark: toggleTheme, t: LANG[appLang] || LANG.en 
  };

  return (
    <Router>
      <style>{`
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 4px; display: none; } 
        * { scrollbar-width: none; }
        ::selection { background: #10b981; color: white; }
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        .anim-fade-up { animation: fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards; opacity: 0; }
        .delay-100 { animation-delay: 100ms; }
        .delay-200 { animation-delay: 200ms; }
        .delay-300 { animation-delay: 300ms; }
      `}</style>
      
      <div className={`min-h-screen relative overflow-x-hidden transition-colors duration-700 font-sans ${isDarkMode ? 'bg-[#030712] text-slate-200' : 'bg-[#eef2f3] text-slate-800'}`}>
         <div className={`fixed top-[-10%] left-[-10%] w-[80vw] md:w-[50vw] h-[80vw] md:h-[50vw] rounded-full blur-[100px] md:blur-[150px] pointer-events-none z-0 transition-opacity duration-1000 ${isDarkMode ? 'bg-emerald-600/10' : 'bg-emerald-300/30'}`}></div>
         <div className={`fixed bottom-[-10%] right-[-10%] w-[80vw] md:w-[50vw] h-[80vw] md:h-[50vw] rounded-full blur-[100px] md:blur-[150px] pointer-events-none z-0 transition-opacity duration-1000 ${isDarkMode ? 'bg-teal-600/10' : 'bg-teal-300/30'}`}></div>
         
         <div className="relative z-10 w-full h-full">
            <Routes>
              <Route path="/" element={<LandingPage {...props} />} />
              <Route path="/login" element={<LoginPage {...props} />} />
              <Route path="/dashboard" element={<UserDashboard {...props} />} />
              <Route path="/admin-dashboard" element={<AdminDashboard {...props} />} />
            </Routes>
         </div>
      </div>
    </Router>
  );
}

// ==========================================
// 4. LANDING PAGE
// ==========================================
function LandingPage({ language, setLanguage, isDark, setIsDark }) {
  const navigate = useNavigate();
  return (
    <div className="w-full flex flex-col min-h-screen relative bg-slate-900 overflow-hidden">
       <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1501854140801-50d01698950b?q=80&w=2000&auto=format&fit=crop" className="w-full h-full object-cover" alt="Sustainable Landscape"/>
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
               <h1 className="text-5xl sm:text-6xl md:text-[6rem] font-black tracking-tighter text-white leading-[1.1] md:leading-[1] mb-6 md:mb-8 drop-shadow-2xl">Start the energy <br/>revolution from <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-200">your campus.</span></h1>
               <p className="text-base sm:text-lg md:text-2xl text-white/90 font-medium leading-relaxed mb-8 md:mb-12 drop-shadow-lg max-w-2xl">Sustainable technologies have never been so accessible. Produce, exchange, and track eco-points maximizing the power of your community.</p>
               <button onClick={() => navigate('/login')} className={`${btnGlassResponsive} w-full sm:w-auto px-8 md:px-10 py-4 md:py-5 text-xs md:text-sm uppercase tracking-widest shadow-[0_10px_40px_rgba(0,0,0,0.5)]`}>Initialize Sequence <ArrowRight size={18} className="md:w-5 md:h-5"/></button>
           </div>
       </main>
    </div>
  );
}

// ==========================================
// 5. LOGIN PAGE
// ==========================================
function LoginPage({ currentUser, setCurrentUser, isDark }) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => { if (currentUser) navigate('/dashboard', { replace: true }); }, [currentUser, navigate]);

  const handleLogin = (e) => {
    e.preventDefault(); setLoading(true);
    setTimeout(() => { 
        setLoading(false); 
        if (formData.username === 'admin') setCurrentUser({ name: 'System Admin', email: 'admin@educycle.com', role: 'admin' }); 
        else setCurrentUser({ name: formData.username, email: `${formData.username}@campus.edu.my`, role: 'user' }); 
        navigate(formData.username === 'admin' ? '/admin-dashboard' : '/dashboard', { replace: true });
    }, 800);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-6 relative overflow-hidden font-sans">
       <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2000&auto=format&fit=crop" className="w-full h-full object-cover" alt="Hills"/>
          <div className="absolute inset-0 bg-black/20"></div>
       </div>
       <button onClick={() => navigate('/')} className="absolute z-10 top-6 left-6 sm:top-8 sm:left-8 flex items-center gap-2 text-xs sm:text-sm font-bold text-white hover:text-emerald-300 transition-colors uppercase tracking-widest drop-shadow-md"><ArrowLeft size={16}/> Back</button>
       <div className="w-full max-w-md p-6 sm:p-8 md:p-10 relative z-10 bg-white/10 backdrop-blur-xl border border-white/30 rounded-[2rem] sm:rounded-[2.5rem] shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] text-white anim-fade-up">
          <div className="mb-6 sm:mb-8 text-left mt-4 sm:mt-0">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-2 drop-shadow-sm">Login</h2>
              <p className="text-xs sm:text-sm font-medium opacity-90 drop-shadow-sm">Welcome back please login to your account</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4 sm:space-y-5">
             <div className="relative">
                <div className="absolute inset-y-0 right-5 flex items-center pointer-events-none opacity-60"><User size={16} className="sm:w-5 sm:h-5"/></div>
                <input type="text" placeholder="User Name" required onChange={e => setFormData({...formData, username: e.target.value})} className="w-full bg-transparent border border-white/40 rounded-full px-5 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm font-medium outline-none transition-all focus:border-white focus:bg-white/10 text-white placeholder-white/60"/>
             </div>
             <div className="relative">
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-5 flex items-center opacity-60 hover:opacity-100 transition-opacity">{showPassword ? <Eye size={16} className="sm:w-5 sm:h-5"/> : <EyeOff size={16} className="sm:w-5 sm:h-5"/>}</button>
                <input type={showPassword ? "text" : "password"} placeholder="Password" required onChange={e => setFormData({...formData, password: e.target.value})} className="w-full bg-transparent border border-white/40 rounded-full px-5 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm font-medium outline-none transition-all focus:border-white focus:bg-white/10 text-white placeholder-white/60"/>
             </div>
             <div className="flex items-center gap-2 px-2">
                 <input type="checkbox" id="remember" className="w-3 h-3 sm:w-4 sm:h-4 rounded border-white/40 bg-white/10 text-emerald-500 focus:ring-emerald-500 focus:ring-offset-0"/>
                 <label htmlFor="remember" className="text-[10px] sm:text-xs font-medium opacity-90 cursor-pointer">Remember me</label>
             </div>
             <button disabled={loading} className="w-full py-3 sm:py-4 mt-2 sm:mt-4 rounded-full font-bold text-sm sm:text-base transition-all hover:scale-[1.02] active:scale-95 bg-gradient-to-r from-[#9dc63e] to-[#299555] text-white shadow-[0_8px_20px_rgba(41,149,85,0.4)] flex justify-center items-center gap-2">
                 {loading ? <Loader2 className="animate-spin" size={18}/> : "Login"}
             </button>
          </form>
          <div className="mt-5 sm:mt-6 text-center"><p className="text-[10px] sm:text-xs opacity-90 font-medium">Don't have an account? <span className="font-bold text-white hover:underline cursor-pointer">Signup</span></p></div>
          <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 text-center border-t border-white/10"><p className="text-[8px] sm:text-[10px] font-medium opacity-60">Created by <span className="font-bold">EduCycle Team</span></p></div>
       </div>
    </div>
  );
}

// ==========================================
// 6. USER DASHBOARD (RESPONSIVE)
// ==========================================
function UserDashboard(props) {
  const { currentUser, setCurrentUser, dbRequests = [], setDbRequests, dbEvents = [], dbNews = [], dbProducts = [], companyFund, setCompanyFund, fundGoal, isDark, setIsDark, language, setLanguage } = props;
  
  const navigate = useNavigate();
  const [showNewEntry, setShowNewEntry] = useState(false);
  const [toast, setToast] = useState(null);
  
  const [showEcoCube, setShowEcoCube] = useState(false);
  const [showShop, setShowShop] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [showScanner, setShowScanner] = useState(false);

  const [selectedType, setSelectedType] = useState('Plastic');
  const [deliveryMethod, setDeliveryMethod] = useState('Pickup');
  const [weightDial, setWeightDial] = useState(1.0); 
  
  const [locationInput, setLocationInput] = useState('');
  const [isGettingLoc, setIsGettingLoc] = useState(false);
  const [photoProof, setPhotoProof] = useState(false);

  useEffect(() => { if (!currentUser || currentUser.role === 'admin') navigate('/login', { replace: true }); }, [currentUser, navigate]);
  if (!currentUser || currentUser.role === 'admin') return null;

  const myReqs = dbRequests.filter(r => r.student === currentUser?.name && r.status === 'Approved');
  const totalPoints = myReqs.reduce((acc, curr) => acc + (curr.points || 0), 0); 
  const fundPercent = Math.min(((companyFund || 0) / (fundGoal || 10000)) * 100, 100);
  
  const handleLogout = () => { setCurrentUser(null); navigate('/'); };
  const handleWheelSelection = (wasteId) => { setSelectedType(wasteId); setLocationInput(''); setPhotoProof(false); setShowNewEntry(true); };

  const handleGetLocation = () => {
      setIsGettingLoc(true);
      setTimeout(() => {
          setLocationInput("Lat: 3.14, Lng: 101.68");
          setIsGettingLoc(false);
          setToast({message: "GPS Location locked.", type: "success"});
      }, 1500);
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); 
    if (deliveryMethod === 'Pickup' && !photoProof) { setToast({message: "Photo proof is required for Pickup!", type: "error"}); return; }
    
    let points = Math.floor(parseFloat(weightDial) * 10); 
    if (deliveryMethod === 'Pickup') points = Math.max(0, points - 20); else points += 50;
    
    const payload = { student: currentUser.name, email: currentUser?.email, type: selectedType, weight: weightDial.toFixed(1) + 'kg', location: locationInput || 'Unknown', status: 'Pending', date: getLocalISOString(), points, method: deliveryMethod };
    setDbRequests([{ id: Date.now(), ...payload }, ...dbRequests]);
    setToast({message: "Payload transmitted to core.", type: "success"}); setShowNewEntry(false);
  };

  const handlePaymentSuccess = (amount) => { setCompanyFund(prev => (prev || 0) + amount); setToast({message: `Thank you for RM${amount}!`, type: "success"}); };
  const isSubmitDisabled = deliveryMethod === 'Pickup' && !photoProof;

  return (
    <div className="w-full pb-20 overflow-x-hidden">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      <PaymentModal isOpen={showPayment} onClose={() => setShowPayment(false)} onPaymentSuccess={handlePaymentSuccess} isDark={isDark}/>
      <AIScannerModal isOpen={showScanner} onClose={() => setShowScanner(false)} isDark={isDark} />
      <EcoCubeModal isOpen={showEcoCube} onClose={() => setShowEcoCube(false)} isDark={isDark} topLocations={INITIAL_LOCATIONS} />
      <ShopModal isOpen={showShop} onClose={() => setShowShop(false)} products={dbProducts} isDark={isDark} />

      {/* SLEEK TOP NAVBAR */}
      <nav className={`fixed top-4 md:top-6 left-4 right-4 md:left-0 md:right-0 md:max-w-7xl md:mx-auto w-auto md:w-[calc(100%-2rem)] z-40 rounded-[1.5rem] px-4 md:px-5 py-2.5 md:py-3 flex justify-between items-center transition-all duration-500 anim-fade-up ${glassClass(isDark)}`}>
        <div className="flex items-center gap-2 md:gap-3">
            <div className="w-8 h-8 md:w-10 md:h-10 bg-emerald-500 rounded-xl flex items-center justify-center text-white shadow-[0_0_20px_rgba(16,185,129,0.4)]"><Leaf size={16} className="md:w-5 md:h-5"/></div>
            <span className={`font-black tracking-widest uppercase hidden sm:block text-xs md:text-sm ${isDark ? 'text-zinc-100' : 'text-zinc-900'}`}>EduCycle</span>
        </div>
        <div className="flex items-center gap-2 md:gap-4">
            <div className="hidden sm:block"><SettingsToggles language={language} setLanguage={setLanguage} isDark={isDark} setIsDark={setIsDark} /></div>
            <div className="sm:hidden"><ThemeToggle isDark={isDark} setIsDark={setIsDark}/></div>
            <div className={`h-6 md:h-8 w-px ${isDark ? 'bg-white/10' : 'bg-black/10'}`}></div>
            <div className="flex items-center gap-2 md:gap-3">
                <div className="hidden md:flex flex-col text-right justify-center max-w-[100px] lg:max-w-none">
                    <span className="text-[8px] md:text-[9px] font-bold uppercase tracking-widest opacity-50 leading-tight">Session</span>
                    <span className="text-xs md:text-sm font-black leading-tight truncate">{currentUser?.name}</span>
                </div>
                <button onClick={handleLogout} className={`w-8 h-8 md:w-10 md:h-10 rounded-xl flex items-center justify-center transition-all shadow-sm ${isDark ? 'bg-white/10 text-white hover:bg-red-500/20 hover:text-red-400' : 'bg-slate-100 text-slate-600 hover:bg-red-50 hover:text-red-500'}`} title="Logout"><LogOut size={14} className="md:w-4 md:h-4"/></button>
            </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 md:px-6 pt-24 md:pt-32">
        <div className={`mb-6 md:mb-10 p-5 md:p-6 rounded-[1.5rem] md:rounded-[2rem] flex flex-col md:flex-row items-start md:items-center justify-between gap-4 md:gap-6 anim-fade-up delay-100 ${glassClass(isDark)} border-emerald-500/30`}>
            <div className="flex items-center gap-3 md:gap-4 w-full md:w-auto">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-emerald-500/20 text-emerald-500 flex items-center justify-center shrink-0"><Heart size={20} className="md:w-6 md:h-6"/></div>
                <div className="flex-1">
                    <h3 className="text-base md:text-lg font-black tracking-tight">Community Fund</h3>
                    <p className="text-[9px] md:text-[10px] font-bold opacity-60 uppercase tracking-widest">RM {(companyFund || 0).toLocaleString()} / RM {(fundGoal || 10000).toLocaleString()}</p>
                </div>
            </div>
            <div className="w-full flex-1 max-w-xl md:block mt-2 md:mt-0">
                <div className={`w-full rounded-full h-2 md:h-3 overflow-hidden ${isDark ? 'bg-black/40' : 'bg-black/5'}`}>
                    <div className="bg-gradient-to-r from-emerald-400 to-teal-500 h-full rounded-full transition-all duration-1000 shadow-[0_0_15px_rgba(16,185,129,0.5)]" style={{width: `${fundPercent}%`}}></div>
                </div>
            </div>
            <button onClick={() => setShowPayment(true)} className={`w-full md:w-auto px-4 md:px-6 py-2.5 md:py-3 rounded-lg md:rounded-xl font-black text-[10px] md:text-xs uppercase tracking-widest transition-all active:scale-95 shadow-lg ${isDark ? 'bg-emerald-500 text-slate-900 hover:bg-emerald-400' : 'bg-slate-900 text-white hover:bg-slate-800'}`}>Support Us</button>
        </div>

        <div className="flex justify-between items-end mb-6 md:mb-8 anim-fade-up delay-200">
            <div><h1 className={`text-2xl md:text-3xl font-black tracking-tight mb-1 ${isDark ? 'text-white' : 'text-zinc-900'}`}>Dashboard</h1><p className="text-xs md:text-sm font-bold opacity-50 uppercase tracking-widest">Activity Overview</p></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 mb-8 md:mb-10 anim-fade-up delay-300">
            <div className={`lg:col-span-2 rounded-[2rem] md:rounded-[3rem] p-6 md:p-10 lg:p-12 relative overflow-hidden flex flex-col justify-between min-h-[18rem] md:min-h-[22rem] border ${isDark ? 'bg-emerald-900/20 border-emerald-500/20 shadow-[0_0_50px_rgba(16,185,129,0.1)]' : 'bg-emerald-50 border-emerald-200 shadow-xl'}`}>
                <div className="relative z-10 flex flex-col justify-between h-full">
                    <div>
                        <p className={`text-[10px] md:text-xs font-bold uppercase tracking-widest mb-2 md:mb-3 ${isDark ? 'text-emerald-400' : 'text-emerald-600'}`}>Available Balance</p>
                        <h2 className="text-5xl sm:text-6xl md:text-8xl font-black tracking-tighter mb-4">{totalPoints} <span className="text-lg md:text-2xl font-medium opacity-50 tracking-normal">PTS</span></h2>
                    </div>
                    <div className="grid grid-cols-2 gap-4 md:gap-8 mt-auto pt-4 md:pt-6 border-t border-emerald-500/20">
                        <div>
                            <div className="flex items-center gap-1.5 md:gap-2 mb-1 md:mb-2 opacity-70"><CloudRain size={14} className="md:w-4 md:h-4"/><span className="text-[9px] md:text-xs font-bold uppercase tracking-widest">CO2 Offset</span></div>
                            <div className="text-xl sm:text-2xl md:text-3xl font-black">{(totalPoints * 0.12).toFixed(1)} <span className="text-xs md:text-sm opacity-50 font-bold">kg</span></div>
                        </div>
                        <div>
                            <div className="flex items-center gap-1.5 md:gap-2 mb-1 md:mb-2 opacity-70"><Zap size={14} className="md:w-4 md:h-4"/><span className="text-[9px] md:text-xs font-bold uppercase tracking-widest">Energy</span></div>
                            <div className="text-xl sm:text-2xl md:text-3xl font-black">{(totalPoints * 0.5).toFixed(0)} <span className="text-xs md:text-sm opacity-50 font-bold">kWh</span></div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div className={`rounded-[2rem] md:rounded-[3rem] p-6 md:p-8 flex flex-col items-center justify-center min-h-[18rem] md:min-h-[22rem] ${glassClass(isDark)}`}>
                <h3 className="text-[10px] md:text-xs font-bold uppercase tracking-widest opacity-50 w-full text-center md:text-left mb-2">Quick Action</h3>
                <div className="w-full flex-1 flex items-center justify-center scale-90 sm:scale-100 md:scale-100 lg:scale-90 xl:scale-100"><RadialEcoWheel onSelectWaste={handleWheelSelection} isDark={isDark} /></div>
            </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 mb-8 md:mb-12 anim-fade-up delay-300">
            <div onClick={() => setShowEcoCube(true)} className={`p-4 md:p-6 rounded-2xl md:rounded-3xl flex items-center justify-between cursor-pointer group ${glassClass(isDark)}`}>
                <div className="flex items-center gap-4 md:gap-5">
                    <div className="opacity-50 group-hover:opacity-100 transition-opacity"><Package size={24} className="md:w-7 md:h-7"/></div>
                    <div><span className="font-bold text-xs md:text-sm block uppercase tracking-widest">Drop Zones</span><span className="hidden md:block text-[10px] font-bold opacity-50">Locate bins</span></div>
                </div>
            </div>
            <div onClick={() => setShowScanner(true)} className={`p-4 md:p-6 rounded-2xl md:rounded-3xl flex items-center justify-between cursor-pointer group border transition-all ${isDark ? 'bg-emerald-900/20 border-emerald-500/30 hover:border-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.1)]' : 'bg-emerald-50 border-emerald-200 hover:border-emerald-400'}`}>
                <div className="flex items-center gap-4 md:gap-5">
                    <div className="text-emerald-500 group-hover:scale-110 transition-transform"><Camera size={24} className="md:w-7 md:h-7"/></div>
                    <div><span className="font-bold text-xs md:text-sm block uppercase tracking-widest text-emerald-600 dark:text-emerald-400">AI Scanner</span><span className="hidden md:block text-[10px] font-bold opacity-50">Auto detect</span></div>
                </div>
            </div>
            <div onClick={() => setShowShop(true)} className={`p-4 md:p-6 rounded-2xl md:rounded-3xl flex items-center justify-between cursor-pointer group ${glassClass(isDark)}`}>
                <div className="flex items-center gap-4 md:gap-5">
                    <div className="text-orange-500 opacity-70 group-hover:opacity-100 transition-opacity"><ShoppingBag size={24} className="md:w-7 md:h-7"/></div>
                    <div><span className="font-bold text-xs md:text-sm block uppercase tracking-widest">P2P Market</span><span className="hidden md:block text-[10px] font-bold opacity-50">Trade points</span></div>
                </div>
            </div>
        </div>

        {/* RESPONSIVE SPLIT VIEW */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 anim-fade-up delay-300">
            <div>
                <h3 className={`text-lg md:text-xl font-black mb-3 md:mb-4 tracking-tight flex items-center gap-2 md:gap-3 ${isDark ? 'text-white' : 'text-zinc-900'}`}><Star size={18} className="text-yellow-500 md:w-5 md:h-5"/> Campus Leaderboard</h3>
                <div className={`overflow-hidden rounded-[1.5rem] md:rounded-[2.5rem] ${glassClass(isDark)} p-4 md:p-6`}>
                    <div className="space-y-3 md:space-y-4">
                        {LEADERBOARD_DATA.map((item, idx) => (
                            <div key={idx} className={`flex items-center justify-between p-3 md:p-4 rounded-xl md:rounded-2xl border transition-all hover:scale-[1.02] ${idx === 0 ? (isDark ? 'bg-white/10 border-white/20' : 'bg-slate-900 text-white shadow-lg') : (isDark ? 'border-white/5' : 'border-black/5')}`}>
                                <div className="flex items-center gap-3 md:gap-4">
                                    <div className={`w-6 h-6 md:w-8 md:h-8 rounded-full flex items-center justify-center font-black text-xs md:text-sm ${idx === 0 ? 'bg-yellow-400 text-slate-900' : 'bg-black/10 dark:bg-white/10'}`}>#{item.rank}</div>
                                    <span className={`font-bold text-xs md:text-sm ${idx === 0 && !isDark ? 'text-white' : ''} truncate max-w-[120px] sm:max-w-none`}>{item.name}</span>
                                </div>
                                <span className={`font-black tracking-tight text-sm md:text-base ${idx === 0 ? (isDark ? 'text-yellow-400' : 'text-yellow-300') : 'text-emerald-500'}`}>{item.points.toLocaleString()} <span className="text-[8px] md:text-[10px] opacity-50 uppercase tracking-widest ml-0.5 md:ml-1">pts</span></span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div>
                <h3 className={`text-lg md:text-xl font-black mb-3 md:mb-4 tracking-tight flex items-center gap-2 md:gap-3 ${isDark ? 'text-white' : 'text-zinc-900'}`}><History size={18} className="text-blue-500 md:w-5 md:h-5"/> Activity Ledger</h3>
                <div className={`rounded-[1.5rem] md:rounded-[2.5rem] ${glassClass(isDark)} p-4`}>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs md:text-sm min-w-[400px] md:min-w-0">
                            <thead className={`border-b ${isDark ? 'border-white/10' : 'border-black/5'} uppercase text-[8px] md:text-[10px] tracking-widest opacity-50`}><tr><th className="p-3 md:p-4 font-bold">Material</th><th className="p-3 md:p-4 font-bold">Weight</th><th className="p-3 md:p-4 font-bold text-right">Status</th></tr></thead>
                            <tbody className={`divide-y ${isDark ? 'divide-white/5' : 'divide-black/5'}`}>
                                {dbRequests.filter(r=>r.student === currentUser?.name).length === 0 ? <tr><td colSpan="3" className="p-8 md:p-10 text-center opacity-50 font-bold">No activity.</td></tr> : dbRequests.filter(r=>r.student === currentUser?.name).slice(0,4).map(req => (
                                    <tr key={req.id} className={`transition-colors hover:bg-black/5 dark:hover:bg-white/5`}>
                                        <td className="p-3 md:p-4 font-black text-sm md:text-base">{req.type}</td>
                                        <td className="p-3 md:p-4 opacity-70 font-bold">{req.weight}</td>
                                        <td className="p-3 md:p-4 text-right"><span className={`px-2 py-1 md:px-3 md:py-1.5 rounded-md text-[8px] md:text-[10px] font-bold uppercase tracking-widest ${req.status === 'Approved' ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30' : req.status === 'Rejected' ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'bg-black/5 dark:bg-white/10 text-slate-800 dark:text-white border border-black/10 dark:border-white/20'}`}>{req.status}</span></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
      </main>

      {/* RESPONSIVE MODAL: NEW ENTRY */}
      {showNewEntry && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4 backdrop-blur-xl animate-in fade-in overflow-y-auto">
            <div className={`w-full max-w-lg rounded-[2rem] md:rounded-[3rem] p-6 md:p-10 relative shadow-2xl border my-auto ${isDark ? 'bg-slate-900/90 border-white/10' : 'bg-white/95 border-white/50'} backdrop-blur-2xl`}>
                <button onClick={() => setShowNewEntry(false)} className="absolute top-4 right-4 md:top-8 md:right-8 p-2 opacity-50 hover:opacity-100 transition-all hover:rotate-90 bg-black/5 dark:bg-white/10 rounded-full"><X size={20}/></button>
                <div className="mb-6 md:mb-8 text-center pt-2 md:pt-4">
                    <div className="inline-flex items-center gap-1.5 md:gap-2 px-3 py-1 bg-emerald-500/20 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 rounded-full text-[9px] md:text-[10px] font-bold uppercase tracking-widest mb-3 md:mb-4">Selected: {selectedType}</div>
                    <h2 className="text-2xl md:text-3xl font-black tracking-tight">Initiate Recycle</h2>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
                    <div>
                        <label className="block text-[9px] md:text-[10px] font-bold uppercase tracking-widest opacity-50 mb-2 md:mb-3 text-center">Delivery Protocol</label>
                        <div className="grid grid-cols-2 gap-2 md:gap-3">
                            {['Pickup', 'Drop-off'].map(m => (
                                <div key={m} onClick={() => { setDeliveryMethod(m); setPhotoProof(false); }} className={`p-3 md:p-4 rounded-xl md:rounded-2xl border cursor-pointer transition-all flex flex-col items-center justify-center gap-1.5 md:gap-2 ${deliveryMethod === m ? 'border-emerald-500 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.1)]' : isDark ? 'border-white/10 opacity-50 hover:opacity-100' : 'border-black/10 opacity-50 hover:opacity-100'}`}>
                                    {m === 'Pickup' ? <Truck size={18} className="md:w-5 md:h-5"/> : <Package size={18} className="md:w-5 md:h-5"/>}
                                    <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest">{m}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div>
                        <label className="block text-[9px] md:text-[10px] font-bold uppercase tracking-widest opacity-50 mb-2 md:mb-3 text-center">Adjust Weight</label>
                        <div className={`flex items-center justify-center gap-4 md:gap-6 p-3 md:p-4 rounded-[1.5rem] md:rounded-[2rem] border transition-all ${isDark ? 'bg-black/40 border-white/10 shadow-inner' : 'bg-black/5 border-black/5'}`}>
                            <button type="button" onClick={()=>setWeightDial(prev => Math.max(0.5, prev - 0.5))} className={`w-10 h-10 md:w-12 md:h-12 rounded-full border-2 flex items-center justify-center transition-all active:scale-90 ${isDark ? 'border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10' : 'border-emerald-500/30 text-emerald-600 hover:bg-emerald-500/10'}`}><Minus size={18} strokeWidth={2.5}/></button>
                            <div className="w-24 md:w-28 text-center">
                                <span className={`text-4xl md:text-5xl font-black tracking-tighter ${isDark ? 'text-white' : 'text-slate-900'}`}>{weightDial.toFixed(1)}</span>
                                <span className="text-[10px] md:text-xs font-bold opacity-50 uppercase tracking-widest block mt-0.5 md:mt-1">KG</span>
                            </div>
                            <button type="button" onClick={()=>setWeightDial(prev => prev + 0.5)} className={`w-10 h-10 md:w-12 md:h-12 rounded-full border-2 flex items-center justify-center transition-all active:scale-90 ${isDark ? 'border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10' : 'border-emerald-500/30 text-emerald-600 hover:bg-emerald-500/10'}`}><Plus size={18} strokeWidth={2.5}/></button>
                        </div>
                    </div>
                    <div>
                        <label className="block text-[9px] md:text-[10px] font-bold uppercase tracking-widest opacity-50 mb-1 ml-1">Location Details</label>
                        <div className="relative">
                            <input value={locationInput} onChange={e => setLocationInput(e.target.value)} placeholder="e.g. Block A Lobby" required className={`${inputClass(isDark)} pr-12 md:pr-14 text-center text-xs md:text-sm py-3 md:py-4`}/>
                            {deliveryMethod === 'Pickup' && (
                                <button type="button" onClick={handleGetLocation} className="absolute right-2 top-1/2 -translate-y-1/2 p-2 md:p-2.5 bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 rounded-lg md:rounded-xl hover:bg-emerald-500 hover:text-white transition-all" title="Get Current Location">{isGettingLoc ? <Loader2 size={16} className="animate-spin"/> : <MapPin size={16}/>}</button>
                            )}
                        </div>
                    </div>
                    {deliveryMethod === 'Pickup' && (
                        <div className="animate-in zoom-in duration-300 pt-1 md:pt-2">
                            <label className="block text-[9px] md:text-[10px] font-bold uppercase tracking-widest opacity-50 mb-1.5 md:mb-2 text-center text-orange-500">Security Verification</label>
                            <div onClick={() => setPhotoProof(true)} className={`w-full h-24 md:h-28 rounded-xl md:rounded-2xl border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-all ${photoProof ? 'border-emerald-500 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : isDark ? 'border-white/20 hover:border-white/40 text-white/50' : 'border-black/20 hover:border-black/40 text-black/50'}`}>
                                {photoProof ? (<><CheckCircle size={24} className="mb-1.5 md:mb-2" /><span className="text-[10px] md:text-xs font-bold uppercase tracking-widest">Image Captured</span></>) : (<><Camera size={24} className="mb-1.5 md:mb-2" /><span className="text-[10px] md:text-xs font-bold uppercase tracking-widest">Tap to Snap Photo</span></>)}
                            </div>
                        </div>
                    )}
                    <button disabled={isSubmitDisabled} className={`w-full py-4 md:py-5 rounded-xl md:rounded-2xl font-black text-xs md:text-sm tracking-widest uppercase transition-all flex justify-center items-center gap-2 md:gap-3 ${isSubmitDisabled ? 'bg-black/10 dark:bg-white/5 text-slate-400 dark:text-white/30 cursor-not-allowed' : isDark ? 'bg-emerald-500 text-slate-900 shadow-[0_0_30px_rgba(16,185,129,0.3)] hover:bg-emerald-400 active:scale-95' : 'bg-slate-900 text-white shadow-2xl hover:bg-slate-800 active:scale-95'}`}>
                        Transmit Payload <ArrowRight size={18} className="md:w-5 md:h-5"/>
                    </button>
                </form>
            </div>
        </div>
      )}
    </div>
  );
}

function AdminDashboard({ currentUser, setCurrentUser, dbRequests, setDbRequests, isDark, setIsDark }) {
    const navigate = useNavigate();
    const [toast, setToast] = useState(null);

    useEffect(() => { if(!currentUser || currentUser.role !== 'admin') navigate('/login', { replace: true }); }, [currentUser, navigate]);
    if (!currentUser || currentUser.role !== 'admin') return null;

    const handleStatus = (id, status) => { 
        const updated = dbRequests.map(r => r.id === id ? {...r, status} : r);
        setDbRequests(updated);
        setToast({message: `Request marked as ${status}`, type: "success"}); 
    };

    return (
        <div className={`min-h-screen flex flex-col md:flex-row font-sans ${isDark ? 'bg-[#030712] text-slate-100' : 'bg-slate-50 text-slate-800'}`}>
            {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
            
            {/* RESPONSIVE ADMIN SIDEBAR (Bottom bar on mobile, Sidebar on desktop) */}
            <aside className={`w-full md:w-64 border-b md:border-b-0 md:border-r flex flex-row md:flex-col z-40 order-last md:order-first sticky bottom-0 md:sticky md:top-0 h-16 md:h-screen ${glassClass(isDark)}`}>
                <div className="hidden md:flex h-20 items-center px-6 border-b border-inherit font-black text-xl tracking-tight gap-3"><div className="bg-emerald-500 p-2 rounded-xl"><LayoutDashboard size={20} className="text-white"/></div> Console</div>
                <nav className="flex-1 flex md:flex-col justify-around md:justify-start p-2 md:p-6 gap-2">
                    <button className={`w-full flex md:flex-row flex-col items-center justify-center md:justify-between p-2 md:p-4 rounded-xl md:rounded-2xl font-bold text-[10px] md:text-sm transition-all ${isDark ? 'bg-white/10 text-white' : 'bg-slate-900/5 text-slate-900'}`}>
                        <span className="flex items-center gap-1 md:gap-3"><ShieldCheck size={18} className="md:w-5 md:h-5"/> <span className="hidden md:block">Requests</span></span>
                        <span className="bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 px-2 py-0.5 md:px-2.5 md:py-1 rounded-md text-[9px] md:text-[10px]">{dbRequests?.filter(r => r.status === 'Pending').length || 0}</span>
                    </button>
                    {/* Mobile Log Out Button */}
                    <button onClick={() => { setCurrentUser(null); navigate('/'); }} className="md:hidden flex flex-col items-center justify-center w-full p-2 text-[10px] font-bold opacity-50"><LogOut size={18}/> Keluar</button>
                </nav>
                <div className="hidden md:block p-6 border-t border-inherit">
                    <button onClick={() => { setCurrentUser(null); navigate('/'); }} className="w-full flex items-center gap-3 p-4 text-xs font-bold uppercase tracking-widest opacity-50 hover:opacity-100 transition-opacity"><LogOut size={16}/> Sign out</button>
                </div>
            </aside>
            
            <main className="flex-1 anim-fade-up overflow-x-hidden pb-16 md:pb-0">
                <header className={`h-16 md:h-20 px-4 md:px-10 flex justify-between items-center border-b ${isDark ? 'border-white/10' : 'border-black/5'} backdrop-blur-md sticky top-0 z-30`}>
                    <h2 className="text-base md:text-lg font-black tracking-tight">Action Queue</h2>
                    <ThemeToggle isDark={isDark} setIsDark={setIsDark} />
                </header>
                
                <div className="p-4 md:p-10 max-w-6xl mx-auto">
                    <div className={`rounded-2xl md:rounded-[2rem] border overflow-x-auto ${glassClass(isDark)}`}>
                        <table className="w-full text-left text-xs md:text-sm min-w-[600px] md:min-w-0">
                            <thead className={`border-b ${isDark ? 'border-white/10' : 'border-black/5'} uppercase text-[9px] md:text-[10px] tracking-widest opacity-50`}><tr><th className="p-4 md:p-6 font-bold">User</th><th className="p-4 md:p-6 font-bold">Request Detail</th><th className="p-4 md:p-6 font-bold">Status</th><th className="p-4 md:p-6 font-bold text-right">Actions</th></tr></thead>
                            <tbody className={`divide-y ${isDark ? 'divide-white/5' : 'divide-black/5'}`}>
                                {!dbRequests || dbRequests.length === 0 ? <tr><td colSpan="4" className="p-8 md:p-12 text-center opacity-50 font-bold text-sm md:text-lg">No requests found.</td></tr> : dbRequests.map(req => (
                                    <tr key={req.id} className={`transition-colors hover:bg-black/5 dark:hover:bg-white/5`}>
                                        <td className="p-4 md:p-6 font-black">{req.student}</td>
                                        <td className="p-4 md:p-6"><span className="font-bold">{req.type}</span> <span className="opacity-50 font-bold ml-1 md:ml-2">({req.weight}) - {req.method}</span></td>
                                        <td className="p-4 md:p-6"><span className={`px-3 py-1.5 md:px-4 md:py-2 rounded-lg md:rounded-full text-[8px] md:text-[10px] font-bold uppercase tracking-widest ${req.status === 'Pending' ? 'bg-orange-500/20 text-orange-600 dark:text-orange-400 border border-orange-500/30' : req.status === 'Approved' ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30' : 'bg-red-500/20 text-red-600 dark:text-red-400 border border-red-500/30'}`}>{req.status}</span></td>
                                        <td className="p-4 md:p-6 text-right flex justify-end gap-2">
                                            {req.status === 'Pending' ? (
                                                <div className="flex justify-end gap-2 md:gap-3">
                                                    <button onClick={() => handleStatus(req.id, 'Approved')} className="text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20 p-2 md:p-2.5 rounded-lg md:rounded-xl transition-all hover:scale-105"><CheckCircle size={18} className="md:w-5 md:h-5"/></button>
                                                    <button onClick={() => handleStatus(req.id, 'Rejected')} className="text-red-600 dark:text-red-400 bg-red-500/10 hover:bg-red-500/20 p-2 md:p-2.5 rounded-lg md:rounded-xl transition-all hover:scale-105"><XCircle size={18} className="md:w-5 md:h-5"/></button>
                                                </div>
                                            ) : ( <span className="text-[8px] md:text-[10px] font-bold uppercase tracking-widest opacity-50 bg-black/5 dark:bg-white/5 px-2 md:px-3 py-1 md:py-1.5 rounded-md">Resolved</span> )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </div>
    );
}