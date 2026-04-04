import { Coffee, FileText, Database, Smartphone } from 'lucide-react';

export const getLocalISOString = (daysOffset = 0) => { 
  const d = new Date(); 
  d.setDate(d.getDate() - daysOffset); 
  return d.toISOString().split('T')[0]; 
};

export const WASTE_OPTIONS = [ 
  { id: 'Plastic', icon: Coffee, rate: 10 }, 
  { id: 'Paper', icon: FileText, rate: 5 }, 
  { id: 'Tin', icon: Database, rate: 15 }, 
  { id: 'E-Waste', icon: Smartphone, rate: 50 } 
];

export const INITIAL_LOCATIONS = [ 
  { id: 1, name: "Student Library (Foyer)", votes: 145 }, 
  { id: 2, name: "Sports Complex", votes: 89 }, 
  { id: 3, name: "Faculty of Engineering", votes: 210 } 
];

export const LEADERBOARD_DATA = [ 
  { rank: 1, name: "Faculty of Engineering", points: 24500 }, 
  { rank: 2, name: "Block A Hostel", points: 19800 }, 
  { rank: 3, name: "Science Faculty", points: 15430 }, 
  { rank: 4, name: "Business School", points: 12100 } 
];

export const WEEKLY_CHART = [
  { day: 'Mon', pickup: 30, dropoff: 50 }, { day: 'Tue', pickup: 45, dropoff: 60 }, 
  { day: 'Wed', pickup: 70, dropoff: 40 }, { day: 'Thu', pickup: 65, dropoff: 80 }, 
  { day: 'Fri', pickup: 90, dropoff: 75 }, { day: 'Sat', pickup: 40, dropoff: 30 }, 
  { day: 'Sun', pickup: 20, dropoff: 25 }
];

export const MONTHLY_CHART = [
  { month: 'Oct', users: 120 }, { month: 'Nov', users: 210 }, { month: 'Dec', users: 180 },
  { month: 'Jan', users: 350 }, { month: 'Feb', users: 480 }, { month: 'Mar', users: 650 }
];

export const LANG = { 
  en: { access: "Access Portal", welcome: "Welcome," }, 
  ms: { access: "Akses Portal", welcome: "Selamat Datang," } 
};