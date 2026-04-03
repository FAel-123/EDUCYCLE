import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, BookOpen, ShieldCheck, Lock, Key, XCircle, Loader2 } from 'lucide-react';

export default function LoginPage({ currentUser, setCurrentUser, t, isDark }) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [adminPasscode, setAdminPasscode] = useState('');
  const [isShaking, setIsShaking] = useState(false);

  useEffect(() => { 
      if (currentUser) {
          if (currentUser.role === 'admin') navigate('/admin-dashboard', { replace: true });
          else navigate('/dashboard', { replace: true });
      }
  }, [currentUser, navigate]);

  const handleLogin = (e) => {
    e.preventDefault(); 
    setLoading(true);
    setTimeout(() => { 
        setLoading(false); 
        if (formData.email && formData.username) { 
            const membersDb = JSON.parse(localStorage.getItem('educycle_members_db') || '{}');
            const memberData = membersDb[formData.email];
            
            setCurrentUser({ 
                name: formData.username, 
                email: formData.email, 
                role: 'user', 
                isMember: !!memberData, 
                memberId: memberData?.memberId || null 
            }); 
            navigate('/dashboard', { replace: true });
        } 
    }, 800);
  };

  const handlePasscodeChange = (e) => {
      const val = e.target.value;
      setAdminPasscode(val);
      
      if (val.length === 4) {
          if (val === '1234') { 
              setCurrentUser({ name: 'Administrator', email: 'admin@educycle.com', role: 'admin' }); 
              setShowAdminModal(false);
              navigate('/admin-dashboard', { replace: true });
          } else { 
              setIsShaking(true);
              setTimeout(() => { setIsShaking(false); setAdminPasscode(''); }, 300);
          }
      }
  };

  return (
    <div className={`min-h-screen flex flex-col lg:flex-row ${isDark ? 'bg-slate-900 text-white' : 'bg-white text-slate-800'}`}>
       <div className="hidden lg:flex w-1/2 bg-slate-900 relative items-center justify-center overflow-hidden">
           <img src="https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?q=80&w=2670&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover opacity-40" alt="Login"/>
           <div className="relative z-10 text-white p-12">
               <h1 className="text-6xl font-black mb-6">Join the<br/>Cycle.</h1>
               <p className="text-xl text-slate-300">Staff & Students United for a Greener Future.</p>
           </div>
       </div>
       <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 md:px-24 py-12 relative h-screen">
          <button onClick={() => navigate('/')} className={`absolute top-8 left-8 flex items-center gap-2 font-bold text-sm ${isDark ? 'text-slate-400 hover:text-white' : 'text-slate-400 hover:text-slate-800'}`}>
              <ArrowLeft size={16}/> Back
          </button>
          <div className="mb-8">
              <div className="flex items-center gap-2 font-black text-2xl text-emerald-600 mb-2">
                  <BookOpen size={28}/> EDUCYCLE
              </div>
              <h2 className="text-3xl md:text-4xl font-black">{t?.access || "Login"}</h2>
              <p className="text-slate-500 mt-2 text-sm md:text-base">Enter your details to sync your contribution.</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
             <div>
                 <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Username</label>
                 <input type="text" required onChange={e => setFormData({...formData, username: e.target.value})} className={`w-full border rounded-xl p-3 md:p-4 font-bold outline-none focus:ring-2 focus:ring-emerald-500 ${isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'}`}/>
             </div>
             <div>
                 <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Email Address</label>
                 <input type="email" required onChange={e => setFormData({...formData, email: e.target.value})} className={`w-full border rounded-xl p-3 md:p-4 font-bold outline-none focus:ring-2 focus:ring-emerald-500 ${isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'}`}/>
             </div>
             <div>
                 <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Password</label>
                 <input type="password" required onChange={e => setFormData({...formData, password: e.target.value})} className={`w-full border rounded-xl p-3 md:p-4 font-bold outline-none focus:ring-2 focus:ring-emerald-500 ${isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'}`}/>
             </div>
             <button disabled={loading} className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-lg transition-transform active:scale-95 flex justify-center items-center gap-2">
                 {loading ? <Loader2 className="animate-spin"/> : "Secure Login"}
             </button>
          </form>
          <div className="mt-8 flex justify-center">
              <button type="button" onClick={() => setShowAdminModal(true)} className="text-[10px] text-slate-400 font-bold uppercase tracking-widest hover:text-emerald-500 transition-colors flex items-center gap-1">
                  <ShieldCheck size={12}/> {t?.admin || "Admin"}
              </button>
          </div>
       </div>
       
       {showAdminModal && (
           <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm animate-in fade-in px-4">
               <div className={`bg-slate-900 w-full max-w-sm p-8 rounded-3xl shadow-2xl border border-slate-700 relative ${isShaking ? 'animate-shake' : ''}`}>
                   <button onClick={() => setShowAdminModal(false)} className="absolute top-4 right-4 text-slate-500 hover:text-white"><XCircle/></button>
                   <div className="text-center mb-6">
                       <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-700"><Lock size={32} className="text-emerald-500"/></div>
                       <h3 className="text-xl font-bold text-white">Security Clearance</h3>
                       <p className="text-xs text-slate-400 mt-1">Authorized Personnel Only</p>
                   </div>
                   <div className="mb-6">
                       <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2 block text-center">Enter Passcode</label>
                       <div className="relative">
                           <Key className="absolute left-4 top-3.5 text-slate-500" size={18}/>
                           <input type="password" maxLength="4" autoFocus value={adminPasscode} onChange={handlePasscodeChange} placeholder="• • • •" className="w-full bg-slate-950 border border-slate-700 text-white text-center text-2xl tracking-[0.5em] rounded-xl p-3 font-bold outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all placeholder-slate-700"/>
                       </div>
                   </div>
               </div>
           </div>
       )}
    </div>
  );
}