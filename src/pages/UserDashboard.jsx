import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Leaf, Bell, LogOut, Plus, CloudRain, Zap, Fish, Gift, ChevronRight, Star, 
  Package, ShoppingBag, Calendar, MapPin, Users, History, CheckCircle, XCircle, Loader2, Megaphone, Eye, Truck, BookOpen, BarChart3
} from 'lucide-react';

import { supabase } from '../supabaseClient';
import { getLocalISOString, REWARDS_DATA, WASTE_OPTIONS } from '../data/constants';
import { Toast, DonateModal, RedeemModal, EcoCubeModal, ShopModal, MembershipPayModal, NewsModal, SettingsToggles } from '../components/SharedComponents';

export default function UserDashboard({ currentUser, setCurrentUser, dbRequests, setDbRequests, dbEvents, dbNews, dbRedemptions, dbProducts, fetchData, companyFund, fundGoal, t, language, setLanguage, isDark, setIsDark, joinedEventIds, winningLocations }) {
  const navigate = useNavigate();
  const [showNewEntry, setShowNewEntry] = useState(false);
  const [showDonate, setShowDonate] = useState(false);
  const [showEcoCube, setShowEcoCube] = useState(false); 
  const [showShop, setShowShop] = useState(false); 
  const [showMemberPay, setShowMemberPay] = useState(false);
  const [showNews, setShowNews] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [selectedTypes, setSelectedTypes] = useState(['Plastic']);
  const [deliveryMethod, setDeliveryMethod] = useState('Pickup');
  const [expandedImage, setExpandedImage] = useState(null);
  const [toast, setToast] = useState(null);
  const [selectedReward, setSelectedReward] = useState(null);

  useEffect(() => { 
      if (!currentUser || currentUser.role === 'admin') navigate('/login', { replace: true }); 
  }, [currentUser, navigate]);
  
  if (!currentUser || currentUser.role === 'admin') return null;

  useEffect(() => {
    const lastReadId = parseInt(localStorage.getItem('last_read_news_id') || '0');
    if (dbNews?.length > 0 && dbNews[0].id > lastReadId) {
        setUnreadCount(dbNews.filter(n => n.id > lastReadId).length);
    } else {
        setUnreadCount(0);
    }
  }, [dbNews]);

  const handleOpenNews = () => {
      setShowNews(true);
      setUnreadCount(0);
      if(dbNews?.length > 0) localStorage.setItem('last_read_news_id', dbNews[0].id.toString());
  };

  const safeReqs = dbRequests || [];
  const myReqs = safeReqs.filter(r => r.student === currentUser.name && r.status === 'Approved');
  const totalEarned = myReqs.reduce((acc, curr) => acc + (curr.points || 0), 0);
  const safeReds = dbRedemptions || [];
  const myRedemptions = safeReds.filter(r => r.student_name === currentUser.name);
  const totalSpent = myRedemptions.reduce((acc, curr) => acc + (curr.cost || 0), 0);
  const totalPoints = totalEarned - totalSpent; 
  const fundProgress = Math.min((companyFund / fundGoal) * 100, 100);
  
  const handleLogout = () => { setCurrentUser(null); navigate('/'); };
  const toggleSelection = (id) => { if (selectedTypes.includes(id)) { if (selectedTypes.length > 1) setSelectedTypes(selectedTypes.filter(t => t !== id)); } else { setSelectedTypes([...selectedTypes, id]); } };
  const triggerRedeem = (reward) => { setSelectedReward(reward); };

  const confirmRedeem = async (reward) => {
      const { error } = await supabase.from('redemptions').insert([{ student_name: currentUser.name, reward_name: reward.name, cost: reward.cost }]);
      if (!error) { setToast({message: `Redeemed ${reward.name}!`, type: "success"}); fetchData(); } 
      else { setToast({message: "Redemption failed!", type: "error"}); }
      setSelectedReward(null);
  };
  
  const handleJoinEvent = async (ev) => { 
      await supabase.from('event_participants').insert([{ event_id: ev.id, student_name: currentUser.name, student_email: currentUser.email }]);
      await supabase.from('events').update({ participants: (ev.participants || 0) + 1 }).eq('id', ev.id); 
      setToast({message: `Joined ${ev.title} successfully!`, type: "success"}); 
      fetchData(); 
  };
  
  const handleImageClick = (ev) => { if(ev.zoom_enabled) { setExpandedImage(ev.img); } };
  
  const handleSubmit = async (e) => {
    e.preventDefault(); setLoading(true);
    const weight = parseFloat(e.target.weight.value);
    let points = Math.floor(weight * 10); 
    if (deliveryMethod === 'Pickup') points = Math.max(0, points - 20); else points += 50;
    
    const payload = { student: currentUser.name, email: currentUser.email, type: selectedTypes.join(', '), weight: weight + 'kg', location: e.target.location.value, status: 'Pending', date: getLocalISOString(), points, method: deliveryMethod };
    
    const { error } = await supabase.from('requests').insert([payload]);
    if (error) { 
        setDbRequests([{ id: Date.now(), ...payload }, ...safeReqs]);
        setToast({message: "Request submitted (Local Mode)!", type: "success"}); 
    } else { 
        setToast({message: "Request submitted!", type: "success"}); 
    }
    
    setShowNewEntry(false); 
    fetchData();
    setLoading(false);
  };

  const handleUpgradeMember = (generatedId) => {
      const updatedUser = { ...currentUser, isMember: true, memberId: generatedId };
      setCurrentUser(updatedUser); 
      const membersDb = JSON.parse(localStorage.getItem('educycle_members_db') || '{}');
      membersDb[currentUser.email] = { isMember: true, memberId: generatedId };
      localStorage.setItem('educycle_members_db', JSON.stringify(membersDb));
      setShowMemberPay(false);
      navigate('/member-zone');
  };

  return (
    <div className={`min-h-screen font-sans pb-20 ${isDark ? 'bg-slate-900 text-slate-100' : 'bg-slate-50 text-slate-800'}`}>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      <DonateModal isOpen={showDonate} onClose={() => setShowDonate(false)} isDark={isDark} />
      <RedeemModal isOpen={!!selectedReward} onClose={() => setSelectedReward(null)} reward={selectedReward} userPoints={totalPoints} onConfirm={confirmRedeem} isDark={isDark} />
      <EcoCubeModal isOpen={showEcoCube} onClose={() => setShowEcoCube(false)} isDark={isDark} topLocations={winningLocations} />
      <ShopModal isOpen={showShop} onClose={() => setShowShop(false)} products={dbProducts} isDark={isDark} />
      <MembershipPayModal isOpen={showMemberPay} onClose={() => setShowMemberPay(false)} onSuccess={handleUpgradeMember} isDark={isDark} />
      <NewsModal isOpen={showNews} onClose={() => setShowNews(false)} news={dbNews} isDark={isDark} />

      <header className={`sticky top-0 z-40 shadow-sm ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'} border-b`}>
        <div className="bg-[#0f172a] text-white py-3 md:py-4 px-4 md:px-6 group relative overflow-hidden transition-all hover:bg-slate-900">
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500 rounded-full blur-[100px] opacity-10 pointer-events-none"></div>
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 relative z-10">
                <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-start">
                    <div className="flex items-center gap-3">
                        <div className="bg-emerald-500/20 p-2 md:p-3 rounded-xl border border-emerald-500/30">
                            <BarChart3 size={24} className="text-emerald-400"/>
                        </div>
                        <div>
                            <p className="text-xs text-emerald-400 font-bold uppercase tracking-widest">Phase 1 Funding</p>
                            <h3 className="font-black text-lg md:text-xl text-white leading-none">SEED ROUND</h3>
                        </div>
                    </div>
                </div>
                <div className="flex-1 w-full max-w-2xl flex items-center gap-4">
                    <div className="flex-1">
                        <div className="flex justify-between text-xs font-bold mb-1.5 px-1">
                            <span className="text-emerald-300">RM {companyFund.toLocaleString()}</span>
                            <span className="text-slate-500">Goal: RM {fundGoal.toLocaleString()}</span>
                        </div>
                        <div className="w-full bg-slate-800 h-3 md:h-4 rounded-full overflow-hidden border border-slate-700 shadow-inner relative">
                            {/* FIX: Ditukar dari bg-gradient-to-r kepada bg-linear-to-r */}
                            <div className="bg-linear-to-r from-emerald-600 via-emerald-400 to-emerald-500 h-full rounded-full transition-all duration-1000" style={{width: `${fundProgress}%`}}></div>
                        </div>
                    </div>
                    <button onClick={() => setShowDonate(true)} className="bg-emerald-500 hover:bg-emerald-400 text-white text-xs md:text-sm font-bold px-4 py-2 rounded-lg shadow-lg">Donate</button>
                    <div className="hidden lg:block">
                        <span className="bg-emerald-500 text-white font-black text-sm px-3 py-1 rounded-lg shadow-lg inline-block">{Math.floor(fundProgress)}%</span>
                    </div>
                </div>
            </div>
        </div>
        
        <div className={`px-4 md:px-6 py-3 md:py-4 flex justify-between items-center backdrop-blur-md ${isDark ? 'bg-slate-800/80' : 'bg-white/80'}`}>
            <div className="flex items-center gap-2 text-emerald-500 font-black text-xl md:text-2xl"><BookOpen size={24} className="md:w-7 md:h-7"/> EDUCYCLE</div>
            <div className="flex items-center gap-3 md:gap-5">
                <button onClick={handleOpenNews} className="md:hidden relative p-2.5 rounded-full hover:bg-black/5 transition-all">
                    <Bell size={22} className={isDark ? 'text-slate-300' : 'text-slate-600'} />
                    {unreadCount > 0 && <span className="absolute top-1 right-1 w-3 h-3 bg-red-500 border-2 border-white rounded-full animate-pulse"></span>}
                </button>
                <SettingsToggles language={language} setLanguage={setLanguage} isDark={isDark} setIsDark={setIsDark} />
                <div className="text-right hidden md:block">
                    <p className="text-xs opacity-60 font-bold uppercase">{t?.welcome || "Hi,"}</p>
                    <p className="font-bold text-base">{currentUser.name}</p>
                </div>
                <button onClick={handleLogout} className={`p-2.5 rounded-full transition-colors ${isDark ? 'bg-slate-700 hover:bg-red-900 text-slate-300' : 'bg-slate-100 hover:bg-red-50 text-slate-500 hover:text-red-500'}`}>
                    <LogOut size={20}/>
                </button>
            </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-6">
            {/* FIX: Ditukar min-h-[250px] md:min-h-[300px] kepada min-h-62.5 md:min-h-75 */}
            <div className="lg:col-span-2 bg-emerald-600 rounded-3xl p-6 md:p-8 text-white relative overflow-hidden shadow-lg flex flex-col justify-between min-h-62.5 md:min-h-75">
                <div className="relative z-10">
                    <div className="flex flex-col sm:flex-row sm:justify-between items-start gap-4">
                        <div>
                            <p className="text-emerald-200 text-xs md:text-sm font-bold uppercase tracking-widest mb-1 md:mb-2">{t?.calculator || "Eco-Impact"}</p>
                            <h2 className="text-5xl md:text-7xl font-black">{totalPoints} <span className="text-lg md:text-xl font-medium opacity-70">pts</span></h2>
                        </div>
                        <button onClick={() => setShowNewEntry(true)} className="bg-white text-emerald-800 px-5 py-3 md:px-6 md:py-3.5 rounded-xl font-bold text-sm md:text-base shadow-lg hover:bg-emerald-50 active:scale-95 transition-all flex items-center gap-2">
                            <Plus size={18}/> {t?.newEntry || "Recycle Now"}
                        </button>
                    </div>
                    <div className="grid grid-cols-3 gap-3 md:gap-4 mt-8">
                        <div className="bg-emerald-500/30 p-4 md:p-5 rounded-2xl backdrop-blur-sm border border-emerald-400/20">
                            <CloudRain className="mb-2 md:mb-3 opacity-80" size={24}/>
                            <p className="text-2xl md:text-3xl font-black">{(totalEarned * 0.12).toFixed(1)}</p>
                            <p className="text-xs md:text-sm opacity-90 leading-tight mt-1 font-medium">{t?.co2 || "CO2 Removed"}</p>
                        </div>
                        <div className="bg-emerald-500/30 p-4 md:p-5 rounded-2xl backdrop-blur-sm border border-emerald-400/20">
                            <Zap className="mb-2 md:mb-3 opacity-80" size={24}/>
                            <p className="text-2xl md:text-3xl font-black">{(totalEarned * 0.5).toFixed(0)}</p>
                            <p className="text-xs md:text-sm opacity-90 leading-tight mt-1 font-medium">{t?.energy || "Energy Saved"}</p>
                        </div>
                        <div className="bg-emerald-500/30 p-4 md:p-5 rounded-2xl backdrop-blur-sm border border-emerald-400/20">
                            <Fish className="mb-2 md:mb-3 opacity-80" size={24}/>
                            <p className="text-2xl md:text-3xl font-black">{Math.floor(totalEarned / 100)}</p>
                            <p className="text-xs md:text-sm opacity-90 leading-tight mt-1 font-medium">{t?.life || "Life Saved"}</p>
                        </div>
                    </div>
                </div>
                <Leaf className="absolute -bottom-10 -right-10 text-emerald-500 w-64 h-64 opacity-20 rotate-12 pointer-events-none"/>
            </div>
            
            {/* FIX: Ditukar min-h-[300px] kepada min-h-75 */}
            <div className={`rounded-3xl p-5 md:p-6 border shadow-sm flex flex-col min-h-75 ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
                <div className="flex justify-between items-center mb-5">
                    <h3 className="font-bold flex items-center gap-2 text-base md:text-lg"><Gift className="text-orange-500" size={20}/> {t?.rewards || "Rewards"}</h3>
                    <span className="text-sm font-bold opacity-60">{totalPoints} {t?.available || "pts"}</span>
                </div>
                <div className="flex-1 overflow-y-auto space-y-3 pr-2">
                    {REWARDS_DATA.map(r => (
                        <div key={r.id} onClick={() => triggerRedeem(r)} className={`flex items-center justify-between p-3 md:p-4 rounded-xl border transition-colors cursor-pointer group ${isDark ? 'bg-slate-700 border-slate-600 hover:border-emerald-500' : 'bg-slate-50 border-slate-100 hover:border-emerald-200 hover:bg-emerald-50'}`}>
                            <div className="flex items-center gap-3 md:gap-4">
                                <div className={`p-2.5 rounded-lg shadow-sm ${isDark ? 'bg-slate-800 text-slate-400' : 'bg-white text-slate-600'} group-hover:text-emerald-500`}><r.icon size={20}/></div>
                                <div><p className="font-bold text-sm md:text-base">{r.name}</p><p className="text-xs font-bold opacity-60 mt-0.5">{r.cost} pts</p></div>
                            </div>
                            <ChevronRight size={18} className="opacity-40 group-hover:text-emerald-500 group-hover:opacity-100"/>
                        </div>
                    ))}
                </div>
            </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div onClick={() => setShowEcoCube(true)} className={`p-4 md:p-6 rounded-2xl border flex flex-col md:flex-row items-center justify-center md:justify-start gap-3 md:gap-4 cursor-pointer transition-all hover:scale-95 ${isDark ? 'bg-slate-800 border-slate-700 hover:bg-slate-700' : 'bg-white border-slate-200 hover:bg-emerald-50 shadow-sm'}`}>
                <div className="bg-emerald-100 p-3 md:p-4 rounded-full"><Package size={24} className="text-emerald-600 md:w-7 md:h-7"/></div>
                <div className="text-center md:text-left"><span className="font-bold text-sm md:text-base block">Eco-Cube</span><span className="text-xs opacity-60">Toiletries Box</span></div>
            </div>
            <div onClick={() => setShowShop(true)} className={`p-4 md:p-6 rounded-2xl border flex flex-col md:flex-row items-center justify-center md:justify-start gap-3 md:gap-4 cursor-pointer transition-all hover:scale-95 ${isDark ? 'bg-slate-800 border-slate-700 hover:bg-slate-700' : 'bg-white border-slate-200 hover:bg-orange-50 shadow-sm'}`}>
                <div className="bg-orange-100 p-3 md:p-4 rounded-full"><ShoppingBag size={24} className="text-orange-600 md:w-7 md:h-7"/></div>
                <div className="text-center md:text-left"><span className="font-bold text-sm md:text-base block">Recycle Shop</span><span className="text-xs opacity-60">Merchandise</span></div>
            </div>
            <div onClick={() => currentUser.isMember ? navigate('/member-zone') : setShowMemberPay(true)} className={`col-span-2 p-4 md:p-6 rounded-2xl border flex flex-row items-center gap-4 cursor-pointer transition-all hover:scale-95 relative overflow-hidden group ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200 shadow-sm'}`}>
                <div className={`absolute right-0 top-0 bottom-0 w-2 md:w-3 ${currentUser.isMember ? 'bg-blue-500' : 'bg-yellow-400'}`}></div>
                <div className={`${currentUser.isMember ? 'bg-blue-100 text-blue-600' : 'bg-yellow-100 text-yellow-600'} p-3 md:p-4 rounded-full`}><Star size={24} className="md:w-7 md:h-7"/></div>
                <div>
                    {/* FIX: Ditukar 'block flex' kepada 'flex' sahaja */}
                    <span className="font-bold text-sm md:text-base flex items-center gap-2">Membership {currentUser.isMember && <span className="bg-blue-500 text-white text-[10px] md:text-xs px-2 py-0.5 rounded-full">ACTIVE</span>}</span>
                    <span className="text-xs opacity-60">{currentUser.isMember ? "Enter Member Zone" : "Upgrade for RM10"}</span>
                </div>
            </div>
        </div>

        <div className="mb-8">
            <h3 className="text-lg md:text-xl font-bold mb-4 flex items-center gap-2"><Calendar className="text-blue-500" size={20}/> {t?.events || "Events"}</h3>
            <div className="flex overflow-x-auto gap-4 md:gap-6 pb-6 snap-x">
                {dbEvents?.length === 0 ? <p className="text-sm opacity-50">{t?.noEvents || "No Events"}</p> : dbEvents?.map(ev => {
                    const isJoined = joinedEventIds && joinedEventIds.includes(ev.id);
                    return (
                    // FIX: Ditukar min-w-[300px] dan gengnya kepada spacing baku Tailwind v4
                    <div key={ev.id} className={`min-w-75 max-w-75 md:min-w-87.5 md:max-w-87.5 snap-start shrink-0 rounded-2xl border shadow-sm relative group hover:shadow-md transition-all ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100'}`}>
                        <div className={`h-40 md:h-48 overflow-hidden relative bg-slate-200 rounded-t-2xl ${ev.zoom_enabled ? 'cursor-zoom-in' : ''}`} onClick={() => handleImageClick(ev)}>
                            <img src={ev.img || "https://images.unsplash.com/photo-1595278069441-2cf29f8005a4?q=80&w=800&auto=format&fit=crop"} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={ev.title}/>
                            {ev.zoom_enabled && <div className="absolute top-3 right-3 bg-black/50 text-white p-1.5 rounded-lg"><Eye size={16}/></div>}
                        </div>
                        <div className="p-5">
                            <span className={`inline-block px-2 py-1 rounded text-xs font-bold uppercase mb-3 ${isDark ? 'bg-slate-700 text-slate-300' : 'bg-slate-100 text-slate-600'}`}>{ev.date}</span>
                            <h4 className="font-bold text-base md:text-lg mb-1 truncate">{ev.title}</h4>
                            <p className="text-xs md:text-sm opacity-60 flex items-center gap-1.5 mb-4"><MapPin size={14}/> {ev.loc}</p>
                            <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-500/10">
                                <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-500"><Users size={16}/> {ev.participants || 0} Joined</span>
                                <button onClick={() => !isJoined && handleJoinEvent(ev)} disabled={isJoined} className={`px-4 py-2 border rounded-xl text-xs md:text-sm font-bold transition-all ${isJoined ? 'bg-emerald-100 text-emerald-600 border-emerald-200 cursor-default shadow-inner' : isDark ? 'border-slate-600 hover:bg-emerald-600 hover:border-emerald-600 text-slate-300 hover:text-white' : 'border-slate-200 text-slate-600 hover:bg-emerald-50 hover:text-emerald-600 hover:border-emerald-200 bg-slate-50'}`}>
                                    {isJoined ? (t?.joined || 'Joined ✓') : (t?.join || 'Join')}
                                </button>
                            </div>
                        </div>
                    </div>
                )})}
            </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
                <h3 className="font-bold mb-4 flex items-center gap-2 text-lg md:text-xl"><History size={20} className="text-purple-500"/> {t?.logs || "History"}</h3>
                {/* FIX: Ditukar min-h-[300px] kepada min-h-75 */}
                <div className={`rounded-3xl p-4 md:p-6 border shadow-sm min-h-75 ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
                    {safeReqs.filter(r=>r.student === currentUser.name).length === 0 ? <p className="text-center opacity-50 py-20 text-sm">{t?.noLogs || "No History"}</p> : safeReqs.filter(r=>r.student === currentUser.name).map(req => (
                        <div key={req.id} className={`flex justify-between items-center py-4 border-b last:border-0 transition-colors px-2 rounded-xl ${isDark ? 'border-slate-700 hover:bg-slate-700' : 'border-slate-50 hover:bg-slate-50'}`}>
                            <div className="flex items-center gap-4">
                                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${req.status === 'Approved' ? 'bg-emerald-100 text-emerald-600' : req.status === 'Rejected' ? 'bg-red-100 text-red-500' : 'bg-orange-100 text-orange-500'}`}>
                                    {req.status === 'Approved' ? <CheckCircle size={20}/> : req.status === 'Rejected' ? <XCircle size={20}/> : <Loader2 size={20} className="animate-spin"/>}
                                </div>
                                <div>
                                    <p className="font-bold text-sm md:text-base flex items-center gap-2">{req.type} {req.method === 'Drop-off' && <span className="bg-purple-100 text-purple-600 text-[10px] px-1.5 py-0.5 rounded">SELF</span>}</p>
                                    <p className="text-xs opacity-60 font-medium mt-1">{req.date} • {req.weight} • {req.location}</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <span className="block font-black text-emerald-500 text-base md:text-lg">+{req.points} pts</span>
                                <span className={`text-[10px] md:text-xs uppercase font-bold px-2 py-0.5 rounded-full mt-1 inline-block ${req.status === 'Approved' ? 'bg-emerald-50 text-emerald-600' : req.status === 'Rejected' ? 'bg-red-50 text-red-500' : 'bg-orange-50 text-orange-500'}`}>{req.status}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            
            <div className="hidden md:block">
                <h3 className="font-bold mb-4 flex items-center gap-2 text-lg md:text-xl"><Megaphone size={20} className="text-red-500"/> {t?.updates || "News"}</h3>
                {/* FIX: Ditukar min-h-[300px] kepada min-h-75 */}
                <div className={`rounded-3xl p-6 border min-h-75 ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-blue-50 border-blue-100'}`}>
                    {dbNews?.map(n => (
                        <div key={n.id} className={`mb-5 pb-5 border-b last:border-0 ${isDark ? 'border-slate-700' : 'border-blue-100'}`}>
                            <span className="bg-blue-200 text-blue-800 text-xs font-bold px-2 py-1 rounded-md mb-2 inline-block">{n.date}</span>
                            <p className={`font-bold text-base mb-1.5 ${isDark ? 'text-blue-300' : 'text-blue-900'}`}>{n.title}</p>
                            <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-blue-700'}`}>{n.content}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
      </main>
      
      {showNewEntry && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in">
            <div className={`w-full max-w-lg md:max-w-xl rounded-3xl p-6 md:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto ${isDark ? 'bg-slate-800 text-white' : 'bg-white text-slate-900'}`}>
                <button onClick={() => setShowNewEntry(false)} className="absolute top-4 right-4 p-2 opacity-50 hover:opacity-100"><XCircle size={24}/></button>
                <div className="text-center mb-8">
                    <h2 className="text-2xl md:text-3xl font-black flex items-center justify-center gap-2"><Leaf className="text-emerald-500" size={28}/> {t?.newEntry || "Recycle Now"}</h2>
                </div>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-2 gap-4 mb-4">
                        <div onClick={() => setDeliveryMethod('Pickup')} className={`p-4 md:p-5 rounded-2xl border-2 cursor-pointer transition-all flex flex-col items-center justify-center gap-3 ${deliveryMethod === 'Pickup' ? 'border-emerald-500 bg-emerald-500/10' : isDark ? 'border-slate-600 hover:border-slate-500' : 'border-slate-200 hover:border-emerald-100'}`}>
                            <Truck size={28} className={deliveryMethod === 'Pickup' ? 'text-emerald-500' : 'opacity-50'}/>
                            <div className="text-center"><span className="block font-bold text-sm md:text-base">{t?.methodPickup || "Pickup"}</span><span className="text-xs text-red-400 font-bold">-20 pts</span></div>
                        </div>
                        <div onClick={() => setDeliveryMethod('Drop-off')} className={`p-4 md:p-5 rounded-2xl border-2 cursor-pointer transition-all flex flex-col items-center justify-center gap-3 ${deliveryMethod === 'Drop-off' ? 'border-emerald-500 bg-emerald-500/10' : isDark ? 'border-slate-600 hover:border-slate-500' : 'border-slate-200 hover:border-emerald-100'}`}>
                            <Package size={28} className={deliveryMethod === 'Drop-off' ? 'text-emerald-500' : 'opacity-50'}/>
                            <div className="text-center"><span className="block font-bold text-sm md:text-base">{t?.methodDropoff || "Drop-off"}</span><span className="text-xs text-emerald-500 font-bold">+50 pts</span></div>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3 md:gap-4">
                        {WASTE_OPTIONS.map((option) => { 
                            const isSelected = selectedTypes.includes(option.id); 
                            return (
                                <div key={option.id} onClick={() => toggleSelection(option.id)} className={`cursor-pointer rounded-2xl p-4 md:p-5 border-2 transition-all flex flex-col items-center justify-center gap-2 relative ${isSelected ? 'border-emerald-500 bg-emerald-500/10 ring-1 ring-emerald-500' : isDark ? 'border-slate-600 hover:border-slate-500' : 'border-slate-200 hover:border-emerald-200'}`}>
                                    <div className={`p-3 md:p-4 rounded-full ${option.color}`}><option.icon size={24} /></div>
                                    <div className="text-center"><span className={`block font-bold text-sm md:text-base ${isSelected ? 'text-emerald-500' : ''}`}>{option.id}</span><span className="text-xs font-bold opacity-60 uppercase tracking-wide">{option.rate} pts/kg</span></div>
                                    {isSelected && <div className="absolute top-3 right-3 text-emerald-500"><CheckCircle size={20} fill="currentColor" className={isDark ? 'text-slate-900' : 'text-white'}/></div>}
                                </div>
                            ); 
                        })}
                    </div>
                    <div className="space-y-5">
                        <div>
                            <label className="text-sm font-bold opacity-60 uppercase tracking-wider mb-2 block">Location</label>
                            <select name="location" className={`w-full border-2 rounded-xl p-4 font-bold text-base outline-none focus:border-emerald-500 ${isDark ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-200 text-slate-700'}`}>
                                <option>Hostel Block A</option><option>Hostel Block B</option><option>Main Library</option><option>Student Cafe</option><option>Faculty of Eng</option>
                            </select>
                        </div>
                        <div>
                            <label className="text-sm font-bold opacity-60 uppercase tracking-wider mb-2 block">Weight (KG)</label>
                            <input name="weight" type="number" step="0.1" placeholder="e.g. 2.5" required className={`w-full border-2 rounded-xl p-4 font-bold text-lg outline-none focus:border-emerald-500 ${isDark ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-200 text-slate-700'}`}/>
                        </div>
                    </div>
                    <button disabled={loading} className="w-full bg-emerald-600 text-white font-bold text-lg py-4 md:py-5 rounded-xl hover:bg-emerald-700 transition-colors shadow-lg active:scale-95 mt-4">
                        {loading ? "Calculating..." : "Submit Recycle Entry"}
                    </button>
                </form>
            </div>
        </div>
      )}
      {expandedImage && (<div className="fixed inset-0 z-60 bg-black/90 flex items-center justify-center p-4 animate-in fade-in" onClick={() => setExpandedImage(null)}><button className="absolute top-4 right-4 text-white p-2 bg-white/10 rounded-full hover:bg-white/20"><X size={24}/></button><img src={expandedImage} className="max-w-full max-h-[90vh] rounded-2xl shadow-2xl" onClick={e => e.stopPropagation()} alt="Zoomed"/></div>)}
    </div>
  );
}