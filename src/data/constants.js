import { 
    Briefcase, Cpu, Truck, TrendingUp, School, GraduationCap, Building2, 
    Wrench, Camera, Mic, Megaphone, Coffee, FileText, Database, Smartphone, Smile, ShoppingBag, FlaskConical
} from 'lucide-react';

export const getLocalISOString = (daysOffset = 0) => {
    const d = new Date(); d.setDate(d.getDate() - daysOffset);
    return d.toISOString().split('T')[0];
};

export const TEAM_MEMBERS = [
  { role: "CEO", name: "ZAIM HAZIQ", title: "Chief Executive Officer", dept: "Top Management", icon: Briefcase, color: "bg-slate-500" },
  { role: "CTO", name: "NURFAIL IZANI", title: "Chief Technology Officer", dept: "Technology Dept", icon: Cpu, color: "bg-blue-500" },
  { role: "COO", name: "AHMAD IKMAL", title: "Chief Operating Officer", dept: "Operations & Logistics", icon: Truck, color: "bg-emerald-500" },
  { role: "CFO & CMO", name: "PHANG JUN LIANG", title: "Finance & Marketing", dept: "Financial Dept", icon: TrendingUp, color: "bg-purple-500" },
];

export const FUTURE_TARGETS = [
    { id: 1, name: "Kolej Matrikulasi Kedah", type: "Matriculation", year: "Q3 2026", icon: School, color: "text-blue-600 bg-blue-50 border-blue-200" },
    { id: 2, name: "Universiti Teknologi Malaysia", type: "Public University", year: "Q4 2026", icon: GraduationCap, color: "text-red-600 bg-red-50 border-red-200" },
    { id: 3, name: "Kolej Matrikulasi Perak", type: "Matriculation", year: "2027", icon: School, color: "text-blue-600 bg-blue-50 border-blue-200" },
    { id: 4, name: "Universiti Sains Malaysia", type: "APEX University", year: "2027", icon: FlaskConical, color: "text-purple-600 bg-purple-50 border-purple-200" },
    { id: 5, name: "Politeknik Sultan Abdul Halim", type: "Polytechnic", year: "2027", icon: Building2, color: "text-orange-600 bg-orange-50 border-orange-200" },
    { id: 6, name: "Universiti Malaya", type: "Public University", year: "Future", icon: GraduationCap, color: "text-emerald-600 bg-emerald-50 border-emerald-200" },
];

export const VOLUNTEER_ROLES = [
    { id: 'logistic', name: 'Logistics & Setup', icon: Wrench, color: 'bg-orange-500' },
    { id: 'multimedia', name: 'Multimedia & Photo', icon: Camera, color: 'bg-purple-500' },
    { id: 'protocol', name: 'Protocol & Emcee', icon: Mic, color: 'bg-blue-500' },
    { id: 'promo', name: 'Promotion & Socials', icon: Megaphone, color: 'bg-pink-500' }
];

export const INITIAL_LOCATIONS = [
    { id: 1, name: "Student Library (Foyer)", votes: 145, color: "bg-blue-500" },
    { id: 2, name: "Sports Complex", votes: 89, color: "bg-orange-500" },
    { id: 3, name: "Faculty of Engineering", votes: 210, color: "bg-emerald-500" }
];

export const REWARDS_DATA = [
  { id: 'r1', name: "Food Voucher RM5", cost: 500, icon: Coffee },
  { id: 'r2', name: "Food Voucher RM10", cost: 1000, icon: Coffee },
  { id: 'r3', name: "TnG Reload RM10", cost: 1200, icon: Smartphone },
  { id: 'r4', name: "EduCycle T-Shirt", cost: 2500, icon: Smile },
  { id: 'r5', name: "Vintage Canvas Tote", cost: 3000, icon: ShoppingBag },
];

export const STATIC_ANALYSIS_DATA = [
    { name: "Sarah Lee", points: 4500, weight: 120.5, count: 45 },
    { name: "Muhamad Amir", points: 3850, weight: 98.2, count: 32 },
    { name: "Priya K.", points: 3200, weight: 85.0, count: 28 },
    { name: "Chong Wei", points: 2900, weight: 76.5, count: 25 },
    { name: "Nurul Aini", points: 2100, weight: 55.4, count: 19 },
];

export const WASTE_OPTIONS = [
    { id: 'Plastic', icon: Coffee, color: 'text-blue-500 bg-blue-50', rate: 10 }, 
    { id: 'Paper', icon: FileText, color: 'text-yellow-600 bg-yellow-50', rate: 5 }, 
    { id: 'Tin', icon: Database, color: 'text-gray-600 bg-gray-50', rate: 15 }, 
    { id: 'E-Waste', icon: Smartphone, color: 'text-purple-600 bg-purple-50', rate: 50 }
];

export const LANG = {
  en: { access: "Login", welcome: "Hi,", dashboard: "Dashboard", calculator: "Eco-Impact", newEntry: "Recycle Now", co2: "CO2 Removed", energy: "Energy Saved", life: "Life Saved", rewards: "Rewards", available: "pts", events: "Events", join: "Join", joined: "Joined", logs: "History", updates: "News", noEvents: "No events.", noLogs: "No history.", admin: "Admin", pickup: "Requests", manageEvents: "Events", postUpdate: "Update", adminPanel: "Admin Panel", methodPickup: "Pickup", methodDropoff: "Drop-off", fee: "Fee", bonus: "Bonus", aboutTitle: "About Us", aboutDesc: "Connecting sustainability with education.", cat1: "Service", desc1: "Collection", cat2: "Shop", desc2: "Merchandise", cat3: "Community", desc3: "Events", cat4: "R&D", desc4: "Innovation" },
  ms: { access: "Log Masuk", welcome: "Hai,", dashboard: "Utama", calculator: "Impak", newEntry: "Kitar Semula", co2: "CO2 Disingkir", energy: "Tenaga Dijimat", life: "Nyawa Selamat", rewards: "Ganjaran", available: "mata", events: "Acara", join: "Sertai", joined: "Disertai", logs: "Sejarah", updates: "Berita", noEvents: "Tiada acara.", noLogs: "Tiada rekod.", admin: "Admin", pickup: "Kutipan", manageEvents: "Acara", postUpdate: "Berita", adminPanel: "Panel Admin", methodPickup: "Kutipan", methodDropoff: "Hantar", fee: "Caj", bonus: "Bonus", aboutTitle: "Tentang Kami", aboutDesc: "Menghubungkan kelestarian dengan pendidikan.", cat1: "Servis", desc1: "Kutipan", cat2: "Kedai", desc2: "Cenderamata", cat3: "Komuniti", desc3: "Program", cat4: "R&D", desc4: "Inovasi" }
};