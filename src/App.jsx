import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import UserDashboard from './pages/UserDashboard';
import AdminDashboard from './pages/AdminDashboard';
import { getLocalISOString } from './data/constants';

export default function App() {
  const [currentUser, setCurrentUser] = useState(() => { 
      try { const saved = localStorage.getItem('educycle_user'); return saved ? JSON.parse(saved) : null; } 
      catch(e) { return null; } 
  });
  
  const [appLang, setAppLang] = useState(() => { 
      try { return localStorage.getItem('educycle_lang') || 'en'; } 
      catch(e) { return 'en'; } 
  }); 
  
  const [isDarkMode, setIsDarkMode] = useState(() => { 
      try { return localStorage.getItem('educycle_theme') === 'dark'; } 
      catch(e) { return true; } 
  });
  
  const [dbRequests, setDbRequests] = useState([]);
  const [dbEvents, setDbEvents] = useState([]);
  const [dbProducts, setDbProducts] = useState([]);
  const [dbUsers, setDbUsers] = useState([]); 
  const [dbNews, setDbNews] = useState([]); 
  
  const [companyFund, setCompanyFund] = useState(() => { 
      try { const saved = localStorage.getItem('educycle_fund'); return saved ? parseInt(saved) : 3250; } 
      catch(e) { return 3250; } 
  });
  
  const fundGoal = 10000;

  useEffect(() => { localStorage.setItem('educycle_fund', companyFund); }, [companyFund]);

  const fetchData = async () => {
    setDbRequests([
        { id: 101, student: "Sarah Lee", type: "Plastic", weight: "5.5kg", points: 55, status: "Approved", date: getLocalISOString(0), method: "Pickup", location: "Hostel Block A" },
        { id: 102, student: "Muhamad Amir", type: "Paper", weight: "12.0kg", points: 60, status: "Pending", date: getLocalISOString(0), method: "Drop-off", location: "Library" }
    ]);
    setDbUsers([
        { id: 1, name: "Sarah Lee", email: "sarah@campus.edu.my", points: 160, joined: "2026-01-15", status: "Active", phone: "012-3456789" },
        { id: 2, name: "Muhamad Amir", email: "amir@campus.edu.my", points: 60, joined: "2026-02-10", status: "Active", phone: "013-9876543" }
    ]);
    setDbNews([{ id: 1, title: "New Eco-Cube Deployed", content: "We added a smart bin at Engineering Faculty.", date: getLocalISOString(1) }]);
    setDbEvents([{ id: 1, title: "Beach Cleanup Vol. 2", date: getLocalISOString(5), loc: "Pantai Merdeka", img: "https://images.unsplash.com/photo-1618477461853-cf6ed80fabe5?q=80&w=800" }]);
    setDbProducts([{ id: 1, name: "Eco Canvas Tote", price: "2000 pts", sold: 45, img: "https://images.unsplash.com/photo-1597348989645-46b190ce4918?q=80&w=800" }]);
  };

  useEffect(() => { fetchData(); }, []);

  const handleSetUser = (user) => { 
      setCurrentUser(user); 
      if(user) localStorage.setItem('educycle_user', JSON.stringify(user)); 
      else localStorage.removeItem('educycle_user'); 
  };
  
  const toggleLang = () => { 
      const newL = appLang === 'en' ? 'ms' : 'en'; 
      setAppLang(newL); localStorage.setItem('educycle_lang', newL); 
  };
  
  const toggleTheme = () => { 
      const newT = !isDarkMode; 
      setIsDarkMode(newT); localStorage.setItem('educycle_theme', newT ? 'dark' : 'light'); 
  };

  // INI WAYAR KITA: Semua data & fungsi disalurkan kat sini
  const props = { 
      currentUser, setCurrentUser: handleSetUser, 
      dbRequests, setDbRequests, dbUsers, setDbUsers, 
      dbNews, setDbNews, dbEvents, setDbEvents, dbProducts, setDbProducts,
      companyFund, setCompanyFund, fundGoal, 
      language: appLang, setLanguage: toggleLang, 
      isDark: isDarkMode, setIsDark: toggleTheme
  };

  return (
    <Router>
      <style>{`
        ::-webkit-scrollbar { width: 4px; display: none; } 
        * { scrollbar-width: none; }
        .anim-fade-up { animation: fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards; opacity: 0; }
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
      
      <div className={`min-h-screen relative overflow-x-hidden transition-colors duration-700 font-sans ${isDarkMode ? 'bg-[#030712] text-slate-200' : 'bg-[#eef2f3] text-slate-800'}`}>
         <div className={`fixed top-[-10%] left-[-10%] w-[80vw] md:w-[50vw] h-[80vw] md:h-[50vw] rounded-full blur-[100px] md:blur-[150px] pointer-events-none z-0 transition-opacity duration-1000 ${isDarkMode ? 'bg-emerald-600/10' : 'bg-emerald-300/30'}`}></div>
         <div className={`fixed bottom-[-10%] right-[-10%] w-[80vw] md:w-[50vw] h-[80vw] md:h-[50vw] rounded-full blur-[100px] md:blur-[150px] pointer-events-none z-0 transition-opacity duration-1000 ${isDarkMode ? 'bg-teal-600/10' : 'bg-teal-300/30'}`}></div>
         
         <div className="relative z-10 w-full h-full">
            <Routes>
              {/* WAYAR DISAMBUNGKAN KE SEMUA PAGES MENGGUNAKAN {...props} */}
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