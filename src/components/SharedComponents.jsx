import React, { useState, useEffect, useRef } from 'react';
import { 
  Sun, Moon, Settings, XCircle, CheckCircle, Camera, Loader2, 
  Plus, HeartHandshake, Building2, CreditCard, ArrowRight, Package, ShoppingBag, X, Focus, Scan
} from 'lucide-react';
import { WASTE_OPTIONS } from '../data/constants';

export const glassClass = (isDark) => isDark 
  ? 'bg-slate-950/40 backdrop-blur-2xl border border-white/10 shadow-2xl' 
  : 'bg-white/70 backdrop-blur-2xl border border-white/50 shadow-xl';

export const inputClass = (isDark) => `w-full bg-black/5 dark:bg-white/5 border rounded-2xl p-4 font-bold text-sm outline-none transition-all ${
  isDark ? 'border-white/10 focus:border-emerald-500 text-white placeholder-slate-500' : 'border-slate-200 focus:border-emerald-500 text-slate-900 placeholder-slate-400'
}`;

export const btnGlassResponsive = "relative overflow-hidden bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_40px_rgba(255,255,255,0.2)] shadow-[0_8px_30px_rgba(0,0,0,0.2)] active:scale-95 font-bold rounded-full flex justify-center items-center gap-2";

export const Toast = ({ message, type, onClose }) => {
  useEffect(() => { 
    const timer = setTimeout(onClose, 3000); 
    return () => clearTimeout(timer); 
  }, [onClose]);

  return (
    <div className={`fixed top-6 right-6 z-50 px-4 md:px-6 py-3 md:py-4 rounded-2xl flex items-center gap-3 animate-in slide-in-from-right duration-500 backdrop-blur-2xl border shadow-2xl max-w-[90vw] ${
      type === 'error' ? 'bg-red-950/90 border-red-500/50 text-red-200' : 'bg-emerald-950/90 border-emerald-500/50 text-emerald-200'
    }`}>
      {type === 'error' ? <XCircle size={20} className="shrink-0"/> : <CheckCircle size={20} className="shrink-0"/>}
      <span className="font-bold text-xs md:text-sm tracking-wide">{message}</span>
    </div>
  );
};

export const ThemeToggle = ({ isDark, setIsDark }) => ( 
  <button onClick={setIsDark} className={`p-2 rounded-xl transition-all border ${isDark ? 'bg-white/5 border-white/10 hover:bg-white/20 text-yellow-400' : 'bg-white border-slate-200 hover:bg-slate-100 text-slate-700'}`}>
    {isDark ? <Sun size={16}/> : <Moon size={16}/>}
  </button> 
);

export const SettingsToggles = ({ language, setLanguage, isDark, setIsDark }) => (
    <div className={`group flex items-center rounded-xl transition-all duration-500 ease-in-out border backdrop-blur-md cursor-pointer ${isDark ? 'bg-white/10 border-white/20 hover:bg-white/20' : 'bg-white/50 border-black/10 hover:bg-white/80 hover:shadow-sm'}`}>
        <div className="p-2">
          <Settings size={18} className={`transition-transform duration-500 group-hover:rotate-90 ${isDark ? 'text-white' : 'text-slate-800'}`} />
        </div>
        <div className="flex items-center overflow-hidden max-w-0 opacity-0 group-hover:max-w-[200px] group-hover:opacity-100 transition-all duration-500 ease-in-out">
            <div className="flex items-center gap-2 pr-2 py-1 w-max">
                <button onClick={setLanguage} className={`px-3 py-1.5 rounded-lg border font-bold text-[10px] uppercase tracking-widest transition-all ${isDark ? 'text-zinc-300 border-white/20 hover:bg-white/10 hover:text-white' : 'text-slate-700 border-slate-300 hover:bg-slate-200 hover:text-slate-900'}`}>
                  {language === 'en' ? 'EN' : 'MS'}
                </button>
                <ThemeToggle isDark={isDark} setIsDark={setIsDark} />
            </div>
        </div>
    </div>
);


// ========================================================
// PRO AI SCANNER (LIVE CAMERA FEED + HUD)
// ========================================================
export const AIScannerModal = ({ isOpen, onClose, isDark }) => {
    const videoRef = useRef(null);
    const [scanning, setScanning] = useState(false);
    const [result, setResult] = useState(null);
    const [stream, setStream] = useState(null);
    const [scanText, setScanText] = useState("INITIALIZING NEURAL NET...");

    // Buka Kamera Sebenar
    useEffect(() => { 
        if (isOpen) {
            startCamera();
        } else {
            stopCamera();
            setScanning(false);
            setResult(null);
        }
        return () => stopCamera();
    }, [isOpen]);

    const startCamera = async () => {
        try {
            // Cuba buka kamera belakang (environment) kalau ada
            const mediaStream = await navigator.mediaDevices.getUserMedia({ 
                video: { facingMode: 'environment' } 
            });
            setStream(mediaStream);
            if (videoRef.current) {
                videoRef.current.srcObject = mediaStream;
            }
        } catch (err) {
            console.error("Camera access denied:", err);
            setScanText("CAMERA ACCESS DENIED. USING MOCK DATA.");
        }
    };

    const stopCamera = () => {
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
            setStream(null);
        }
    };

    const captureAndScan = () => {
        setScanning(true);
        // Simulasi teks AI sedang berfikir
        setTimeout(() => setScanText("ANALYZING MATERIAL DENSITY..."), 800);
        setTimeout(() => setScanText("MATCHING PATTERNS..."), 1600);
        setTimeout(() => setScanText("CALCULATING CARBON OFFSET..."), 2400);

        setTimeout(() => { 
            setScanning(false); 
            // Pilih result rawak untuk nampak real
            const wastes = [
                { type: 'PET Plastic Bottle', confidence: '98.5%', estPoints: '+15 PTS', color: 'text-emerald-400' },
                { type: 'Aluminium Can', confidence: '96.2%', estPoints: '+25 PTS', color: 'text-blue-400' },
                { type: 'Cardboard Box', confidence: '92.1%', estPoints: '+10 PTS', color: 'text-amber-400' }
            ];
            const randomWaste = wastes[Math.floor(Math.random() * wastes.length)];
            setResult(randomWaste); 
            stopCamera(); // Berhenti kamera bila dah siap scan
        }, 3200); 
    };

    if (!isOpen) return null;
    
    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 px-4 backdrop-blur-2xl animate-in fade-in">
            <div className={`w-full max-w-md rounded-[2.5rem] p-4 relative shadow-2xl transition-all duration-500 border ${isDark ? 'bg-zinc-950 border-white/10' : 'bg-zinc-900 border-white/20'}`}>
                
                {/* Header */}
                <div className="flex justify-between items-center px-2 mb-4">
                    <div className="flex items-center gap-2 text-emerald-500">
                        <Scan size={20} className="animate-pulse"/>
                        <span className="font-black tracking-widest uppercase text-xs">EduCycle Vision Pro</span>
                    </div>
                    <button onClick={onClose} className="opacity-50 hover:opacity-100 bg-white/10 rounded-full p-2 text-white z-10 transition-all hover:bg-red-500 hover:text-white">
                        <X size={16}/>
                    </button>
                </div>

                {/* Camera Viewfinder (HUD) */}
                <div className="relative w-full h-[400px] md:h-[450px] bg-black rounded-[2rem] overflow-hidden border border-white/10 mb-4 shadow-inner">
                    
                    {/* Live Video Feed */}
                    {!result && (
                        <video 
                            ref={videoRef} 
                            autoPlay 
                            playsInline 
                            muted 
                            className="w-full h-full object-cover opacity-70"
                        />
                    )}

                    {/* Image Freeze Frame (Bila dah dapat result) */}
                    {result && (
                        <div className="w-full h-full bg-zinc-900 flex flex-col items-center justify-center">
                            <div className="w-20 h-20 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mb-4 border border-emerald-500/50 shadow-[0_0_30px_rgba(16,185,129,0.3)]">
                                <CheckCircle size={40}/>
                            </div>
                            <span className="text-white font-black tracking-widest text-lg">TARGET LOCKED</span>
                        </div>
                    )}

                    {/* Terminator / Iron Man HUD Overlays */}
                    {!result && (
                        <>
                            {/* Kotak Reticle Tepi */}
                            <div className="absolute top-8 left-8 w-10 h-10 border-t-2 border-l-2 border-white/50 rounded-tl-2xl transition-all duration-300"></div>
                            <div className="absolute top-8 right-8 w-10 h-10 border-t-2 border-r-2 border-white/50 rounded-tr-2xl transition-all duration-300"></div>
                            <div className="absolute bottom-8 left-8 w-10 h-10 border-b-2 border-l-2 border-white/50 rounded-bl-2xl transition-all duration-300"></div>
                            <div className="absolute bottom-8 right-8 w-10 h-10 border-b-2 border-r-2 border-white/50 rounded-br-2xl transition-all duration-300"></div>
                            
                            {/* Titik Tengah Crosshair */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
                                <Focus size={40} className={`opacity-40 ${scanning ? 'text-emerald-400 animate-spin-slow' : 'text-white'}`} strokeWidth={1}/>
                            </div>

                            {/* Animasi Laser Scan */}
                            {scanning && (
                                <div className="absolute top-0 left-0 w-full h-1 bg-emerald-400 shadow-[0_0_20px_rgba(52,211,153,1)] animate-[scan_2s_ease-in-out_infinite]"></div>
                            )}

                            {/* Teks Status bawah */}
                            <div className="absolute bottom-4 left-0 w-full text-center">
                                <p className={`text-[10px] font-mono tracking-widest uppercase px-4 py-1 rounded-full inline-block backdrop-blur-md ${scanning ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-black/50 text-white/70'}`}>
                                    {scanning ? scanText : "READY TO SCAN"}
                                </p>
                            </div>
                        </>
                    )}
                    <style>{`@keyframes scan { 0% { top: 0; } 50% { top: 100%; } 100% { top: 0; } } .animate-spin-slow { animation: spin 4s linear infinite; }`}</style>
                </div>

                {/* Control Panel / Result Area */}
                <div className={`p-5 rounded-[1.5rem] border transition-all duration-500 ${result ? 'bg-zinc-900 border-emerald-500/30' : 'bg-black/20 border-white/5'}`}>
                    {!scanning && !result && (
                        <button onClick={captureAndScan} className="w-full py-4 rounded-xl font-black text-sm uppercase tracking-widest bg-white text-black hover:bg-emerald-400 transition-all active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.2)] flex items-center justify-center gap-2">
                            <Scan size={18}/> Initiate Scan
                        </button>
                    )}

                    {scanning && (
                        <div className="flex flex-col items-center justify-center py-2 gap-3 text-emerald-500">
                            <Loader2 className="animate-spin" size={24}/> 
                            <span className="text-[10px] font-black uppercase tracking-widest opacity-70">Processing Neural Data...</span>
                        </div>
                    )}

                    {result && (
                        <div className="text-center animate-in slide-in-from-bottom-4">
                            <p className="text-[9px] font-bold uppercase tracking-widest opacity-50 mb-1 text-white">Identified Material</p>
                            <h3 className={`text-xl font-black mb-3 ${result.color}`}>{result.type}</h3>
                            
                            <div className="flex justify-between items-center gap-2 px-4 py-3 bg-black/40 rounded-xl border border-white/5">
                                <div className="text-left">
                                    <p className="text-[8px] uppercase tracking-widest opacity-50 text-white">Confidence</p>
                                    <span className="text-sm font-black text-white">{result.confidence}</span>
                                </div>
                                <div className="text-right">
                                    <p className="text-[8px] uppercase tracking-widest opacity-50 text-white">Reward</p>
                                    <span className={`text-lg font-black ${result.color}`}>{result.estPoints}</span>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Tutup Button bila siap */}
                {result && (
                    <button onClick={onClose} className="w-full py-4 mt-4 rounded-xl font-black text-xs uppercase tracking-widest bg-emerald-500 text-black hover:bg-emerald-400 transition-all active:scale-95 shadow-[0_0_20px_rgba(16,185,129,0.3)] flex items-center justify-center gap-2">
                        Add to Payload <ArrowRight size={16}/>
                    </button>
                )}
            </div>
        </div>
    );
};


// ========================================================
// KOMPONEN-KOMPONEN LAIN YANG SEDIA ADA
// ========================================================
export const RadialEcoWheel = ({ onSelectWaste, isDark }) => {
    const [open, setOpen] = useState(false);
    const radius = window.innerWidth < 640 ? 70 : 85; 
    return (
        <div className="relative flex items-center justify-center w-full h-full min-h-[200px] md:min-h-[220px]">
            {WASTE_OPTIONS.map((item, index) => {
                const angle = (index * (360 / WASTE_OPTIONS.length)) * (Math.PI / 180);
                const x = open ? Math.cos(angle) * radius : 0;
                const y = open ? Math.sin(angle) * radius : 0;
                return (
                    <button 
                        key={item.id} 
                        onClick={() => { setOpen(false); onSelectWaste(item.id); }} 
                        className={`absolute z-10 w-12 h-12 md:w-14 md:h-14 rounded-full shadow-xl flex items-center justify-center border-2 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group ${isDark ? 'bg-slate-800 border-slate-600 text-slate-300 hover:border-emerald-400 hover:text-emerald-400' : 'bg-white border-slate-200 text-slate-600 hover:border-emerald-500 hover:text-emerald-500'}`} 
                        style={{ transform: `translate(${x}px, ${y}px) scale(${open ? 1 : 0.4})`, opacity: open ? 1 : 0, transitionDelay: `${open ? index * 40 : 0}ms` }}
                    >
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

export const PaymentModal = ({ isOpen, onClose, onPaymentSuccess, isDark }) => {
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
          setTimeout(() => { 
            onPaymentSuccess(amount); 
            setStatus('idle'); 
            onClose(); 
          }, 3000); 
        }, 2000);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 backdrop-blur-xl animate-in fade-in">
            <div className={`w-full max-w-md rounded-[2.5rem] p-6 md:p-8 relative shadow-2xl transition-all duration-500 ${glassClass(isDark)}`}>
                {status === 'idle' && (
                    <>
                        <button onClick={onClose} className="absolute top-4 right-4 md:top-6 md:right-6 opacity-50 hover:opacity-100 bg-black/10 rounded-full p-2"><X size={20}/></button>
                        <div className="text-center mb-6 mt-4 md:mt-0"><div className="w-14 h-14 md:w-16 md:h-16 mx-auto bg-emerald-500/20 text-emerald-500 border border-emerald-500/30 rounded-2xl flex items-center justify-center mb-3"><HeartHandshake size={24}/></div><h2 className="text-xl md:text-2xl font-black tracking-tight">Support Our Mission</h2><p className="text-[10px] md:text-xs opacity-60 font-bold uppercase tracking-widest mt-1">Select Donation Amount</p></div>
                        <div className="grid grid-cols-3 gap-2 md:gap-3 mb-6">
                            {[10, 50, 100].map(val => (
                                <button key={val} onClick={() => setAmount(val)} className={`py-2 md:py-3 rounded-xl font-black text-base md:text-lg border-2 transition-all ${amount === val ? 'border-emerald-500 bg-emerald-500/20 text-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.2)]' : isDark ? 'border-white/10 text-white hover:bg-white/5' : 'border-slate-200 text-slate-800 hover:bg-slate-50'}`}>RM{val}</button>
                            ))}
                        </div>
                        <div className="mb-6"><p className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest opacity-50 mb-3 text-center">Payment Method</p><div className="grid grid-cols-2 gap-3"><div onClick={() => setMethod('fpx')} className={`p-3 md:p-4 rounded-xl border-2 text-center cursor-pointer flex flex-col items-center gap-2 transition-all ${method === 'fpx' ? 'border-blue-500 bg-blue-500/10 text-blue-500' : isDark ? 'border-white/10 opacity-50 hover:opacity-100' : 'border-slate-200 opacity-50 hover:opacity-100'}`}><Building2 size={20}/><span className="text-[10px] md:text-xs font-bold">FPX Online</span></div><div onClick={() => setMethod('card')} className={`p-3 md:p-4 rounded-xl border-2 text-center cursor-pointer flex flex-col items-center gap-2 transition-all ${method === 'card' ? 'border-purple-500 bg-purple-500/10 text-purple-500' : isDark ? 'border-white/10 opacity-50 hover:opacity-100' : 'border-slate-200 opacity-50 hover:opacity-100'}`}><CreditCard size={20}/><span className="text-[10px] md:text-xs font-bold">Card</span></div></div></div>
                        <button onClick={handlePay} className={`w-full py-4 rounded-2xl font-black text-xs md:text-sm tracking-widest uppercase transition-all active:scale-95 shadow-xl flex justify-center items-center gap-2 ${isDark ? 'bg-emerald-500 text-slate-900 hover:bg-emerald-400' : 'bg-slate-900 text-white'}`}>Pay RM{amount}.00 <ArrowRight size={16}/></button>
                    </>
                )}
                {status === 'processing' && (<div className="py-12 text-center flex flex-col items-center"><Loader2 size={40} className="text-emerald-500 animate-spin mb-6" /><h3 className="text-lg md:text-xl font-black tracking-tight">Redirecting...</h3></div>)}
                {status === 'success' && (<div className="py-12 text-center flex flex-col items-center animate-in zoom-in"><div className="w-20 h-20 bg-emerald-500 text-white rounded-full flex items-center justify-center mb-6"><CheckCircle size={40}/></div><h3 className="text-2xl md:text-3xl font-black text-emerald-500">Logged</h3><p className="text-xs md:text-sm font-bold opacity-80 mt-2">Thank you!</p></div>)}
            </div>
        </div>
    );
};

export const EcoCubeModal = ({ isOpen, onClose, isDark, topLocations = [] }) => {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 backdrop-blur-md">
            <div className={`w-full max-w-lg p-6 md:p-8 rounded-[2rem] md:rounded-[2.5rem] relative shadow-2xl ${glassClass(isDark)}`}>
                <button onClick={onClose} className="absolute top-4 right-4 opacity-50 hover:opacity-100 bg-black/10 rounded-full p-2"><X size={20}/></button>
                <div className="flex flex-col sm:flex-row items-center gap-4 mb-6 sm:mb-8 mt-4 sm:mt-0 text-center sm:text-left"><div className="bg-emerald-500/20 border border-emerald-500/30 p-3 sm:p-4 rounded-2xl text-emerald-500"><Package size={24} className="sm:w-7 sm:h-7"/></div><div><h3 className="text-xl sm:text-2xl font-black tracking-tight">Eco-Cube Matrix</h3><p className="text-[10px] sm:text-xs opacity-60 font-bold tracking-widest uppercase mt-1">Active Drop Zones</p></div></div>
                <div className={`rounded-2xl sm:rounded-3xl border overflow-x-auto mb-4 sm:mb-8 ${isDark ? 'border-white/10' : 'border-black/5'}`}>
                    <table className="w-full text-xs sm:text-sm text-left min-w-[300px]"><thead className={isDark ? 'bg-white/5' : 'bg-black/5'}><tr><th className="p-4 sm:p-5 font-bold opacity-60 uppercase tracking-widest text-[9px] sm:text-[10px]">Rank</th><th className="p-4 sm:p-5 font-bold opacity-60 uppercase tracking-widest text-[9px] sm:text-[10px]">Coordinates</th></tr></thead><tbody className={`divide-y ${isDark ? 'divide-white/5' : 'divide-black/5'}`}>{topLocations.map((loc, idx) => (<tr key={idx} className="transition-colors hover:bg-white/5"><td className="p-4 sm:p-5 font-black text-emerald-500 text-base sm:text-lg">0{idx+1}</td><td className="p-4 sm:p-5 font-bold text-sm sm:text-base">{loc.name}</td></tr>))}</tbody></table>
                </div>
            </div>
        </div>
    );
};

export const ShopModal = ({ isOpen, onClose, products = [], isDark }) => {
    const [purchasing, setPurchasing] = useState(null);
    if (!isOpen) return null;

    const handleBuy = (id) => { 
        setPurchasing(id); 
        setTimeout(() => { setPurchasing(null); alert("Order Placed!"); }, 1000); 
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 backdrop-blur-md py-10">
            <div className={`w-full max-w-3xl p-6 md:p-8 rounded-[2rem] md:rounded-[3rem] shadow-2xl relative max-h-full flex flex-col ${glassClass(isDark)}`}>
                <button onClick={onClose} className="absolute top-4 right-4 md:top-6 md:right-6 opacity-50 hover:opacity-100 bg-black/10 rounded-full p-2"><X size={20}/></button>
                <div className="flex flex-col sm:flex-row items-center gap-4 mb-6 sm:mb-10 mt-4 sm:mt-0 text-center sm:text-left"><div className="bg-orange-500/20 border border-orange-500/30 p-3 sm:p-4 rounded-2xl text-orange-500"><ShoppingBag size={24} className="sm:w-7 sm:h-7"/></div><div><h3 className="text-xl sm:text-2xl font-black tracking-tight">Eco Market</h3><p className="text-[10px] sm:text-xs opacity-60 font-bold tracking-widest uppercase mt-1">Redeem Merchandise</p></div></div>
                <div className="overflow-y-auto flex-1 pr-2 pb-4">
                    {products.length === 0 ? (<p className="text-center py-10 opacity-50 font-bold text-sm">Inventory Empty.</p>) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                            {products.map(p => (
                                <div key={p.id} className={`p-4 md:p-5 rounded-2xl md:rounded-3xl border flex flex-col transition-all hover:-translate-y-1 hover:border-emerald-500 ${isDark ? 'bg-white/5 border-white/10' : 'bg-white/50 border-black/5'}`}>
                                    <div className="h-32 md:h-36 bg-black/10 rounded-xl md:rounded-2xl mb-4 overflow-hidden"><img src={p.img} className="w-full h-full object-cover"/></div><h4 className="font-black text-sm md:text-base mb-1 truncate">{p.name}</h4><div className="flex justify-between items-end mt-auto pt-3 border-t border-black/5 dark:border-white/10"><div><p className="text-[8px] md:text-[10px] font-bold uppercase tracking-widest opacity-50 mb-1">{p.sold || 0} Acquired</p><p className="text-emerald-500 font-black text-xs md:text-sm">{p.price}</p></div><button onClick={() => handleBuy(p.id)} className="bg-emerald-500 text-white p-2.5 md:p-3 rounded-lg md:rounded-xl hover:bg-emerald-400 transition-transform active:scale-95 shadow-lg shadow-emerald-500/30">{purchasing === p.id ? <Loader2 size={16} className="animate-spin"/> : <ShoppingBag size={16}/>}</button></div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};