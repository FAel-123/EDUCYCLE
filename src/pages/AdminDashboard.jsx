import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, Users, ShieldCheck, Megaphone, LogOut, Shield, Search, 
  FileSearch, TrendingUp, Package, Leaf, BarChart2, Activity, Send, 
  Calendar, PlusCircle, ShoppingBag, CheckCircle, XCircle, History, X, 
  UploadCloud 
} from 'lucide-react';
import { getLocalISOString, WEEKLY_CHART, MONTHLY_CHART } from '../data/constants';
import { glassClass, inputClass, Toast, ThemeToggle } from '../components/SharedComponents';

const ADMIN_TRANSLATIONS = {
  en: {
    superAdmin: "SuperAdmin", core: "EduCycle Core", overview: "Overview", users: "Users", queue: "Queue", contentHub: "Content Hub", logout: "Sign out from Core", totalStudents: "Total Students", pendingPickups: "Pending Pickups", totalPts: "Total Green Pts", weeklyUsage: "Weekly Usage", pickupVsDropoff: "Pickup vs Drop-off", consistencyTrend: "Consistency Trend", activeUsers: "Active Users (6 Months)", searchPlaceholder: "Search by name or student email...", exportCSV: "Export CSV", userProfile: "User Profile", registered: "Registered", totalPoints: "Total Points", csAction: "CS Action", info: "Info", noUsers: "No users found.", student: "Student", payloadDetail: "Payload Detail", status: "Status", verification: "Verification", noRequests: "No requests found.", resolved: "Resolved", broadcastUpdates: "Broadcast Updates", postNews: "Post news to User Dashboard", announcementTitle: "Announcement Title", writeMessage: "Write your message here...", publishBroadcast: "Publish Broadcast", addEvent: "Add Event / Volunteer", setupInitiatives: "Setup new initiatives", eventName: "Event Name", location: "Location", uploadImage: "Upload Image", setupEvent: "Setup Event", ecoMarket: "Eco Market Listing", putItem: "Put item to sell", itemName: "Item Name", price: "Price", addListing: "Add Listing", custActivity: "Customer Activity Log", dateTime: "Date/Time", actionWaste: "Action/Waste", noLogs: "No recorded logs."
  },
  ms: {
    superAdmin: "Penyelia", core: "Teras EduCycle", overview: "Ringkasan", users: "Pengguna", queue: "Giliran", contentHub: "Kandungan", logout: "Log Keluar Sistem", totalStudents: "Jumlah Pelajar", pendingPickups: "Menunggu Kutipan", totalPts: "Jumlah Mata", weeklyUsage: "Penggunaan Mingguan", pickupVsDropoff: "Ambil vs Hantar", consistencyTrend: "Trend Pengguna", activeUsers: "Pengguna Aktif (6 Bulan)", searchPlaceholder: "Cari nama atau e-mel pelajar...", exportCSV: "Eksport Data", userProfile: "Profil", registered: "Mendaftar", totalPoints: "Jumlah Mata", csAction: "Tindakan", info: "Info", noUsers: "Tiada pengguna dijumpai.", student: "Pelajar", payloadDetail: "Butiran Muatan", status: "Status", verification: "Pengesahan", noRequests: "Tiada permintaan dijumpai.", resolved: "Selesai", broadcastUpdates: "Hebahan Terkini", postNews: "Siar berita ke Papan Pemuka", announcementTitle: "Tajuk Pengumuman", writeMessage: "Tulis mesej anda di sini...", publishBroadcast: "Siar Hebahan", addEvent: "Tambah Acara / Sukarelawan", setupInitiatives: "Bina inisiatif baharu", eventName: "Nama Acara", location: "Lokasi", uploadImage: "Muat Naik Gambar", setupEvent: "Cipta Acara", ecoMarket: "Pasaran Eko", putItem: "Letak barang untuk dijual", itemName: "Nama Barang", price: "Harga", addListing: "Tambah Senarai", custActivity: "Log Aktiviti Pelanggan", dateTime: "Tarikh/Masa", actionWaste: "Tindakan/Sisa", noLogs: "Tiada log direkodkan."
  }
};

export default function AdminDashboard(props) {
    const { 
        currentUser, setCurrentUser, dbRequests, setDbRequests, dbUsers, 
        dbNews, setDbNews, dbEvents, setDbEvents, dbProducts, setDbProducts, 
        isDark, setIsDark, language 
    } = props;
    
    const t = ADMIN_TRANSLATIONS[language] || ADMIN_TRANSLATIONS.en;
    const navigate = useNavigate();
    const [toast, setToast] = useState(null);
    const [activeTab, setActiveTab] = useState('overview'); 
    const [searchUser, setSearchUser] = useState('');
    const [selectedUserCS, setSelectedUserCS] = useState(null); 

    const [eventImgPreview, setEventImgPreview] = useState(null);
    const [productImgPreview, setProductImgPreview] = useState(null);

    useEffect(() => { if(!currentUser || currentUser.role !== 'admin') navigate('/login', { replace: true }); }, [currentUser, navigate]);
    if (!currentUser || currentUser.role !== 'admin') return null;

    const handleStatus = (id, status) => { 
        setDbRequests(dbRequests.map(r => r.id === id ? {...r, status} : r));
        setToast({message: `Request marked as ${status}`, type: "success"}); 
    };

    const handleImageUpload = (e, setPreview) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => setPreview(reader.result);
            reader.readAsDataURL(file);
        }
    };

    const handleAddNews = (e) => {
        e.preventDefault();
        setDbNews([{ id: Date.now(), title: e.target.title.value, content: e.target.content.value, date: getLocalISOString() }, ...(dbNews || [])]);
        setToast({message: "Broadcast Sent!", type: "success"});
        e.target.reset();
    };

    const handleAddEvent = (e) => {
        e.preventDefault();
        setDbEvents([{ id: Date.now(), title: e.target.title.value, loc: e.target.loc.value, date: e.target.date.value, img: eventImgPreview || "https://images.unsplash.com/photo-1618477461853-cf6ed80fabe5?q=80&w=800" }, ...(dbEvents || [])]);
        setToast({message: "Event Published!", type: "success"});
        e.target.reset();
        setEventImgPreview(null);
    };

    const handleAddProduct = (e) => {
        e.preventDefault();
        setDbProducts([{ id: Date.now(), name: e.target.name.value, price: e.target.price.value + " pts", sold: 0, img: productImgPreview || "https://images.unsplash.com/photo-1597348989645-46b190ce4918?q=80&w=800" }, ...(dbProducts || [])]);
        setToast({message: "Product Listed!", type: "success"});
        e.target.reset();
        setProductImgPreview(null);
    };

    const filteredUsers = dbUsers?.filter(u => u.name.toLowerCase().includes(searchUser.toLowerCase()) || u.email.toLowerCase().includes(searchUser.toLowerCase())) || [];
    const userSpecificLogs = selectedUserCS ? (dbRequests || []).filter(r => r.student === selectedUserCS.name) : [];

    const handleExportCSV = () => {
        const csvContent = "data:text/csv;charset=utf-8," + "Name,Email,Points,Joined Date,Status\n" + (dbUsers || []).map(e => `${e.name},${e.email},${e.points},${e.joined},${e.status}`).join("\n");
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "EduCycle_Users_Report.csv");
        document.body.appendChild(link); link.click(); document.body.removeChild(link);
    };

    return (
        <div className={`min-h-screen flex flex-col md:flex-row font-sans ${isDark ? 'bg-[#030712] text-slate-100' : 'bg-slate-50 text-slate-800'}`}>
            {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
            
            <aside className={`w-full md:w-72 border-b md:border-b-0 md:border-r flex flex-row md:flex-col z-40 order-last md:order-first sticky bottom-0 md:sticky md:top-0 h-16 md:h-screen ${glassClass(isDark)}`}>
                <div className="hidden md:flex h-24 items-center px-8 border-b border-inherit font-black text-xl tracking-tight gap-3">
                    <div className="bg-emerald-500 p-2.5 rounded-xl shadow-[0_0_15px_rgba(16,185,129,0.4)]"><Shield size={24} className="text-white"/></div> 
                    <div>{t.superAdmin}<span className="block text-[10px] font-bold opacity-50 uppercase tracking-widest text-emerald-500">{t.core}</span></div>
                </div>
                
                <nav className="flex-1 flex md:flex-col justify-around md:justify-start p-2 md:p-6 gap-2 overflow-x-auto">
                    <button onClick={() => setActiveTab('overview')} className={`w-full shrink-0 md:shrink flex md:flex-row flex-col items-center justify-center md:justify-start p-2 md:p-4 rounded-xl md:rounded-2xl font-bold text-[10px] md:text-sm transition-all gap-2 md:gap-4 ${activeTab === 'overview' ? (isDark ? 'bg-white/10 text-white' : 'bg-slate-900/5 text-slate-900') : 'opacity-60 hover:opacity-100'} cursor-pointer`}><LayoutDashboard size={18} /> <span className="hidden md:block">{t.overview}</span></button>
                    <button onClick={() => setActiveTab('users')} className={`w-full shrink-0 md:shrink flex md:flex-row flex-col items-center justify-center md:justify-start p-2 md:p-4 rounded-xl md:rounded-2xl font-bold text-[10px] md:text-sm transition-all gap-2 md:gap-4 ${activeTab === 'users' ? (isDark ? 'bg-white/10 text-white' : 'bg-slate-900/5 text-slate-900') : 'opacity-60 hover:opacity-100'} cursor-pointer`}><Users size={18} /> <span className="hidden md:block">{t.users}</span></button>
                    <button onClick={() => setActiveTab('requests')} className={`w-full shrink-0 md:shrink flex md:flex-row flex-col items-center justify-center md:justify-between p-2 md:p-4 rounded-xl md:rounded-2xl font-bold text-[10px] md:text-sm transition-all gap-2 md:gap-4 ${activeTab === 'requests' ? (isDark ? 'bg-white/10 text-white' : 'bg-slate-900/5 text-slate-900') : 'opacity-60 hover:opacity-100'} cursor-pointer`}>
                        <div className="flex items-center gap-2 md:gap-4"><ShieldCheck size={18} /> <span className="hidden md:block">{t.queue}</span></div>
                        <span className="bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 px-2 py-0.5 md:px-2.5 md:py-1 rounded-md text-[9px] md:text-[10px]">{dbRequests?.filter(r => r.status === 'Pending').length || 0}</span>
                    </button>
                    <button onClick={() => setActiveTab('content')} className={`w-full shrink-0 md:shrink flex md:flex-row flex-col items-center justify-center md:justify-start p-2 md:p-4 rounded-xl md:rounded-2xl font-bold text-[10px] md:text-sm transition-all gap-2 md:gap-4 ${activeTab === 'content' ? (isDark ? 'bg-white/10 text-white' : 'bg-slate-900/5 text-slate-900') : 'opacity-60 hover:opacity-100'} cursor-pointer`}><Megaphone size={18} /> <span className="hidden md:block">{t.contentHub}</span></button>
                    <button onClick={() => { setCurrentUser(null); navigate('/'); }} className="md:hidden shrink-0 flex flex-col items-center justify-center p-2 text-[10px] font-bold opacity-50 cursor-pointer"><LogOut size={18}/> Keluar</button>
                </nav>
                
                <div className="hidden md:block p-6 border-t border-inherit">
                    <button onClick={() => { setCurrentUser(null); navigate('/'); }} className="w-full flex items-center gap-3 p-4 text-xs font-bold uppercase tracking-widest opacity-50 hover:opacity-100 transition-opacity cursor-pointer"><LogOut size={16}/> {t.logout}</button>
                </div>
            </aside>
            
            <main className="flex-1 anim-fade-up overflow-x-hidden pb-16 md:pb-0">
                <header className={`h-16 md:h-24 px-4 md:px-10 flex justify-between items-center border-b ${isDark ? 'border-white/10' : 'border-black/5'} backdrop-blur-md sticky top-0 z-30`}>
                    <h2 className="text-lg md:text-2xl font-black tracking-tight capitalize">{t[activeTab] || activeTab.replace('-', ' ')}</h2>
                    <ThemeToggle isDark={isDark} setIsDark={setIsDark} />
                </header>
                
                <div className="p-4 md:p-10 max-w-6xl mx-auto">
                    {activeTab === 'overview' && (
                        <div className="space-y-6 md:space-y-8 animate-in fade-in">
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
                                <div className={`p-5 md:p-8 rounded-[1.5rem] md:rounded-[2rem] border ${glassClass(isDark)}`}><div className="flex items-center gap-3 mb-2 md:mb-4 opacity-70"><Users size={18}/><span className="text-[10px] md:text-xs font-bold uppercase tracking-widest">{t.totalStudents}</span></div><div className="text-3xl md:text-5xl font-black flex items-end gap-2">{dbUsers?.length || 0} <span className="text-[10px] md:text-sm font-bold text-emerald-500 mb-1 md:mb-2 flex items-center"><TrendingUp size={12}/> +12%</span></div></div>
                                <div className={`p-5 md:p-8 rounded-[1.5rem] md:rounded-[2rem] border ${glassClass(isDark)}`}><div className="flex items-center gap-3 mb-2 md:mb-4 opacity-70"><Package size={18}/><span className="text-[10px] md:text-xs font-bold uppercase tracking-widest">{t.pendingPickups}</span></div><div className="text-3xl md:text-5xl font-black text-orange-500">{dbRequests?.filter(r=>r.status === 'Pending' && r.method === 'Pickup').length || 0}</div></div>
                                <div className={`p-5 md:p-8 rounded-[1.5rem] md:rounded-[2rem] border ${isDark ? 'bg-emerald-900/20 border-emerald-500/30' : 'bg-emerald-50 border-emerald-200'}`}><div className="flex items-center gap-3 mb-2 md:mb-4 text-emerald-600 dark:text-emerald-400"><Leaf size={18}/><span className="text-[10px] md:text-xs font-bold uppercase tracking-widest">{t.totalPts}</span></div><div className="text-3xl md:text-5xl font-black text-emerald-600 dark:text-emerald-400">{dbRequests?.filter(r=>r.status==='Approved').reduce((acc,curr)=>acc+(curr.points || 0),0) || 0}</div></div>
                            </div>
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
                                <div className={`p-6 md:p-8 rounded-[1.5rem] md:rounded-[2.5rem] border ${glassClass(isDark)}`}>
                                    <div className="flex justify-between items-center mb-6"><div><h3 className="font-black text-base md:text-lg flex items-center gap-2"><BarChart2 size={18} className="text-blue-500"/> {t.weeklyUsage}</h3><p className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest opacity-50 mt-1">{t.pickupVsDropoff}</p></div></div>
                                    <div className="h-40 md:h-48 flex items-end gap-2 md:gap-4 mt-8 border-b border-black/10 dark:border-white/10 pb-2">{WEEKLY_CHART.map((data, idx) => (<div key={idx} className="flex-1 flex justify-center items-end gap-1 h-full group"><div className="w-full max-w-[12px] md:max-w-[20px] bg-blue-500 rounded-t-md transition-all duration-500 hover:opacity-80" style={{height: `${data.pickup}%`}}></div><div className="w-full max-w-[12px] md:max-w-[20px] bg-emerald-500 rounded-t-md transition-all duration-500 hover:opacity-80" style={{height: `${data.dropoff}%`}}></div></div>))}</div>
                                </div>
                                <div className={`p-6 md:p-8 rounded-[1.5rem] md:rounded-[2.5rem] border ${glassClass(isDark)}`}>
                                    <div className="flex justify-between items-center mb-6"><div><h3 className="font-black text-base md:text-lg flex items-center gap-2"><Activity size={18} className="text-orange-500"/> {t.consistencyTrend}</h3><p className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest opacity-50 mt-1">{t.activeUsers}</p></div></div>
                                    <div className="h-40 md:h-48 flex items-end gap-2 md:gap-4 mt-8 border-b border-black/10 dark:border-white/10 pb-2">{MONTHLY_CHART.map((data, idx) => (<div key={idx} className="flex-1 flex flex-col justify-end items-center h-full group relative"><div className="w-full max-w-[24px] md:max-w-[40px] bg-gradient-to-t from-orange-500/20 to-orange-500 rounded-t-lg transition-all duration-500" style={{height: `${(data.users / 700) * 100}%`}}></div></div>))}</div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'users' && (
                        <div className="animate-in fade-in">
                            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
                                <div className={`p-2 w-full sm:w-auto flex-1 rounded-2xl flex items-center border ${glassClass(isDark)}`}><div className="p-4 opacity-50"><Search size={20}/></div><input type="text" placeholder={t.searchPlaceholder} value={searchUser} onChange={(e) => setSearchUser(e.target.value)} className="w-full bg-transparent border-none outline-none font-bold text-sm text-inherit opacity-80" /></div>
                                <button onClick={handleExportCSV} className={`flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all hover:-translate-y-1 shadow-lg ${isDark ? 'bg-blue-600 text-white hover:bg-blue-500' : 'bg-blue-500 text-white hover:bg-blue-400'}`}><FileSearch size={16}/> {t.exportCSV}</button>
                            </div>
                            <div className={`rounded-2xl md:rounded-[2rem] border overflow-x-auto ${glassClass(isDark)}`}>
                                <table className="w-full text-left text-xs md:text-sm min-w-[600px] md:min-w-0">
                                    <thead className={`border-b ${isDark ? 'border-white/10' : 'border-black/5'} uppercase text-[9px] md:text-[10px] tracking-widest opacity-50`}><tr><th className="p-4 font-bold">{t.userProfile}</th><th className="p-4 font-bold">{t.registered}</th><th className="p-4 font-bold">{t.totalPoints}</th><th className="p-4 font-bold text-right">{t.csAction}</th></tr></thead>
                                    <tbody className={`divide-y ${isDark ? 'divide-white/5' : 'divide-black/5'}`}>
                                        {filteredUsers.length === 0 ? (<tr><td colSpan="4" className="p-8 text-center opacity-50 font-bold">{t.noUsers}</td></tr>) : filteredUsers.map(user => (
                                            <tr key={user.id} className="transition-colors hover:bg-black/5 dark:hover:bg-white/5"><td className="p-4"><span className="font-black block">{user.name}</span><span className="opacity-50 font-bold text-[10px]">{user.email}</span></td><td className="p-4 font-bold opacity-70">{user.joined}</td><td className="p-4 font-black text-emerald-500">{user.points} PTS</td><td className="p-4 text-right"><button onClick={() => setSelectedUserCS(user)} className="inline-flex items-center gap-2 bg-blue-500/10 text-blue-600 dark:text-blue-400 px-4 py-2 rounded-xl font-bold text-[10px] uppercase tracking-widest"><FileSearch size={14}/> {t.info}</button></td></tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {activeTab === 'requests' && (
                        <div className={`rounded-2xl md:rounded-[2rem] border overflow-x-auto animate-in fade-in ${glassClass(isDark)}`}>
                            <table className="w-full text-left text-xs md:text-sm min-w-[600px] md:min-w-0">
                                <thead className={`border-b ${isDark ? 'border-white/10' : 'border-black/5'} uppercase text-[9px] md:text-[10px] tracking-widest opacity-50`}><tr><th className="p-4 font-bold">{t.student}</th><th className="p-4 font-bold">{t.payloadDetail}</th><th className="p-4 font-bold">{t.status}</th><th className="p-4 font-bold text-right">{t.verification}</th></tr></thead>
                                <tbody className={`divide-y ${isDark ? 'divide-white/5' : 'divide-black/5'}`}>
                                    {(!dbRequests || dbRequests.length === 0) ? (<tr><td colSpan="4" className="p-8 text-center opacity-50 font-bold">{t.noRequests}</td></tr>) : dbRequests.map(req => (
                                        <tr key={req.id} className="transition-colors hover:bg-white/5"><td className="p-4 font-black">{req.student}</td><td className="p-4"><span className="font-bold">{req.type}</span><span className="opacity-50 font-bold ml-1">({req.weight}) - {req.method}</span></td><td className="p-4"><span className={`px-3 py-1.5 rounded-md text-[8px] font-bold uppercase tracking-widest ${req.status === 'Pending' ? 'bg-orange-500/20 text-orange-600' : req.status === 'Approved' ? 'bg-emerald-500/20 text-emerald-600' : 'bg-red-500/20 text-red-600'}`}>{req.status}</span></td><td className="p-4 text-right flex justify-end gap-2">{req.status === 'Pending' ? (<><button onClick={() => handleStatus(req.id, 'Approved')} className="text-emerald-600 bg-emerald-500/10 p-2 rounded-lg hover:scale-105"><CheckCircle size={18}/></button><button onClick={() => handleStatus(req.id, 'Rejected')} className="text-red-600 bg-red-500/10 p-2 rounded-lg hover:scale-105"><XCircle size={18}/></button></>) : (<span className="text-[8px] font-bold uppercase opacity-50 bg-black/5 px-2 py-1 rounded-md">{t.resolved}</span>)}</td></tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {activeTab === 'content' && (
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-in fade-in">
                            <div className={`p-6 rounded-[1.5rem] border ${glassClass(isDark)}`}>
                                <div className="mb-6 border-b border-black/10 dark:border-white/10 pb-4"><h3 className="font-black text-lg flex items-center gap-2 text-blue-500"><Megaphone size={20}/> {t.broadcastUpdates}</h3><p className="text-[10px] opacity-60 font-bold uppercase tracking-widest mt-1">{t.postNews}</p></div>
                                <form onSubmit={handleAddNews} className="space-y-4">
                                    <input name="title" placeholder={t.announcementTitle} required className={inputClass(isDark)} />
                                    <textarea name="content" placeholder={t.writeMessage} rows="3" required className={`${inputClass(isDark)} resize-none`} />
                                    <button type="submit" className="w-full flex justify-center items-center gap-2 bg-blue-500 text-white font-black text-xs uppercase tracking-widest py-4 rounded-xl shadow-lg hover:bg-blue-600"><Send size={16}/> {t.publishBroadcast}</button>
                                </form>
                            </div>

                            <div className="space-y-6">
                                <div className={`p-6 rounded-[1.5rem] border ${glassClass(isDark)}`}>
                                    <div className="mb-6 border-b border-black/10 dark:border-white/10 pb-4"><h3 className="font-black text-lg flex items-center gap-2 text-emerald-500"><Calendar size={20}/> {t.addEvent}</h3><p className="text-[10px] opacity-60 font-bold uppercase tracking-widest mt-1">{t.setupInitiatives}</p></div>
                                    <form onSubmit={handleAddEvent} className="space-y-4">
                                        <input name="title" placeholder={t.eventName} required className={inputClass(isDark)} />
                                        <div className="grid grid-cols-2 gap-4"><input name="date" type="date" required className={inputClass(isDark)} /><input name="loc" placeholder={t.location} required className={inputClass(isDark)} /></div>
                                        <div className={`relative w-full h-32 rounded-2xl border-2 border-dashed flex flex-col items-center justify-center overflow-hidden cursor-pointer ${isDark ? 'border-white/20 bg-black/20' : 'border-black/20 bg-black/5'}`}>
                                            <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, setEventImgPreview)} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" />
                                            {eventImgPreview ? (<img src={eventImgPreview} className="w-full h-full object-cover" alt="Preview" />) : (<div className="flex flex-col items-center opacity-50"><UploadCloud size={24} className="mb-2"/><span className="text-xs font-bold uppercase tracking-widest">{t.uploadImage}</span></div>)}
                                        </div>
                                        <button type="submit" className="w-full flex justify-center items-center gap-2 bg-emerald-500 text-white font-black text-xs uppercase tracking-widest py-4 rounded-xl shadow-lg hover:bg-emerald-600"><PlusCircle size={16}/> {t.setupEvent}</button>
                                    </form>
                                </div>

                                <div className={`p-6 rounded-[1.5rem] border ${glassClass(isDark)}`}>
                                    <div className="mb-6 border-b border-black/10 dark:border-white/10 pb-4"><h3 className="font-black text-lg flex items-center gap-2 text-orange-500"><ShoppingBag size={20}/> {t.ecoMarket}</h3><p className="text-[10px] opacity-60 font-bold uppercase tracking-widest mt-1">{t.putItem}</p></div>
                                    <form onSubmit={handleAddProduct} className="space-y-4">
                                        <input name="name" placeholder={t.itemName} required className={inputClass(isDark)} />
                                        <div className="flex gap-4 items-center"><input name="price" type="number" placeholder={t.price} required className={`w-full flex-1 bg-black/5 dark:bg-white/5 border rounded-2xl p-4 font-bold text-sm outline-none ${isDark ? 'border-white/10' : 'border-slate-200'}`} /><span className="font-black text-orange-500 pr-2">PTS</span></div>
                                        <div className={`relative w-full h-32 rounded-2xl border-2 border-dashed flex flex-col items-center justify-center overflow-hidden cursor-pointer ${isDark ? 'border-white/20 bg-black/20' : 'border-black/20 bg-black/5'}`}>
                                            <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, setProductImgPreview)} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" />
                                            {productImgPreview ? (<img src={productImgPreview} className="w-full h-full object-cover" alt="Preview" />) : (<div className="flex flex-col items-center opacity-50"><UploadCloud size={24} className="mb-2"/><span className="text-xs font-bold uppercase tracking-widest">{t.uploadImage}</span></div>)}
                                        </div>
                                        <button type="submit" className="w-full flex justify-center items-center gap-2 bg-orange-500 text-white font-black text-xs uppercase tracking-widest py-4 rounded-xl shadow-lg hover:bg-orange-600"><PlusCircle size={16}/> {t.addListing}</button>
                                    </form>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </main>

            {selectedUserCS && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 backdrop-blur-md animate-in fade-in py-10">
                    <div className={`w-full max-w-2xl rounded-[2.5rem] p-8 relative shadow-2xl border ${isDark ? 'bg-slate-900 border-white/10' : 'bg-white border-white/50'}`}>
                        <button onClick={() => setSelectedUserCS(null)} className="absolute top-6 right-6 opacity-50 hover:opacity-100 bg-black/10 rounded-full p-2"><X size={20}/></button>
                        <div className="flex items-center gap-5 mb-8 border-b pb-8 border-black/10 dark:border-white/10">
                            <div className="w-16 h-16 rounded-full bg-blue-500/20 text-blue-500 flex items-center justify-center text-2xl font-black">{selectedUserCS.name.charAt(0)}</div>
                            <div><h3 className="text-2xl font-black tracking-tight">{selectedUserCS.name}</h3><p className="text-sm opacity-60 font-bold">{selectedUserCS.email} • {selectedUserCS.phone}</p></div>
                        </div>
                        <div>
                            <h4 className="text-sm font-bold uppercase tracking-widest opacity-50 mb-4 flex items-center gap-2"><History size={16}/> {t.custActivity}</h4>
                            <div className={`rounded-2xl border overflow-y-auto max-h-[40vh] ${isDark ? 'border-white/10 bg-black/20' : 'border-black/10 bg-black/5'}`}>
                                <table className="w-full text-left text-sm"><thead className="border-b uppercase text-[9px] tracking-widest opacity-50 sticky top-0 bg-inherit"><tr><th className="p-3 font-bold">{t.dateTime}</th><th className="p-3 font-bold">{t.actionWaste}</th><th className="p-3 font-bold">{t.location}</th><th className="p-3 font-bold">{t.status}</th></tr></thead>
                                    <tbody className="divide-y divide-black/5 dark:divide-white/5">
                                        {userSpecificLogs.length === 0 ? (<tr><td colSpan="4" className="p-6 text-center opacity-50 font-bold">{t.noLogs}</td></tr>) : userSpecificLogs.map(log => (
                                            <tr key={log.id} className="hover:bg-black/5"><td className="p-3 font-bold opacity-70">{log.date}</td><td className="p-3 font-black">{log.type} ({log.weight})</td><td className="p-3 opacity-80">{log.location}</td><td className="p-3"><span className="px-2 py-1 rounded text-[8px] font-bold uppercase bg-black/10">{log.status}</span></td></tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}