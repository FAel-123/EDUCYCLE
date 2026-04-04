import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Leaf, LogOut, Heart, CloudRain, Zap, Package, Camera, ShoppingBag, 
  Star, History, Truck, Plus, Minus, MapPin, Loader2, Megaphone, Calendar, 
  CheckCircle, X, ArrowRight
} from 'lucide-react';
import { getLocalISOString, INITIAL_LOCATIONS, LEADERBOARD_DATA } from '../data/constants';
import { 
  glassClass, inputClass, Toast, ThemeToggle, SettingsToggles, 
  AIScannerModal, RadialEcoWheel, PaymentModal, EcoCubeModal, ShopModal 
} from '../components/SharedComponents';

// ========================================================
// KAMUS TERJEMAHAN (ENGLISH & BAHASA MELAYU)
// ========================================================
const TRANSLATIONS = {
  en: {
    portal: "PORTAL",
    user: "USER",
    communityFund: "Community Fund",
    supportUs: "Support Us",
    dashboard: "Dashboard",
    activityOverview: "Activity Overview",
    availableBalance: "Available Balance",
    co2Offset: "CO2 Offset",
    energy: "Energy",
    quickAction: "Quick Action",
    dropZones: "Drop Zones",
    locateBins: "Locate bins",
    aiScanner: "AI Scanner",
    autoDetect: "Auto detect",
    p2pMarket: "P2P Market",
    tradePoints: "Trade points",
    upcomingInitiatives: "Upcoming Initiatives",
    noEvents: "No active events.",
    participate: "Participate",
    joinedMsg: "Joined Initiative!",
    leaderboard: "Campus Leaderboard",
    activityLedger: "Activity Ledger",
    material: "Material",
    weight: "Weight",
    status: "Status",
    noActivity: "No activity.",
    broadcasts: "Broadcasts",
    noBroadcasts: "No broadcasts.",
    initiate: "Initiate",
    recycleEntry: "Recycle Entry",
    selected: "Selected:",
    deliveryProtocol: "Delivery Protocol",
    pickup: "Pickup",
    dropoff: "Drop-off",
    adjustWeight: "Adjust Weight",
    estWeightNote: "* Please put estimated weight only",
    locDetails: "Location Details",
    locPlaceholder: "Location Details (e.g. Block A)",
    gpsLocked: "GPS Location locked.",
    gpsError: "Please 'Allow' GPS access.",
    secVerification: "Security Verification",
    imgCaptured: "Image Captured",
    tapToSnap: "Tap to snap proof",
    confirmPayload: "Confirm Payload",
    photoReq: "Photo proof required for Pickup!",
    payloadSuccess: "Payload transmitted to core.",
    thankYou: "Thank you for RM"
  },
  ms: {
    portal: "PORTAL",
    user: "PENGGUNA",
    communityFund: "Dana Komuniti",
    supportUs: "Sokong Kami",
    dashboard: "Papan Pemuka",
    activityOverview: "Ringkasan Aktiviti",
    availableBalance: "Baki Tersedia",
    co2Offset: "Serapan CO2",
    energy: "Tenaga",
    quickAction: "Tindakan Pantas",
    dropZones: "Zon Kitar Semula",
    locateBins: "Cari tong",
    aiScanner: "Pengimbas AI",
    autoDetect: "Kesan automatik",
    p2pMarket: "Pasaran P2P",
    tradePoints: "Tukar mata",
    upcomingInitiatives: "Inisiatif Akan Datang",
    noEvents: "Tiada acara aktif.",
    participate: "Sertai",
    joinedMsg: "Telah Menyertai!",
    leaderboard: "Carta Kampus",
    activityLedger: "Lejar Aktiviti",
    material: "Bahan",
    weight: "Berat",
    status: "Status",
    noActivity: "Tiada aktiviti.",
    broadcasts: "Hebahan",
    noBroadcasts: "Tiada hebahan.",
    initiate: "Mulakan",
    recycleEntry: "Kitar Semula",
    selected: "Dipilih:",
    deliveryProtocol: "Kaedah Penghantaran",
    pickup: "Ambil",
    dropoff: "Hantar",
    adjustWeight: "Tetapkan Berat",
    estWeightNote: "* Sila letak berat anggaran sahaja",
    locDetails: "Butiran Lokasi",
    locPlaceholder: "Butiran Lokasi (cth. Blok A)",
    gpsLocked: "Lokasi GPS dikunci.",
    gpsError: "Sila 'Allow' akses lokasi GPS.",
    secVerification: "Pengesahan Gambar",
    imgCaptured: "Gambar Ditangkap",
    tapToSnap: "Tekan untuk ambil bukti",
    confirmPayload: "Sahkan Hantaran",
    photoReq: "Bukti gambar diwajibkan untuk fungsi Ambil!",
    payloadSuccess: "Hantaran berjaya direkodkan.",
    thankYou: "Terima kasih atas RM"
  }
};

// ========================================================
// KOMPONEN: CURVED WEIGHT SLIDER
// ========================================================
const CurvedWeightSlider = ({ value, onChange, max = 20, isDark }) => {
    const radius = 120;
    const cx = 140;
    const cy = 140;
    const strokeWidth = 18;
    const circumference = Math.PI * radius;
    const percent = value / max;
    const strokeDashoffset = circumference - percent * circumference;

    const updateValue = (e) => {
        const svg = e.currentTarget.closest('svg');
        if(!svg) return;
        const rect = svg.getBoundingClientRect();
        
        const clientX = e.touches && e.touches.length > 0 ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches && e.touches.length > 0 ? e.touches[0].clientY : e.clientY;
        
        const dx = clientX - rect.left - cx;
        const dy = clientY - rect.top - cy;
        
        let p = 0;
        if (dy > 0) {
            p = dx < 0 ? 0 : 1; 
        } else {
            const angle = Math.atan2(dy, dx);
            p = 1 - (Math.abs(angle) / Math.PI);
        }
        
        let newValue = p * max;
        newValue = Math.round(newValue * 2) / 2;
        onChange(Math.max(0.5, Math.min(max, newValue))); 
    };

    const handlePointerDown = (e) => {
        updateValue(e);
        e.target.setPointerCapture(e.pointerId);
    };
    
    const handlePointerMove = (e) => {
        if (e.buttons > 0 || e.type.startsWith('touch')) {
            updateValue(e);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center relative w-[280px] h-[160px] mx-auto my-4">
            <svg 
                width="280" height="160" viewBox="0 0 280 160" 
                className="overflow-visible touch-none cursor-pointer"
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onTouchMove={handlePointerMove}
            >
                <defs>
                    <linearGradient id="arcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#10b981" /> 
                        <stop offset="100%" stopColor="#3b82f6" /> 
                    </linearGradient>
                    <filter id="shadow">
                        <feDropShadow dx="0" dy="4" stdDeviation="4" floodOpacity="0.3" />
                    </filter>
                </defs>
                
                <path 
                    d={`M ${cx - radius} ${cy} A ${radius} ${radius} 0 0 1 ${cx + radius} ${cy}`}
                    fill="none" 
                    stroke={isDark ? "#2c2c2e" : "#e2e8f0"} 
                    strokeWidth={strokeWidth} 
                    strokeLinecap="round" 
                />
                
                <path 
                    d={`M ${cx - radius} ${cy} A ${radius} ${radius} 0 0 1 ${cx + radius} ${cy}`}
                    fill="none" 
                    stroke="url(#arcGrad)"
                    strokeWidth={strokeWidth} 
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    style={{ transition: 'stroke-dashoffset 0.1s ease-out' }}
                />
                
                <circle 
                    cx={cx - radius * Math.cos(percent * Math.PI)} 
                    cy={cy - radius * Math.sin(percent * Math.PI)} 
                    r="14" 
                    fill="white" 
                    stroke="#10b981"
                    strokeWidth="3"
                    filter="url(#shadow)"
                    className="transition-all duration-100 ease-out"
                />
            </svg>
            
            <div className="absolute bottom-0 left-0 w-full text-center pointer-events-none">
                <span className={`text-6xl font-black tracking-tighter tabular-nums ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {value.toFixed(1)}
                </span>
                <span className="text-sm font-bold opacity-50 ml-1">kg</span>
            </div>
        </div>
    );
};
// ========================================================


export default function UserDashboard(props) {
  const { 
    currentUser, setCurrentUser, dbRequests, setDbRequests, dbEvents, 
    dbNews, dbProducts, companyFund, setCompanyFund, fundGoal, 
    isDark, setIsDark, language, setLanguage 
  } = props;

  const t = TRANSLATIONS[language] || TRANSLATIONS.en;
  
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

  useEffect(() => { 
    if (!currentUser || currentUser.role === 'admin') {
      navigate('/login', { replace: true }); 
    }
  }, [currentUser, navigate]);
  
  if (!currentUser || currentUser.role === 'admin') return null;

  const myReqs = dbRequests.filter(r => r.student === currentUser?.name && r.status === 'Approved');
  const totalPoints = myReqs.reduce((acc, curr) => acc + (curr.points || 0), 0); 
  const fundPercent = Math.min(((companyFund || 0) / (fundGoal || 10000)) * 100, 100);
  
  const handleLogout = () => { 
    setCurrentUser(null); 
    navigate('/'); 
  };
  
  const handleWheelSelection = (wasteId) => { 
    setSelectedType(wasteId); 
    setLocationInput(''); 
    setPhotoProof(false); 
    setWeightDial(1.0); 
    setShowNewEntry(true); 
  };

  // GPS SEBENAR (STRICT HARDWARE ONLY)
  const handleGetLocation = () => { 
    setIsGettingLoc(true); 
    
    if (!navigator.geolocation) {
      setIsGettingLoc(false);
      setToast({message: "Sistem GPS tidak disokong pada peranti ini.", type: "error"});
      return;
    }

    // Setting Ketat (Strict Options) untuk halang browser main tipu
    const gpsOptions = {
      enableHighAccuracy: true, 
      timeout: 10000,           
      maximumAge: 0             
    };

    navigator.geolocation.getCurrentPosition(
      (position) => {
        // Berjaya dapat koordinat dari satelit GPS
        const lat = position.coords.latitude.toFixed(5);
        const lng = position.coords.longitude.toFixed(5);
        setLocationInput(`${lat}, ${lng}`);
        setIsGettingLoc(false);
        setToast({message: t.gpsLocked, type: "success"});
      },
      (error) => {
        setIsGettingLoc(false);
        // Mesej Ralat Khas
        let errorMsg = t.gpsError;
        if (error.code === 1) errorMsg = language === 'ms' ? "Akses Dihalang: Sila 'Allow' GPS." : "Access Denied: Please 'Allow' GPS.";
        if (error.code === 2) errorMsg = language === 'ms' ? "GPS OFF: Sila hidupkan 'Location'." : "GPS OFF: Please turn on 'Location'.";
        if (error.code === 3) errorMsg = language === 'ms' ? "Satelit Timeout: Gagal mencari isyarat." : "Timeout: Failed to get signal.";
        
        setToast({message: errorMsg, type: "error"});
      },
      gpsOptions
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); 
    if (deliveryMethod === 'Pickup' && !photoProof) { 
      setToast({message: t.photoReq, type: "error"}); 
      return; 
    }
    
    let points = Math.floor(parseFloat(weightDial) * 10); 
    if (deliveryMethod === 'Pickup') points = Math.max(0, points - 20); 
    else points += 50;
    
    const payload = { 
      id: Date.now(),
      student: currentUser.name, 
      email: currentUser?.email, 
      type: selectedType, 
      weight: weightDial.toFixed(1) + 'kg', 
      location: locationInput || 'Unknown', 
      status: 'Pending', 
      date: getLocalISOString(), 
      points: points, 
      method: deliveryMethod 
    };
    
    setDbRequests([payload, ...dbRequests]);
    setToast({message: t.payloadSuccess, type: "success"}); 
    setShowNewEntry(false);
  };

  const handlePaymentSuccess = (amount) => { 
    setCompanyFund(prev => (prev || 0) + amount); 
    setToast({message: `${t.thankYou}${amount}!`, type: "success"}); 
  };
  
  const isSubmitDisabled = deliveryMethod === 'Pickup' && !photoProof;

  return (
    <div className="w-full min-h-screen pb-20 overflow-x-hidden scroll-smooth antialiased selection:bg-emerald-500 selection:text-white">
      
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      <PaymentModal isOpen={showPayment} onClose={() => setShowPayment(false)} onPaymentSuccess={handlePaymentSuccess} isDark={isDark}/>
      <AIScannerModal isOpen={showScanner} onClose={() => setShowScanner(false)} isDark={isDark} />
      <EcoCubeModal isOpen={showEcoCube} onClose={() => setShowEcoCube(false)} isDark={isDark} topLocations={INITIAL_LOCATIONS} />
      <ShopModal isOpen={showShop} onClose={() => setShowShop(false)} products={dbProducts} isDark={isDark} />

      {/* NAVBAR PORTAL */}
      <div className="fixed top-4 md:top-6 left-0 right-0 z-40 flex justify-center px-4 sm:px-6 md:px-8 pointer-events-none">
        <nav className={`w-full max-w-7xl rounded-2xl md:rounded-full px-4 sm:px-6 py-3 flex justify-between items-center transition-all duration-500 pointer-events-auto transform-gpu shadow-2xl ${
            isDark ? 'bg-zinc-900/80 backdrop-blur-2xl border border-white/5' : 'bg-white/80 backdrop-blur-2xl border border-black/5'
        }`}>
          <div className="flex items-center gap-3">
              <div className="w-8 h-8 md:w-10 md:h-10 bg-emerald-500 rounded-xl md:rounded-full flex items-center justify-center text-white shadow-[0_0_15px_rgba(16,185,129,0.3)]">
                  <Leaf size={18} className="md:w-5 md:h-5"/>
              </div>
              <span className={`font-black tracking-widest uppercase text-sm md:text-base hidden sm:block ${isDark ? 'text-zinc-100' : 'text-zinc-900'}`}>
                  {t.portal}
              </span>
          </div>
          <div className="flex items-center gap-3 md:gap-5">
              <div className="hidden sm:block">
                <SettingsToggles language={language} setLanguage={setLanguage} isDark={isDark} setIsDark={setIsDark} />
              </div>
              <div className="sm:hidden">
                <ThemeToggle isDark={isDark} setIsDark={setIsDark}/>
              </div>
              <div className={`h-6 md:h-8 w-px ${isDark ? 'bg-white/10' : 'bg-black/10'}`}></div>
              <div className="flex items-center gap-3">
                  <div className="hidden md:flex flex-col text-right justify-center">
                      <span className={`text-[9px] font-bold uppercase tracking-widest leading-tight ${totalPoints >= 500 ? 'text-yellow-500' : totalPoints >= 200 ? 'text-emerald-500' : 'opacity-50'}`}>
                          {totalPoints >= 500 ? '⭐ ECO MASTER' : totalPoints >= 200 ? '🌿 GREEN HERO' : `🌱 ${t.user}`}
                      </span>
                      <span className="text-sm font-black leading-tight truncate max-w-[140px]">{currentUser?.name}</span>
                  </div>
                  <button onClick={handleLogout} className={`w-8 h-8 md:w-10 md:h-10 rounded-xl md:rounded-full flex items-center justify-center transition-all duration-300 transform-gpu shadow-sm border ${isDark ? 'bg-white/5 text-white border-white/10 hover:bg-rose-500/20 hover:text-rose-400 hover:border-rose-500/50' : 'bg-black/5 text-slate-600 border-black/10 hover:bg-rose-50 hover:text-rose-500 hover:border-rose-200'}`}>
                      <LogOut size={16} className="md:ml-1"/>
                  </button>
              </div>
          </div>
        </nav>
      </div>

      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 pt-28 md:pt-36">
        
        {/* COMMUNITY FUND BANNER */}
        <div className={`mb-6 md:mb-10 p-5 md:p-8 rounded-[1.5rem] md:rounded-[2rem] flex flex-col md:flex-row items-start md:items-center justify-between gap-5 md:gap-8 transition-transform duration-500 transform-gpu hover:-translate-y-1 ${
            isDark ? 'bg-zinc-900/60 border border-white/5 shadow-2xl' : 'bg-white border border-black/5 shadow-xl'
        }`}>
            <div className="flex items-center gap-4 w-full md:w-auto">
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-rose-500/10 text-rose-500 flex items-center justify-center shrink-0 border border-rose-500/20">
                    <Heart size={24} className="fill-rose-500/20"/>
                </div>
                <div className="flex-1">
                    <h3 className="text-lg md:text-xl font-black tracking-tight">{t.communityFund}</h3>
                    <p className="text-[10px] md:text-xs font-bold opacity-60 uppercase tracking-widest mt-0.5">
                        RM {(companyFund || 0).toLocaleString()} / RM {(fundGoal || 10000).toLocaleString()}
                    </p>
                </div>
            </div>
            <div className="w-full flex-1 max-w-2xl hidden md:block">
                <div className={`w-full rounded-full h-3 overflow-hidden ${isDark ? 'bg-black/50' : 'bg-slate-100'}`}>
                    <div className="bg-gradient-to-r from-rose-500 to-orange-500 h-full rounded-full transition-all duration-1000 ease-out shadow-[0_0_15px_rgba(244,63,94,0.5)]" style={{width: `${fundPercent}%`}}></div>
                </div>
            </div>
            <button onClick={() => setShowPayment(true)} className={`w-full md:w-auto px-8 py-3.5 md:py-4 rounded-xl font-black text-xs uppercase tracking-widest transition-all duration-300 transform-gpu active:scale-95 shadow-lg ${isDark ? 'bg-white text-black hover:bg-zinc-200 shadow-white/10' : 'bg-black text-white hover:bg-zinc-800 shadow-black/20'}`}>
                {t.supportUs}
            </button>
        </div>

        <div className="flex justify-between items-end mb-6 md:mb-8">
            <div>
                <h1 className={`text-3xl md:text-4xl font-black tracking-tight mb-1 md:mb-2 ${isDark ? 'text-white' : 'text-zinc-900'}`}>{t.dashboard}</h1>
                <p className="text-xs md:text-sm font-bold opacity-50 uppercase tracking-widest">{t.activityOverview}</p>
            </div>
        </div>

        {/* METRICS & WHEEL GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8 mb-8 md:mb-12">
            <div className={`lg:col-span-2 rounded-[2rem] md:rounded-[3rem] p-6 sm:p-8 md:p-12 relative overflow-hidden flex flex-col justify-between min-h-[20rem] md:min-h-[24rem] border transition-transform duration-500 transform-gpu hover:-translate-y-1 ${
              isDark ? 'bg-zinc-950 border-white/5 shadow-[0_0_50px_rgba(0,0,0,0.5)]' : 'bg-zinc-50 border-black/5 shadow-xl'
            }`}>
                <div className="relative z-10 flex flex-col justify-between h-full">
                    <div>
                        <p className="text-[10px] md:text-xs font-bold uppercase tracking-widest mb-3 md:mb-4 opacity-50">{t.availableBalance}</p>
                        <h2 className={`text-6xl sm:text-7xl md:text-8xl font-black tracking-tighter mb-4 ${isDark ? 'text-white' : 'text-black'}`}>
                            {totalPoints} <span className="text-xl md:text-2xl font-medium opacity-30 tracking-normal">PTS</span>
                        </h2>
                    </div>
                    <div className={`grid grid-cols-2 gap-4 sm:gap-6 md:gap-8 mt-auto pt-6 border-t ${isDark ? 'border-white/10' : 'border-black/10'}`}>
                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                <CloudRain size={16} className="md:w-5 md:h-5 text-cyan-400"/>
                                <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest opacity-60">{t.co2Offset}</span>
                            </div>
                            <div className={`text-2xl sm:text-3xl md:text-4xl font-black ${isDark ? 'text-white' : 'text-black'}`}>
                                {(totalPoints * 0.12).toFixed(1)} <span className="text-xs md:text-sm opacity-40 font-bold">kg</span>
                            </div>
                        </div>
                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                <Zap size={16} className="md:w-5 md:h-5 text-amber-400"/>
                                <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest opacity-60">{t.energy}</span>
                            </div>
                            <div className={`text-2xl sm:text-3xl md:text-4xl font-black ${isDark ? 'text-white' : 'text-black'}`}>
                                {(totalPoints * 0.5).toFixed(0)} <span className="text-xs md:text-sm opacity-40 font-bold">kWh</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className={`rounded-[2rem] md:rounded-[3rem] p-6 sm:p-8 flex flex-col items-center justify-center min-h-[20rem] md:min-h-[24rem] border transition-transform duration-500 transform-gpu hover:-translate-y-1 ${isDark ? 'bg-zinc-900/50 border-white/5 backdrop-blur-xl' : 'bg-white border-black/5 shadow-xl'}`}>
                <h3 className="text-[10px] md:text-xs font-bold uppercase tracking-widest opacity-50 w-full text-center md:text-left mb-4">{t.quickAction}</h3>
                <div className="w-full flex-1 flex items-center justify-center scale-90 sm:scale-100 lg:scale-95 xl:scale-105 transition-transform duration-500">
                    <RadialEcoWheel onSelectWaste={handleWheelSelection} isDark={isDark} />
                </div>
            </div>
        </div>

        {/* 3 QUICK ACTION BUTTONS */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 mb-10 md:mb-14">
            <div onClick={() => setShowEcoCube(true)} className={`p-5 md:p-8 rounded-[1.5rem] md:rounded-[2rem] flex items-center justify-between cursor-pointer group transition-all duration-300 transform-gpu hover:-translate-y-1 hover:shadow-xl border ${isDark ? 'bg-zinc-900/60 border-white/5 hover:border-blue-500/50' : 'bg-white border-black/5 hover:border-blue-400'}`}>
                <div className="flex items-center gap-4 md:gap-5">
                    <div className="text-blue-500 opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300"><Package size={28} className="md:w-8 md:h-8"/></div>
                    <div><span className={`font-bold text-sm md:text-base block uppercase tracking-widest group-hover:text-blue-500 transition-colors`}>{t.dropZones}</span><span className="hidden sm:block text-[10px] md:text-xs font-bold opacity-50 mt-0.5">{t.locateBins}</span></div>
                </div>
            </div>
            <div onClick={() => setShowScanner(true)} className={`p-5 md:p-8 rounded-[1.5rem] md:rounded-[2rem] flex items-center justify-between cursor-pointer group transition-all duration-300 transform-gpu hover:-translate-y-1 hover:shadow-xl border ${isDark ? 'bg-zinc-900/60 border-white/5 hover:border-indigo-500/50' : 'bg-white border-black/5 hover:border-indigo-400'}`}>
                <div className="flex items-center gap-4 md:gap-5">
                    <div className="text-indigo-500 opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300"><Camera size={28} className="md:w-8 md:h-8"/></div>
                    <div><span className={`font-bold text-sm md:text-base block uppercase tracking-widest group-hover:text-indigo-500 transition-colors`}>{t.aiScanner}</span><span className="hidden sm:block text-[10px] md:text-xs font-bold opacity-50 mt-0.5">{t.autoDetect}</span></div>
                </div>
            </div>
            <div onClick={() => setShowShop(true)} className={`p-5 md:p-8 rounded-[1.5rem] md:rounded-[2rem] flex items-center justify-between cursor-pointer group transition-all duration-300 transform-gpu hover:-translate-y-1 hover:shadow-xl border ${isDark ? 'bg-zinc-900/60 border-white/5 hover:border-amber-500/50' : 'bg-white border-black/5 hover:border-amber-400'}`}>
                <div className="flex items-center gap-4 md:gap-5">
                    <div className="text-amber-500 opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300"><ShoppingBag size={28} className="md:w-8 md:h-8"/></div>
                    <div><span className={`font-bold text-sm md:text-base block uppercase tracking-widest group-hover:text-amber-500 transition-colors`}>{t.p2pMarket}</span><span className="hidden sm:block text-[10px] md:text-xs font-bold opacity-50 mt-0.5">{t.tradePoints}</span></div>
                </div>
            </div>
        </div>

        {/* UPCOMING INITIATIVES */}
        <div className="mb-10 md:mb-14">
            <h3 className={`text-xl md:text-2xl font-black mb-5 md:mb-6 tracking-tight flex items-center gap-3 ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                <Calendar size={24} className="text-emerald-500"/> {t.upcomingInitiatives}
            </h3>
            <div className="flex overflow-x-auto gap-4 md:gap-6 pb-6 snap-x snap-mandatory scroll-smooth hide-scrollbar">
                {dbEvents && dbEvents.length === 0 ? (
                    <p className="text-sm opacity-50 font-bold w-full text-center py-10">{t.noEvents}</p>
                ) : dbEvents?.map(ev => (
                    <div key={ev.id} className={`min-w-[85vw] sm:min-w-[320px] md:min-w-[360px] snap-center shrink-0 rounded-[1.5rem] md:rounded-[2rem] border overflow-hidden transition-transform duration-500 transform-gpu hover:-translate-y-2 hover:shadow-xl ${isDark ? 'bg-zinc-900/80 border-white/5' : 'bg-white border-black/5'}`}>
                        <div className="h-32 md:h-40 bg-black/10 relative overflow-hidden">
                            <img src={ev.img} className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity duration-500" alt="event"/>
                            <div className="absolute top-4 right-4 bg-rose-500 text-white text-[10px] md:text-xs px-4 py-1.5 md:py-2 rounded-full font-black uppercase tracking-widest shadow-lg shadow-rose-500/30">{ev.date}</div>
                        </div>
                        <div className="p-5 md:p-6">
                            <h4 className="font-black text-lg md:text-xl mb-2 truncate">{ev.title}</h4>
                            <p className="text-xs opacity-60 font-bold uppercase tracking-widest flex items-center gap-2 mb-5 md:mb-6"><MapPin size={14} /> {ev.loc}</p>
                            <button onClick={() => setToast({message: t.joinedMsg, type: "success"})} className={`w-full py-3 md:py-4 rounded-xl font-black text-xs uppercase tracking-widest transition-all duration-300 transform-gpu active:scale-95 border-2 ${isDark ? 'border-white/20 hover:bg-white hover:text-black text-white' : 'border-black/20 hover:bg-black hover:text-white text-black'}`}>{t.participate}</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>

        {/* LEADERBOARD & LEDGER SPLIT */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 lg:gap-10">
            <div>
                <h3 className={`text-xl md:text-2xl font-black mb-5 md:mb-6 tracking-tight flex items-center gap-3 ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                    <Star size={24} className="text-yellow-500"/> {t.leaderboard}
                </h3>
                <div className={`overflow-hidden rounded-[1.5rem] md:rounded-[2.5rem] border ${isDark ? 'bg-zinc-900/60 border-white/5' : 'bg-white border-black/5 shadow-lg'} p-5 md:p-8`}>
                    <div className="space-y-4 md:space-y-5">
                        {LEADERBOARD_DATA.map((item, idx) => (
                            <div key={idx} className={`flex items-center justify-between p-4 md:p-5 rounded-xl md:rounded-2xl border transition-all duration-300 transform-gpu hover:scale-[1.02] hover:shadow-md ${idx === 0 ? 'bg-zinc-950 border-zinc-800 shadow-xl' : isDark ? 'border-white/5 hover:bg-white/5' : 'border-slate-100 hover:bg-slate-50'}`}>
                                <div className="flex items-center gap-4 md:gap-5">
                                    <div className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center font-black text-sm md:text-base ${idx === 0 ? 'bg-yellow-400 text-black shadow-[0_0_15px_rgba(250,204,21,0.4)]' : 'bg-black/10 dark:bg-white/10 text-inherit'}`}>#{item.rank}</div>
                                    <span className={`font-bold text-sm md:text-base truncate max-w-[140px] sm:max-w-none ${idx === 0 ? 'text-white' : ''}`}>{item.name}</span>
                                </div>
                                <span className={`font-black tracking-tight text-base md:text-lg ${idx === 0 ? 'text-yellow-400' : 'text-emerald-500'}`}>
                                    {item.points.toLocaleString()} <span className="text-[10px] opacity-50 uppercase tracking-widest ml-1">pts</span>
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="flex flex-col gap-6 md:gap-8 lg:gap-10">
                <div>
                    <h3 className={`text-xl md:text-2xl font-black mb-5 md:mb-6 tracking-tight flex items-center gap-3 ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                        <History size={24} className="text-blue-500"/> {t.activityLedger}
                    </h3>
                    <div className={`rounded-[1.5rem] md:rounded-[2.5rem] border ${isDark ? 'bg-zinc-900/60 border-white/5' : 'bg-white border-black/5 shadow-lg'} p-5 md:p-8`}>
                        <div className="overflow-x-auto hide-scrollbar">
                            <table className="w-full text-left text-sm min-w-[400px] md:min-w-0">
                                <thead className={`border-b ${isDark ? 'border-white/10' : 'border-black/5'} uppercase text-[10px] tracking-widest opacity-50`}>
                                    <tr>
                                        <th className="p-3 md:p-4 font-bold">{t.material}</th>
                                        <th className="p-3 md:p-4 font-bold">{t.weight}</th>
                                        <th className="p-3 md:p-4 font-bold text-right">{t.status}</th>
                                    </tr>
                                </thead>
                                <tbody className={`divide-y ${isDark ? 'divide-white/5' : 'divide-black/5'}`}>
                                    {dbRequests.filter(r=>r.student === currentUser?.name).length === 0 ? (
                                        <tr>
                                            <td colSpan="3" className="p-10 text-center opacity-50 font-bold">{t.noActivity}</td>
                                        </tr>
                                    ) : dbRequests.filter(r=>r.student === currentUser?.name).slice(0,3).map(req => (
                                        <tr key={req.id} className="transition-colors duration-300 hover:bg-black/5 dark:hover:bg-white/5">
                                            <td className="p-3 md:p-4 font-black text-base">{req.type}</td>
                                            <td className="p-3 md:p-4 opacity-70 font-bold">{req.weight}</td>
                                            <td className="p-3 md:p-4 text-right">
                                                <span className={`px-3 py-1.5 rounded-md text-[10px] font-bold uppercase tracking-widest ${
                                                    req.status === 'Approved' ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' 
                                                    : req.status === 'Rejected' ? 'bg-rose-500/10 text-rose-500 border border-rose-500/20' 
                                                    : 'bg-black/5 dark:bg-white/10 text-slate-800 dark:text-white border border-black/10 dark:border-white/20'
                                                }`}>
                                                    {req.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <div>
                    <h3 className={`text-xl md:text-2xl font-black mb-5 md:mb-6 tracking-tight flex items-center gap-3 ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                        <Megaphone size={24} className="text-orange-500"/> {t.broadcasts}
                    </h3>
                    <div className={`p-6 md:p-8 rounded-[1.5rem] md:rounded-[2.5rem] border ${isDark ? 'bg-zinc-900/60 border-white/5' : 'bg-white border-black/5 shadow-lg'}`}>
                        {dbNews && dbNews.length === 0 ? (
                            <p className="text-sm opacity-50 font-bold text-center py-8">{t.noBroadcasts}</p>
                        ) : (
                            <div className="space-y-6">
                                {dbNews?.map(n => (
                                    <div key={n.id} className={`pb-6 border-b last:border-0 last:pb-0 ${isDark ? 'border-white/10' : 'border-black/5'}`}>
                                        <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-500 block mb-2">{n.date}</span>
                                        <h4 className="font-black text-base md:text-lg mb-2 leading-tight">{n.title}</h4>
                                        <p className="text-sm opacity-70 leading-relaxed font-medium">{n.content}</p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
            
        </div>
      </main>

      {/* POPUP: NEW ENTRY MODAL */}
      {showNewEntry && (
        <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-md sm:p-4 animate-in fade-in duration-300">
            <div className={`w-full max-w-md sm:rounded-[2.5rem] rounded-t-[2rem] p-6 sm:p-8 relative shadow-2xl transition-all duration-300 animate-in slide-in-from-bottom-8 sm:slide-in-from-bottom-0 sm:zoom-in-95 ${
                isDark ? 'bg-[#1c1c1e] border border-white/10 text-white' : 'bg-white border border-black/5 text-black'
            }`}>
                
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-emerald-500 mb-1">{t.initiate}</p>
                        <h2 className="text-2xl font-black tracking-tight">{t.recycleEntry}</h2>
                    </div>
                    <button onClick={() => setShowNewEntry(false)} className={`p-2 rounded-full transition-colors ${isDark ? 'bg-white/10 hover:bg-white/20' : 'bg-black/5 hover:bg-black/10'}`}>
                        <X size={20}/>
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5 md:space-y-6">
                    
                    {/* SEGMENTED CONTROL */}
                    <div>
                        <label className="block text-[10px] font-bold uppercase tracking-widest opacity-50 mb-3 text-center">{t.deliveryProtocol}</label>
                        <div className={`flex p-1 rounded-xl ${isDark ? 'bg-black/40' : 'bg-slate-100'}`}>
                            {['Pickup', 'Drop-off'].map(m => (
                                <button 
                                    key={m}
                                    type="button"
                                    onClick={() => { setDeliveryMethod(m); setPhotoProof(false); }} 
                                    className={`flex-1 py-2.5 text-xs font-bold rounded-lg transition-all duration-300 flex items-center justify-center gap-2 ${
                                        deliveryMethod === m 
                                        ? (isDark ? 'bg-[#2c2c2e] shadow-sm text-white' : 'bg-white shadow-sm text-black') 
                                        : 'opacity-50 hover:opacity-80'
                                    }`}
                                >
                                    <Truck size={14} className={m === 'Drop-off' ? 'hidden' : ''}/>
                                    <Package size={14} className={m === 'Pickup' ? 'hidden' : ''}/>
                                    {m === 'Pickup' ? t.pickup : t.dropoff}
                                </button>
                            ))}
                        </div>
                    </div>
                    
                    {/* CURVED WEIGHT SLIDER */}
                    <div className="flex flex-col items-center py-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest opacity-50 mb-2">{t.adjustWeight}</label>
                        
                        <CurvedWeightSlider 
                            value={weightDial} 
                            onChange={setWeightDial} 
                            max={20} 
                            isDark={isDark} 
                        />
                        
                        <span className="text-[9px] font-bold uppercase tracking-widest opacity-40 mt-2 text-center">
                            {t.estWeightNote}
                        </span>
                    </div>

                    {/* LOCATION */}
                    <div className="relative mt-2">
                        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none opacity-40">
                            <MapPin size={18}/>
                        </div>
                        <input 
                            value={locationInput} 
                            onChange={e => setLocationInput(e.target.value)} 
                            placeholder={t.locPlaceholder} 
                            required 
                            className={`w-full py-4 pl-12 pr-14 text-sm font-bold outline-none transition-all rounded-2xl ${
                                isDark ? 'bg-[#2c2c2e] focus:bg-[#3a3a3c] placeholder-white/30' : 'bg-slate-100 focus:bg-slate-200 placeholder-black/30'
                            }`}
                        />
                        {deliveryMethod === 'Pickup' && (
                            <button type="button" onClick={handleGetLocation} className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-emerald-500/20 text-emerald-500 rounded-xl hover:bg-emerald-500 hover:text-white transition-all duration-300" title="Get Current Location">
                                {isGettingLoc ? <Loader2 size={16} className="animate-spin"/> : <MapPin size={16}/>}
                            </button>
                        )}
                    </div>

                    {/* SECURITY VERIFICATION */}
                    {deliveryMethod === 'Pickup' && (
                        <div className="animate-in zoom-in duration-300">
                            <label className="block text-[10px] font-bold uppercase tracking-widest opacity-50 mb-2 text-center text-rose-500">{t.secVerification}</label>
                            <div onClick={() => setPhotoProof(true)} className={`w-full h-28 rounded-2xl border-2 flex flex-col items-center justify-center cursor-pointer transition-all duration-300 ${
                                photoProof 
                                ? 'border-emerald-500 bg-emerald-500/10 text-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.2)]' 
                                : (isDark ? 'border-dashed border-white/20 bg-[#2c2c2e]' : 'border-dashed border-black/20 bg-slate-100')
                            }`}>
                                {photoProof ? (
                                    <>
                                        <CheckCircle size={32} className="mb-2 text-emerald-500" />
                                        <span className="text-xs font-bold uppercase tracking-widest text-emerald-500">{t.imgCaptured}</span>
                                    </>
                                ) : (
                                    <>
                                        <Camera size={32} className="mb-2" />
                                        <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest">{t.tapToSnap}</span>
                                    </>
                                )}
                            </div>
                        </div>
                    )}

                    <button disabled={isSubmitDisabled} className={`w-full py-4 md:py-5 rounded-2xl font-black text-sm tracking-widest uppercase transition-all duration-300 transform-gpu flex justify-center items-center gap-3 ${
                        isSubmitDisabled 
                        ? (isDark ? 'bg-white/5 text-white/30 cursor-not-allowed' : 'bg-black/5 text-black/30 cursor-not-allowed') 
                        : (isDark ? 'bg-white text-black hover:bg-zinc-200 active:scale-95 shadow-[0_0_30px_rgba(255,255,255,0.2)]' : 'bg-black text-white hover:bg-zinc-800 active:scale-95 shadow-[0_10px_30px_rgba(0,0,0,0.3)]')
                    }`}>
                        {t.confirmPayload} <ArrowRight size={20}/>
                    </button>
                </form>
            </div>
        </div>
      )}
    </div>
  );
}