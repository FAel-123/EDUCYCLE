import React, { useState, useEffect } from 'react';
import { User, Eye, EyeOff, Loader2, ArrowLeft } from 'lucide-react';

export default function LoginPage({ currentUser, setCurrentUser }) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);

  // Semakan keselamatan awal
  useEffect(() => { 
      if (currentUser) {
          window.location.hash = currentUser.role === 'admin' ? '/admin-dashboard' : '/dashboard';
      }
  }, [currentUser]);

  // FUNGSI PAKSA LOGIN (STUDENT)
  const handleLogin = (e) => {
    e.preventDefault(); 
    setLoading(true);
    setTimeout(() => { 
        setLoading(false); 
        const isAdmin = formData.username.toLowerCase() === 'admin';
        const userObj = isAdmin 
            ? { name: 'System Admin', email: 'admin@educycle.com', role: 'admin' }
            : { name: formData.username, email: `${formData.username}@campus.edu.my`, role: 'user' };
        
        setCurrentUser(userObj);
        
        // CARA NUKLEAR: Paksa browser tukar link terus!
        window.location.hash = isAdmin ? '/admin-dashboard' : '/dashboard';
    }, 500);
  };

  // FUNGSI PAKSA PINTASAN ADMIN
  const handleAdminShortcut = () => {
      setCurrentUser({ name: 'System Admin', email: 'admin@educycle.com', role: 'admin' });
      window.location.hash = '/admin-dashboard';
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-6 relative overflow-hidden font-sans">
       <div className="absolute inset-0 z-0">
           <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2000&auto=format&fit=crop" className="w-full h-full object-cover" alt="Hills"/>
           <div className="absolute inset-0 bg-black/20"></div>
       </div>
       
       <a href="#/" className="absolute z-10 top-6 left-6 sm:top-8 sm:left-8 flex items-center gap-2 text-xs sm:text-sm font-bold text-white hover:text-emerald-300 transition-colors uppercase tracking-widest drop-shadow-md">
           <ArrowLeft size={16}/> Back
       </a>
       
       <div className="w-full max-w-md p-6 sm:p-8 md:p-10 relative z-10 bg-white/10 backdrop-blur-xl border border-white/30 rounded-[2rem] sm:rounded-[2.5rem] shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] text-white anim-fade-up">
          <div className="mb-6 sm:mb-8 text-left mt-4 sm:mt-0">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-2 drop-shadow-sm">Login</h2>
              <p className="text-xs sm:text-sm font-medium opacity-90 drop-shadow-sm">Welcome back please login to your account</p>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-4 sm:space-y-5">
             <div className="relative">
                 <div className="absolute inset-y-0 right-5 flex items-center pointer-events-none opacity-60">
                     <User size={16} className="sm:w-5 sm:h-5"/>
                 </div>
                 <input type="text" placeholder="User Name" required onChange={e => setFormData({...formData, username: e.target.value})} className="w-full bg-transparent border border-white/40 rounded-full px-5 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm font-medium outline-none transition-all focus:border-white focus:bg-white/10 text-white placeholder-white/60"/>
             </div>
             
             <div className="relative">
                 <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-5 flex items-center opacity-60 hover:opacity-100 transition-opacity">
                     {showPassword ? <Eye size={16} className="sm:w-5 sm:h-5"/> : <EyeOff size={16} className="sm:w-5 sm:h-5"/>}
                 </button>
                 <input type={showPassword ? "text" : "password"} placeholder="Password" required onChange={e => setFormData({...formData, password: e.target.value})} className="w-full bg-transparent border border-white/40 rounded-full px-5 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm font-medium outline-none transition-all focus:border-white focus:bg-white/10 text-white placeholder-white/60"/>
             </div>
             
             <button disabled={loading} className="w-full py-3 sm:py-4 mt-2 sm:mt-4 rounded-full font-bold text-sm sm:text-base transition-all hover:scale-[1.02] active:scale-95 bg-gradient-to-r from-[#9dc63e] to-[#299555] text-white shadow-[0_8px_20px_rgba(41,149,85,0.4)] flex justify-center items-center gap-2">
                 {loading ? <Loader2 className="animate-spin" size={18}/> : "Login"}
             </button>
          </form>
          
          <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 text-center border-t border-white/10">
              <p className="text-[10px] sm:text-xs opacity-90 font-medium">
                  System Administrator? 
                  <span onClick={handleAdminShortcut} className="font-bold text-emerald-400 hover:underline cursor-pointer ml-1">
                      Admin Console
                  </span>
              </p>
          </div>
       </div>
    </div>
  );
}