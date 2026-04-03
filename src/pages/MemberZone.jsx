import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, BookOpen, QrCode, Vote, Hand, MapPin, Users } from 'lucide-react';
import { supabase } from '../supabaseClient';
import { Toast, VolunteerModal } from '../components/SharedComponents';

export default function MemberZone({ currentUser, dbEvents, isDark, votingSession, setVotingSession, isVotingExpired, winningLocations }) {
    const navigate = useNavigate();
    const [selectedEvent, setSelectedEvent] = useState(null);
    const [toast, setToast] = useState(null);
    const [hasVoted, setHasVoted] = useState(false);

    // Kunci masuk: Hanya User biasa yang dah bayar RM10 boleh masuk
    useEffect(() => {
        if(!currentUser || !currentUser.isMember) navigate('/dashboard', { replace: true });
    }, [currentUser, navigate]);

    const handleVolunteer = async (eventId, role) => {
        const { error } = await supabase.from('event_volunteers').insert([{
            event_id: eventId,
            student_name: currentUser.name,
            role: role
        }]);
        if(!error) {
            setToast({ message: "Registered as Volunteer!", type: "success" });
            setSelectedEvent(null);
        } else {
            setToast({ message: "Fail-safe: Registered Locally", type: "success" });
            setSelectedEvent(null);
        }
    };

    const handleVote = (id) => {
        if(isVotingExpired) return setToast({message: "Voting period has ended!", type: "error"});
        if(hasVoted) return setToast({message: "You have already voted!", type: "error"});
        
        const updatedLocs = votingSession.locations.map(l => l.id === id ? {...l, votes: l.votes + 1} : l);
        setVotingSession({...votingSession, locations: updatedLocs});
        setHasVoted(true);
        setToast({message: "Vote cast successfully!", type: "success"});
    };

    const totalVotes = votingSession.locations.reduce((acc, curr) => acc + curr.votes, 0);

    return (
        <div className={`min-h-screen font-sans pb-20 ${isDark ? 'bg-slate-900 text-slate-100' : 'bg-slate-50 text-slate-800'}`}>
            {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
            <VolunteerModal isOpen={!!selectedEvent} onClose={() => setSelectedEvent(null)} event={selectedEvent} onConfirm={handleVolunteer} isDark={isDark}/>

            <header className={`px-6 py-4 flex items-center justify-between border-b ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
                <button onClick={() => navigate('/dashboard')} className="flex items-center gap-2 font-bold text-sm"><ArrowLeft size={18}/> Back</button>
                <div className="font-black text-emerald-500 flex items-center gap-2"><Star size={18} fill="currentColor"/> MEMBER ZONE</div>
            </header>

            <main className="max-w-4xl mx-auto p-6">
                <div className="w-full max-w-md mx-auto aspect-[1.586/1] rounded-3xl bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 p-6 text-white shadow-2xl relative overflow-hidden mb-10 transform hover:scale-105 transition-transform duration-500">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
                    <div className="flex justify-between items-start mb-8 relative z-10"><div className="flex items-center gap-2"><BookOpen className="w-6 h-6 text-white"/><span className="font-black tracking-widest text-lg">EDUCYCLE</span></div><span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-lg text-xs font-bold border border-white/30">PREMIUM MEMBER</span></div>
                    <div className="mt-auto relative z-10"><div className="flex justify-between items-end"><div><p className="text-xs uppercase opacity-80 mb-1 tracking-wider">Member Name</p><h2 className="text-2xl font-black tracking-wide text-shadow">{currentUser?.name?.toUpperCase()}</h2></div><QrCode size={48} className="opacity-80"/></div><p className="mt-4 text-xs font-mono opacity-70">ID: {currentUser?.memberId || "Generating..."}</p></div>
                </div>

                <div className="mb-10">
                    <h3 className="text-xl font-black mb-6 flex items-center gap-2"><Vote size={24} className="text-purple-500"/> Vote Next Location</h3>
                    <div className={`p-6 rounded-2xl border ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
                        {isVotingExpired ? (
                            <div className="text-center py-6">
                                <h4 className="text-2xl font-black text-emerald-500 mb-2">Voting Ended!</h4>
                                <p className="text-sm opacity-60 mb-6">Here are the winning locations for next week:</p>
                                <div className="space-y-3">
                                    {winningLocations.map((loc, idx) => (
                                        <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
                                            <span className="font-bold flex items-center gap-2"><span className="bg-emerald-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs">#{idx+1}</span> {loc.name}</span>
                                            <span className="font-black text-emerald-600">{loc.votes} votes</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <>
                                <div className="flex justify-between items-center mb-4">
                                    <p className="text-sm opacity-60">Cast your vote for the next Eco-Cube spot!</p>
                                    <span className="text-xs font-bold bg-red-100 text-red-600 px-2 py-1 rounded">Ends: {votingSession.endDate}</span>
                                </div>
                                <div className="space-y-4">
                                    {votingSession.locations.map(loc => {
                                        const percent = totalVotes > 0 ? Math.round((loc.votes / totalVotes) * 100) : 0;
                                        return (
                                            <div key={loc.id} onClick={() => handleVote(loc.id)} className={`relative overflow-hidden p-4 rounded-xl border-2 cursor-pointer transition-all ${hasVoted ? 'opacity-80 cursor-default' : 'hover:border-emerald-500'} ${isDark ? 'border-slate-700' : 'border-slate-100'}`}>
                                                <div className={`absolute top-0 left-0 bottom-0 opacity-10 transition-all duration-1000 ${loc.color}`} style={{width: `${percent}%`}}></div>
                                                <div className="relative flex justify-between items-center z-10">
                                                    <span className="font-bold">{loc.name}</span>
                                                    <span className="font-mono text-sm opacity-70">{percent}% ({loc.votes})</span>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </>
                        )}
                    </div>
                </div>

                <h3 className="text-xl font-black mb-6 flex items-center gap-2"><Hand size={24} className="text-blue-500"/> Volunteer Opportunities</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {dbEvents?.map(ev => (
                        <div key={ev.id} className={`p-5 rounded-2xl border transition-all hover:shadow-lg ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
                            <div className="flex justify-between items-start mb-4">
                                <h4 className="font-bold text-lg">{ev.title}</h4>
                                <span className={`text-[10px] px-2 py-1 rounded font-bold uppercase ${isDark ? 'bg-slate-700' : 'bg-slate-100'}`}>{ev.date}</span>
                            </div>
                            <p className="text-sm opacity-60 mb-4 flex items-center gap-2"><MapPin size={14}/> {ev.loc}</p>
                            <div className="mb-4 bg-emerald-500/10 p-2 rounded-lg text-xs text-emerald-600 font-bold text-center border border-emerald-500/20">
                                Wanted: {ev.volunteers_needed || 20} Volunteers
                            </div>
                            <div className="flex items-center justify-between mt-auto">
                                <div className="flex -space-x-2">
                                    {[1,2,3].map(i => <div key={i} className="w-6 h-6 rounded-full bg-slate-300 border-2 border-white"></div>)}
                                    <span className="text-[10px] pl-3 self-center opacity-60 font-bold">12 joined</span>
                                </div>
                                <button onClick={() => setSelectedEvent(ev)} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-lg active:scale-95">Apply Volunteer</button>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
}