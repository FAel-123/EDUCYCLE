import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  CheckCircle, XCircle, AlertTriangle, Loader2, AlertCircle, X, 
  Megaphone, Package, Clock, ShoppingBag, Heart, Copy, Check, 
  Users, Star, Globe, Sun, Moon, BookOpen, Home
} from 'lucide-react';
import { supabase } from '../supabaseClient';
import { VOLUNTEER_ROLES } from '../data/constants';

export const Toast = ({ message, type, onClose }) => {
  useEffect(() => { const timer = setTimeout(onClose, 2000); return () => clearTimeout(timer); }, [onClose]);
  return (
    <div className={`fixed top-4 right-4 z-100 px-4 py-3 md:px-6 md:py-4 rounded-xl shadow-2xl flex items-center gap-3 animate-in slide-in-from-right duration-300 ${type === 'error' ? 'bg-red-500 text-white' : 'bg-emerald-600 text-white'}`}>
      {type === 'error' ? <XCircle size={24}/> : <CheckCircle size={24}/>}
      <span className="font-medium text-sm md:text-base">{message}</span>
    </div>
  );
};

export const NotFoundPage = () => {
    const navigate = useNavigate();
    return (
        <div className="min-h-screen bg-emerald-600 flex flex-col items-center justify-center text-white p-6 text-center">
            <BookOpen size={80} className="mb-6 animate-bounce" />
            <h1 className="text-7xl md:text-9xl font-black mb-2">404</h1>
            <button onClick={() => navigate('/')} className="bg-white text-emerald-700 px-6 py-3 rounded-full font-bold shadow-lg mt-4 flex items-center gap-2 hover:scale-105 transition-transform">
                <Home size={20}/> Back to Home
            </button>
        </div>
    );
};

export const ConfirmModal = ({ isOpen, onClose, onConfirm, title, message, isDark }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
      <div className={`w-full max-w-sm md:max-w-md p-6 md:p-8 rounded-2xl shadow-2xl ${isDark ? 'bg-slate-900 border border-slate-700 text-white' : 'bg-white text-slate-900'}`}>
        <div className="flex flex-col items-center text-center mb-6">
            <div className="w-16 h-16 bg-red-100 text-red-500 rounded-full flex items-center justify-center mb-4"><AlertTriangle size={32}/></div>
            <h3 className="text-xl md:text-2xl font-black">{title}</h3>
            <p className="text-sm md:text-base opacity-70 mt-2">{message}</p>
        </div>
        <div className="grid grid-cols-2 gap-4">
            <button onClick={onClose} className={`py-3 rounded-xl font-bold text-sm md:text-base transition-colors ${isDark ? 'bg-slate-800 hover:bg-slate-700' : 'bg-slate-100 hover:bg-slate-200'}`}>Cancel</button>
            <button onClick={onConfirm} className="py-3 rounded-xl font-bold text-sm md:text-base bg-red-500 hover:bg-red-600 text-white transition-colors">Delete</button>
        </div>
      </div>
    </div>
  );
};

export const SettingsToggles = ({ language, setLanguage, isDark, setIsDark, isLanding = false }) => (
    <div className="flex items-center gap-2 md:gap-3">
        <button onClick={setLanguage} className={`px-3 py-2 rounded-full font-bold text-xs md:text-sm flex items-center gap-2 border transition-colors ${isLanding ? 'bg-white/10 text-white border-white/20 hover:bg-white/20' : isDark ? 'bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'}`}>
            <Globe size={16}/> {language === 'en' ? 'EN' : 'MS'}
        </button>
        <button onClick={setIsDark} className={`p-2 md:p-2.5 rounded-full border transition-colors ${isLanding ? 'bg-white/10 text-white border-white/20 hover:bg-white/20' : isDark ? 'bg-slate-800 text-yellow-400 border-slate-700 hover:bg-slate-700' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'}`}>
            {isDark ? <Sun size={18}/> : <Moon size={18}/>}
        </button>
    </div>
);

export const TeamCard = ({ member, isDark }) => (
    <div className={`w-44 md:w-56 p-5 md:p-6 rounded-2xl relative group flex flex-col items-center text-center z-10 transition-transform hover:-translate-y-2 ${isDark ? 'bg-slate-900 border border-slate-800' : 'bg-white shadow-xl'}`}>
        <div className={`w-16 h-16 md:w-20 md:h-20 mx-auto rounded-full flex items-center justify-center text-white mb-4 shadow-lg ${member.color}`}>
            <member.icon size={28} className="md:w-8 md:h-8" />
        </div>
        <h3 className="text-base md:text-lg font-bold mb-1 leading-tight">{member.name}</h3>
        <p className={`text-xs md:text-sm font-bold uppercase tracking-wider mb-3 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{member.role}</p>
        <div className={`px-3 py-1 rounded-full text-xs font-medium w-full truncate ${isDark ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-600'}`}>{member.dept}</div>
    </div>
);

export const RedeemModal = ({ isOpen, onClose, reward, userPoints, onConfirm, isDark }) => {
    if (!isOpen || !reward) return null;
    const canAfford = userPoints >= reward.cost;
    const [proc, setProc] = useState(false);
    return (
        <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm">
            <div className={`w-full max-w-sm md:max-w-md p-6 md:p-8 rounded-3xl shadow-2xl relative ${isDark ? 'bg-slate-900 text-white border-slate-700' : 'bg-white text-slate-900'}`}>
                <button onClick={onClose} className="absolute top-4 right-4 p-2 opacity-50 hover:opacity-100"><X size={24}/></button>
                <div className="text-center mb-6 pt-4">
                    <div className={`w-24 h-24 mx-auto rounded-full flex items-center justify-center mb-4 ${canAfford ? 'bg-orange-100 text-orange-500' : 'bg-slate-100 text-slate-400'}`}>
                        <reward.icon size={48}/>
                    </div>
                    <h3 className="text-xl md:text-2xl font-black">{reward.name}</h3>
                    <p className="text-base opacity-70 mt-1">Cost: <span className="font-bold">{reward.cost} pts</span></p>
                </div>
                {!canAfford && <div className="bg-red-500/10 text-red-500 p-4 rounded-xl text-center text-sm font-bold mb-6 flex items-center justify-center gap-2"><AlertCircle size={18}/> Insufficient points ({userPoints})</div>}
                <button onClick={() => {setProc(true); onConfirm(reward);}} disabled={!canAfford || proc} className={`w-full py-4 rounded-xl font-bold text-base flex justify-center transition-transform active:scale-95 ${!canAfford ? 'bg-slate-300 text-slate-500 cursor-not-allowed' : 'bg-orange-500 hover:bg-orange-600 text-white'}`}>
                    {proc ? <Loader2 className="animate-spin" size={24}/> : "Confirm Redeem"}
                </button>
            </div>
        </div>
    );
};

export const EcoCubeModal = ({ isOpen, onClose, isDark, topLocations }) => {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm">
            <div className={`w-full max-w-md md:max-w-lg p-6 md:p-8 rounded-3xl shadow-2xl relative ${isDark ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'}`}>
                <button onClick={onClose} className="absolute top-4 right-4 p-2 opacity-50 hover:opacity-100"><X size={24}/></button>
                <div className="flex items-center gap-4 mb-6">
                    <div className="bg-emerald-500 p-4 rounded-xl text-white"><Package size={28}/></div>
                    <div><h3 className="text-2xl font-black">Eco-Cube Hub</h3><p className="text-sm opacity-70">Current Top Locations</p></div>
                </div>
                <div className={`rounded-xl border overflow-hidden mb-6 ${isDark ? 'border-slate-700' : 'border-slate-200'}`}>
                    <table className="w-full text-sm md:text-base text-left">
                        <thead className={isDark ? 'bg-slate-800' : 'bg-slate-50'}><tr><th className="p-4">Rank</th><th className="p-4">Location</th></tr></thead>
                        <tbody className="divide-y divide-slate-200/20">{topLocations.map((loc, idx) => (<tr key={idx}><td className="p-4 font-bold text-emerald-500">#{idx+1}</td><td className="p-4 font-medium">{loc.name}</td></tr>))}</tbody>
                    </table>
                </div>
                <button onClick={onClose} className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-base rounded-xl transition-colors">Got it!</button>
            </div>
        </div>
    );
};

export const ShopModal = ({ isOpen, onClose, products, isDark }) => {
    const [purchasing, setPurchasing] = useState(null);
    if (!isOpen) return null;
    const handleBuy = (id) => {
        setPurchasing(id);
        setTimeout(async () => {
            const product = products.find(p => p.id === id);
            await supabase.from('products').update({ sold: (product.sold || 0) + 1 }).eq('id', id);
            setPurchasing(null);
            alert("Thank you! Order placed.");
        }, 1000);
    };
    return (
        <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm">
            <div className={`w-full max-w-2xl p-6 md:p-8 rounded-3xl shadow-2xl relative max-h-[85vh] flex flex-col ${isDark ? 'bg-slate-900 text-white border-slate-700' : 'bg-white text-slate-900'}`}>
                <button onClick={onClose} className="absolute top-4 right-4 p-2 opacity-50 hover:opacity-100"><X size={24}/></button>
                <div className="flex items-center gap-4 mb-8">
                    <div className="bg-orange-500 p-4 rounded-xl text-white shadow-lg"><ShoppingBag size={28}/></div>
                    <div><h3 className="text-2xl font-black">Recycle Shop</h3><p className="text-sm opacity-70">Support our green initiative.</p></div>
                </div>
                <div className="overflow-y-auto flex-1 pr-2">
                    {products?.length === 0 ? <p className="text-center py-20 opacity-50 text-lg">No items on the shelf yet.</p> : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                            {products?.map(p => (
                                <div key={p.id} className={`p-4 rounded-2xl border flex flex-col ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100 shadow-sm'}`}>
                                    <div className="h-40 bg-slate-200 rounded-xl mb-4 overflow-hidden"><img src={p.img} className="w-full h-full object-cover"/></div>
                                    <h4 className="font-bold text-base mb-1 truncate">{p.name}</h4>
                                    <div className="flex justify-between items-end mt-auto pt-3 border-t border-slate-500/20">
                                        <div><p className="text-xs opacity-60 mb-1">{p.sold || 0} sold</p><p className="text-emerald-500 font-black text-sm md:text-base">{p.price}</p></div>
                                        <button onClick={() => handleBuy(p.id)} className="bg-emerald-500 text-white p-3 rounded-xl hover:bg-emerald-600 transition-transform active:scale-95">{purchasing === p.id ? <Loader2 size={20} className="animate-spin"/> : <ShoppingBag size={20}/>}</button>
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

export const DonateModal = ({ isOpen, onClose, isDark }) => {
  const [copied, setCopied] = useState(false);
  if (!isOpen) return null;
  const handleCopy = () => { navigator.clipboard.writeText("8001234567"); setCopied(true); setTimeout(() => setCopied(false), 2000); };
  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm">
      <div className={`w-full max-w-sm md:max-w-md p-6 md:p-8 rounded-3xl shadow-2xl relative ${isDark ? 'bg-slate-900 text-white border-slate-700' : 'bg-white text-slate-900'}`}>
        <button onClick={onClose} className="absolute top-4 right-4 p-2 opacity-50 hover:opacity-100"><X size={24}/></button>
        <div className="text-center mb-8">
            <h3 className="text-2xl md:text-3xl font-black mb-2 flex items-center justify-center gap-3"><Heart size={32} className="text-red-500 fill-red-500"/> Donate</h3>
            <p className="text-sm md:text-base opacity-70">Scan to contribute to our eco-mission.</p>
        </div>
        <div className="bg-white p-4 rounded-2xl w-48 h-48 md:w-56 md:h-56 mx-auto mb-8 flex items-center justify-center border-4 border-slate-100"><img src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=DuitNow-EduCycle-Donation" alt="QR" className="w-full h-full"/></div>
        <div className={`p-4 md:p-5 rounded-xl flex items-center justify-between mb-8 ${isDark ? 'bg-slate-800' : 'bg-slate-50'}`}>
            <div className="text-left"><p className="text-xs font-bold uppercase opacity-50 mb-1">CIMB Bank</p><p className="font-mono font-bold text-lg md:text-xl tracking-wider">8001234567</p><p className="text-sm opacity-70">EduCycle Ventures</p></div>
            <button onClick={handleCopy} className={`p-3 md:p-4 rounded-xl transition-all ${copied ? 'bg-emerald-500 text-white' : isDark ? 'bg-slate-700 hover:bg-slate-600' : 'bg-white shadow-sm hover:bg-slate-200 border'}`}>{copied ? <Check size={24}/> : <Copy size={24}/>}</button>
        </div>
        <button onClick={onClose} className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-base rounded-xl transition-transform active:scale-95">I have transferred</button>
      </div>
    </div>
  );
};

export const ParticipantsModal = ({ isOpen, onClose, participants, isDark }) => {
    if(!isOpen) return null;
    return (
        <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm">
            <div className={`w-full max-w-lg p-6 md:p-8 rounded-3xl shadow-2xl relative max-h-[80vh] flex flex-col ${isDark ? 'bg-slate-900 text-white border-slate-700' : 'bg-white text-slate-900'}`}>
                <button onClick={onClose} className="absolute top-4 right-4 p-2 opacity-50 hover:opacity-100"><X size={24}/></button>
                <h3 className="text-xl md:text-2xl font-black mb-6 flex items-center gap-3"><Users className="text-blue-500" size={28}/> Participant List</h3>
                <div className="overflow-y-auto flex-1 pr-2">
                    {participants?.length === 0 ? <p className="text-center py-10 opacity-50 text-base">No participants yet.</p> : (
                        <table className="w-full text-left text-sm md:text-base">
                            <thead className={`sticky top-0 ${isDark ? 'bg-slate-900' : 'bg-white'}`}><tr className="border-b opacity-50"><th className="pb-3 font-bold">Name</th><th className="pb-3 font-bold">Email</th></tr></thead>
                            <tbody className="divide-y opacity-90">{participants?.map((p, idx) => (<tr key={idx}><td className="font-bold py-4">{p.student_name}</td><td className="py-4 opacity-70">{p.student_email}</td></tr>))}</tbody>
                        </table>
                    )}
                </div>
            </div>
        </div>
    );
};

export const MembershipPayModal = ({ isOpen, onClose, onSuccess, isDark }) => {
    const [processing, setProcessing] = useState(false);
    if (!isOpen) return null;
    const handlePay = () => { setProcessing(true); setTimeout(() => { setProcessing(false); onSuccess("UK" + Math.floor(100000 + Math.random() * 900000)); }, 1500); };
    return (
        <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm">
            <div className={`w-full max-w-sm md:max-w-md p-8 md:p-10 rounded-3xl shadow-2xl relative text-center ${isDark ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'}`}>
                <button onClick={onClose} className="absolute top-4 right-4 p-2 opacity-50 hover:opacity-100"><X size={24}/></button>
                <div className="w-20 h-20 bg-yellow-400 rounded-full mx-auto mb-6 flex items-center justify-center shadow-lg animate-bounce"><Star size={40} className="text-white fill-white"/></div>
                <h3 className="text-2xl md:text-3xl font-black mb-3">Upgrade to Premium</h3>
                <p className="text-sm md:text-base opacity-70 mb-8">Unlock exclusive volunteering events.</p>
                <div className={`p-5 rounded-xl mb-8 flex justify-between items-center ${isDark ? 'bg-slate-800' : 'bg-slate-50'}`}><span className="font-bold text-base">Fee</span><span className="font-black text-2xl text-emerald-500">RM 10.00</span></div>
                <button onClick={handlePay} disabled={processing} className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-base rounded-xl flex items-center justify-center gap-3 transition-transform active:scale-95">{processing ? <Loader2 size={24} className="animate-spin"/> : "Pay Now & Join"}</button>
            </div>
        </div>
    );
};

export const NewsModal = ({ isOpen, onClose, news, isDark }) => {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm">
            <div className={`w-full max-w-md md:max-w-lg p-6 md:p-8 rounded-3xl shadow-2xl relative max-h-[80vh] flex flex-col ${isDark ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'}`}>
                <button onClick={onClose} className="absolute top-4 right-4 p-2 opacity-50 hover:opacity-100"><X size={24}/></button>
                <h3 className="text-xl md:text-2xl font-black mb-6 flex items-center gap-3"><Megaphone size={28} className="text-red-500"/> Latest Updates</h3>
                <div className="overflow-y-auto flex-1 pr-2">
                    {news?.length === 0 ? <p className="text-center py-10 opacity-50 text-base">No updates available.</p> : (
                        <div className="space-y-4">
                            {news?.map(n => (
                                <div key={n.id} className={`p-5 rounded-2xl border ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                                    <span className="text-xs font-bold uppercase opacity-60 mb-2 block">{n.date}</span>
                                    <h4 className="font-bold text-base md:text-lg mb-2">{n.title}</h4>
                                    <p className="text-sm md:text-base opacity-70 leading-relaxed">{n.content}</p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export const VolunteerModal = ({ isOpen, onClose, event, onConfirm, isDark }) => {
    const [selectedRole, setSelectedRole] = useState(null);
    const [roleCounts, setRoleCounts] = useState({});
    const [loadingCounts, setLoadingCounts] = useState(true);

    useEffect(() => { if (isOpen && event) fetchCounts(); }, [isOpen, event]);
    const fetchCounts = async () => { setLoadingCounts(true); const { data } = await supabase.from('event_volunteers').select('role').eq('event_id', event?.id); if (data) { const counts = {}; data.forEach(item => { counts[item.role] = (counts[item.role] || 0) + 1; }); setRoleCounts(counts); } setLoadingCounts(false); };

    if (!isOpen || !event) return null;
    const totalNeeded = event.volunteers_needed || 20; 
    const limitPerRole = Math.ceil(totalNeeded / 4);

    return (
        <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm">
            <div className={`w-full max-w-md md:max-w-lg p-6 md:p-8 rounded-3xl shadow-2xl relative ${isDark ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'}`}>
                <button onClick={onClose} className="absolute top-4 right-4 p-2 opacity-50 hover:opacity-100"><X size={24}/></button>
                <div className="mb-8">
                    <h3 className="text-xl md:text-2xl font-black mb-2">Volunteer Registration</h3>
                    <p className="text-sm md:text-base opacity-70">Event: {event.title}</p>
                    <p className="text-sm md:text-base text-emerald-500 font-bold mt-1">Target: {totalNeeded} Volunteers</p>
                </div>
                <p className="text-sm md:text-base font-bold mb-4">Select Role:</p>
                {loadingCounts ? <div className="text-center py-6"><Loader2 size={32} className="animate-spin mx-auto opacity-50"/></div> : (
                    <div className="grid grid-cols-1 gap-3 md:gap-4 mb-8">
                        {VOLUNTEER_ROLES.map(role => {
                            const currentCount = roleCounts[role.name] || 0; const isFull = currentCount >= limitPerRole;
                            return (
                                <div key={role.id} onClick={() => !isFull && setSelectedRole(role.id)} className={`p-4 rounded-xl border-2 flex justify-between items-center transition-all ${isFull ? 'opacity-50 grayscale' : 'cursor-pointer'} ${selectedRole === role.id ? 'border-emerald-500 bg-emerald-500/10' : isDark ? 'border-slate-700 hover:border-slate-600' : 'border-slate-200 hover:border-emerald-100'}`}>
                                    <div className="flex items-center gap-4">
                                        <div className={`${role.color} p-3 rounded-xl text-white`}><role.icon size={20}/></div>
                                        <div><span className="text-sm md:text-base font-bold block">{role.name}</span><span className={`text-xs font-bold ${isFull ? 'text-red-500' : 'text-emerald-600'}`}>{isFull ? "FULL" : `${limitPerRole - currentCount} slots left`}</span></div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
                <button disabled={!selectedRole} onClick={() => onConfirm(event.id, VOLUNTEER_ROLES.find(r => r.id === selectedRole).name)} className={`w-full py-4 font-bold text-base rounded-xl transition-transform ${selectedRole ? 'bg-emerald-600 text-white active:scale-95 shadow-lg' : 'bg-slate-200 text-slate-400 cursor-not-allowed'}`}>Confirm Registration</button>
            </div>
        </div>
    );
};