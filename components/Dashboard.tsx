
import React, { useState } from 'react';
import { Logo } from './Logo';
import { MOCK_INTERNSHIPS, MOCK_COURSES } from '../constants';
import { UserProfile, Application, Assignment, Internship, Course } from '../types';

interface DashboardProps {
  onLogout: () => void;
  onBackToHome: () => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  profile: UserProfile;
  apps: Application[];
  tasks: Assignment[];
  onApply: (internship: Internship) => void;
  onSubmitTask: (taskId: string) => void;
  onUpdateProfile: (profile: UserProfile) => void;
  onBuyTokens: (amount: number) => void;
  onBuyCourse: (course: Course) => void;
}

type DashboardTab = 'home' | 'applications' | 'view-resume' | 'edit-resume' | 'assignments' | 'settings' | 'referrals' | 'academy' | 'wallet';

export const StudentDashboard: React.FC<DashboardProps> = ({ 
  onLogout, onBackToHome, isDarkMode, toggleDarkMode, profile, apps, tasks, onApply, onSubmitTask, onUpdateProfile, onBuyTokens, onBuyCourse
}) => {
  const [activeTab, setActiveTab] = useState<DashboardTab>('home');
  const [showNotifications, setShowNotifications] = useState(false);
  const [selectedAppDetail, setSelectedAppDetail] = useState<Application | null>(null);
  const [submittingAssignment, setSubmittingAssignment] = useState<Assignment | null>(null);
  const [tokenPackModal, setTokenPackModal] = useState(false);

  const FEEDBACK_URL = "https://docs.google.com/forms/d/e/1FAIpQLSebzm4BnjfxQQyEl18Ry2pghoGmV0CcvY7bd5OLk3_FHgRGYQ/viewform?usp=sharing&ouid=111656557488244709132";

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'reviewed': return 'bg-sky-100 text-sky-600 dark:bg-sky-900/30 dark:text-sky-400';
      case 'interviewing': return 'bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400';
      case 'hired': return 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400';
      case 'submitted': return 'bg-emerald-50 text-emerald-500';
      default: return 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400';
    }
  };

  const renderHome = () => (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex flex-col md:flex-row gap-6 justify-between items-start md:items-center bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm">
        <div>
          <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter">Dashboard Home 👋</h2>
          <p className="text-slate-500 dark:text-slate-400 font-medium">Explore curated internships and track matches.</p>
        </div>
        <div className="flex items-center gap-6">
           <button onClick={() => setActiveTab('wallet')} className="flex items-center gap-3 bg-emerald-50 dark:bg-emerald-900/30 px-4 py-2 rounded-2xl border border-emerald-100 dark:border-emerald-800 group hover:bg-emerald-500 transition-all">
              <span className="text-xl">💎</span>
              <span className="text-sm font-black text-emerald-600 dark:text-emerald-400 group-hover:text-white">{profile.tokenBalance}</span>
           </button>
           <button onClick={() => setShowNotifications(!showNotifications)} className="w-14 h-14 bg-slate-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center text-2xl relative">
              🔔
              <span className="absolute top-3 right-3 w-3 h-3 bg-red-500 border-2 border-white dark:border-slate-900 rounded-full animate-pulse"></span>
            </button>
        </div>
      </header>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="bg-emerald-50 dark:bg-emerald-950/20 p-8 rounded-[2.5rem] border border-emerald-100 dark:border-emerald-900/50 flex flex-col justify-between gap-6">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-white dark:bg-slate-900 rounded-2xl flex items-center justify-center text-3xl shadow-sm">🎓</div>
            <div>
              <h4 className="text-xl font-black text-slate-900 dark:text-white tracking-tight">CertiAcademy</h4>
              <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Get courses, secure internships.</p>
            </div>
          </div>
          <button onClick={() => setActiveTab('academy')} className="w-full py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-emerald-700 hover:text-white transition-all">Browse Courses</button>
        </div>

        <div className="bg-amber-50 dark:bg-amber-950/20 p-8 rounded-[2.5rem] border border-amber-100 dark:border-amber-900/50 flex flex-col justify-between gap-6">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-white dark:bg-slate-900 rounded-2xl flex items-center justify-center text-3xl shadow-sm">🎁</div>
            <div>
              <h4 className="text-xl font-black text-slate-900 dark:text-white tracking-tight">Refer & Earn</h4>
              <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Get 50 tokens for every referral.</p>
            </div>
          </div>
          <button onClick={() => setActiveTab('referrals')} className="w-full py-4 bg-amber-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-amber-700 transition-all">Earn Tokens</button>
        </div>

        <div className="bg-sky-50 dark:bg-sky-950/20 p-8 rounded-[2.5rem] border border-sky-100 dark:border-sky-900/50 flex flex-col justify-between gap-6">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-white dark:bg-slate-900 rounded-2xl flex items-center justify-center text-3xl shadow-sm">📝</div>
            <div>
              <h4 className="text-xl font-black text-slate-900 dark:text-white tracking-tight">Feedback</h4>
              <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Help us improve the platform.</p>
            </div>
          </div>
          <a href={FEEDBACK_URL} target="_blank" rel="noopener noreferrer" className="w-full py-4 bg-sky-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-sky-700 transition-all text-center">Give Feedback</a>
        </div>
      </div>

      <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {MOCK_INTERNSHIPS.map(i => (
          <div key={i.id} className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 hover:border-[#00a859] hover:shadow-2xl transition-all group flex flex-col">
            <div className="flex justify-between mb-6">
              <div className="w-14 h-14 bg-slate-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center font-black text-2xl text-[#00a859]">{i.company[0]}</div>
              <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${i.verified ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-50 text-slate-400'}`}>
                {i.verified ? 'Verified' : 'Member'}
              </span>
            </div>
            <h4 className="text-xl font-black text-slate-900 dark:text-white mb-1">{i.title}</h4>
            <p className="text-sm font-bold text-slate-500 mb-6">{i.company}</p>
            <div className="flex items-center justify-between mt-auto pt-6 border-t border-slate-50 dark:border-slate-800">
               <span className="text-xs font-black text-slate-400">{i.stipend}</span>
               <button 
                onClick={() => onApply(i)}
                className="px-6 py-2.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-[#00a859] hover:text-white transition-all active:scale-95"
               >
                 {apps.some(a => a.internshipId === i.id) ? 'Applied ✓' : 'Apply Now'}
               </button>
            </div>
          </div>
        ))}
      </section>
    </div>
  );

  const renderAcademy = () => (
    <div className="space-y-10 animate-in fade-in duration-500">
      <header className="flex justify-between items-end mb-10">
        <div>
          <h2 className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter">CertiAcademy 🎓</h2>
          <p className="text-slate-500 dark:text-slate-400 font-medium">Premium courses with guaranteed internship path.</p>
        </div>
        <button onClick={() => setActiveTab('wallet')} className="px-6 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl flex items-center gap-3 hover:border-emerald-500 transition-all">
           <span className="text-xl">💎</span>
           <span className="font-black text-slate-900 dark:text-white">{profile.tokenBalance} Tokens</span>
        </button>
      </header>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {MOCK_COURSES.map(course => {
          const isOwned = profile.ownedCourses.includes(course.id);
          return (
            <div key={course.id} className="bg-white dark:bg-slate-900 rounded-[3rem] border border-slate-100 dark:border-slate-800 overflow-hidden group hover:shadow-2xl transition-all">
              <div className="h-48 relative overflow-hidden">
                <img src={course.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 dark:bg-slate-900/90 rounded-lg text-[10px] font-black uppercase tracking-widest">{course.provider}</div>
              </div>
              <div className="p-8">
                <h4 className="text-xl font-black text-slate-900 dark:text-white mb-2">{course.title}</h4>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 line-clamp-2">{course.description}</p>
                <div className="space-y-3 mb-8">
                  {course.perks.map(perk => (
                    <div key={perk} className="flex items-center gap-2 text-[10px] font-black uppercase text-emerald-600 dark:text-emerald-400">
                      <span>⚡</span> {perk}
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between pt-6 border-t border-slate-50 dark:border-slate-800">
                   <div className="flex items-center gap-2">
                     <span className="text-lg">💎</span>
                     <span className="text-xl font-black text-slate-900 dark:text-white">{course.priceInTokens}</span>
                   </div>
                   <button 
                    disabled={isOwned || profile.tokenBalance < course.priceInTokens}
                    onClick={() => onBuyCourse(course)}
                    className={`px-6 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${
                      isOwned 
                        ? "bg-slate-100 text-slate-400 cursor-default" 
                        : profile.tokenBalance >= course.priceInTokens 
                          ? "bg-emerald-500 text-white shadow-lg hover:bg-emerald-600"
                          : "bg-slate-200 text-slate-400 cursor-not-allowed"
                    }`}
                   >
                     {isOwned ? 'Enrolled ✓' : profile.tokenBalance >= course.priceInTokens ? 'Enroll with Tokens' : 'Not Enough Tokens'}
                   </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderWallet = () => (
    <div className="max-w-4xl mx-auto space-y-10 animate-in fade-in duration-500">
      <h2 className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter text-center mb-10">Token Wallet 💎</h2>
      
      <div className="bg-white dark:bg-slate-900 p-12 rounded-[3.5rem] border border-slate-100 dark:border-slate-800 shadow-xl text-center">
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Current Balance</p>
        <div className="text-6xl font-black text-slate-900 dark:text-white mb-8">{profile.tokenBalance} <span className="text-emerald-500">CertiTokens</span></div>
        <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto">
          <button onClick={() => setActiveTab('referrals')} className="py-4 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-emerald-500 hover:text-white transition-all">Refer to Earn</button>
          <button onClick={() => setTokenPackModal(true)} className="py-4 bg-[#00a859] text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-emerald-700 transition-all shadow-lg">Buy Tokens</button>
        </div>
      </div>

      <div className="space-y-6">
        <h3 className="text-xl font-black mb-6">Transaction History</h3>
        {[
          { type: 'Referral Bonus', amount: '+50', date: '2023-11-06', icon: '🎁' },
          { type: 'Sign up Bonus', amount: '+100', date: '2023-11-01', icon: '✨' },
        ].map((tx, idx) => (
          <div key={idx} className="bg-white dark:bg-slate-900 p-6 rounded-[2rem] border border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="w-12 h-12 bg-slate-50 dark:bg-slate-800 rounded-xl flex items-center justify-center text-xl">{tx.icon}</div>
              <div>
                <p className="font-black text-slate-900 dark:text-white text-sm">{tx.type}</p>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{tx.date}</p>
              </div>
            </div>
            <span className="text-lg font-black text-emerald-600">{tx.amount} 💎</span>
          </div>
        ))}
      </div>
    </div>
  );

  const renderReferrals = () => (
    <div className="space-y-10 animate-in fade-in duration-500">
      <h2 className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter">Referral Program</h2>
      
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-slate-900 p-10 rounded-[3rem] border border-slate-100 dark:border-slate-800 shadow-xl">
          <h3 className="text-xl font-black mb-6">Your Referral Link</h3>
          <div className="space-y-6">
            <div className="bg-slate-50 dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
               <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Unique Code</p>
               <div className="text-2xl font-black text-emerald-600 tracking-wider mb-6">{profile.referralStats?.code}</div>
               <button 
                onClick={() => {
                  navigator.clipboard.writeText(`https://certiyup.com/ref/${profile.referralStats?.code}`);
                  alert("Link copied!");
                }}
                className="w-full py-4 bg-[#00a859] text-white rounded-xl font-black text-xs uppercase tracking-widest hover:bg-emerald-700 transition-all shadow-lg"
               >
                 Copy Referral Link
               </button>
            </div>
            <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-2xl border border-emerald-100 dark:border-emerald-900">
              <p className="text-xs text-emerald-600 dark:text-emerald-400 font-black uppercase tracking-widest text-center">
                ✨ Reward: 50 CertiTokens / signup
              </p>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
              Share this link with your peers. Earning tokens has never been easier! Use them to unlock professional courses and guaranteed internships.
            </p>
          </div>
        </div>

        <div className="grid grid-rows-2 gap-8">
          <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-6">
             <div className="w-16 h-16 bg-sky-50 dark:bg-sky-950/30 text-sky-600 rounded-2xl flex items-center justify-center text-3xl">👥</div>
             <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Friends Joined</p>
                <p className="text-3xl font-black text-slate-900 dark:text-white">{profile.referralStats?.totalReferrals}</p>
             </div>
          </div>
          <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-6">
             <div className="w-16 h-16 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 rounded-2xl flex items-center justify-center text-3xl">🎉</div>
             <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Successful Hires</p>
                <p className="text-3xl font-black text-emerald-600">{profile.referralStats?.successfulHires}</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Added missing renderApplications function
  const renderApplications = () => (
    <div className="space-y-10 animate-in fade-in duration-500">
      <h2 className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter">My Applications 💼</h2>
      <div className="grid gap-6">
        {apps.length > 0 ? apps.map(app => (
          <div key={app.id} className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between group hover:border-emerald-500 transition-all gap-6">
            <div className="flex gap-6 items-center">
              <div className="w-16 h-16 bg-slate-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center font-black text-2xl text-emerald-600">{app.companyName[0]}</div>
              <div>
                <h4 className="text-xl font-black text-slate-900 dark:text-white">{app.internshipTitle}</h4>
                <p className="text-sm font-bold text-slate-500 mb-1">{app.companyName}</p>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Applied on {app.appliedDate}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest ${getStatusColor(app.status)}`}>
                {app.status}
              </span>
              <button 
                onClick={() => setSelectedAppDetail(app)}
                className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl text-slate-400 hover:text-emerald-600 transition-all"
              >
                👁️
              </button>
            </div>
          </div>
        )) : (
          <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-[3rem] border-2 border-dashed border-slate-200 dark:border-slate-800">
            <p className="text-slate-500 dark:text-slate-400 font-bold">No applications yet. Go explore!</p>
          </div>
        )}
      </div>
    </div>
  );

  // Added missing renderAssignments function
  const renderAssignments = () => (
    <div className="space-y-10 animate-in fade-in duration-500">
      <h2 className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter">Assignments 📝</h2>
      <div className="grid gap-6">
        {tasks.length > 0 ? tasks.map(task => (
          <div key={task.id} className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between group hover:border-amber-500 transition-all gap-6">
            <div className="flex gap-6 items-center">
              <div className="w-16 h-16 bg-slate-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center text-2xl">📋</div>
              <div>
                <h4 className="text-xl font-black text-slate-900 dark:text-white">{task.title}</h4>
                <p className="text-sm font-bold text-slate-500 mb-1">From: {task.senderName}</p>
                <p className="text-[10px] font-black text-red-400 uppercase tracking-widest">Due: {task.dueDate}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest ${getStatusColor(task.status)}`}>
                {task.status}
              </span>
              {task.status === 'pending' && (
                <button 
                  onClick={() => setSubmittingAssignment(task)}
                  className="px-6 py-3 bg-amber-500 text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-amber-600 transition-all"
                >
                  Submit
                </button>
              )}
            </div>
          </div>
        )) : (
          <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-[3rem] border-2 border-dashed border-slate-200 dark:border-slate-800">
            <p className="text-slate-500 dark:text-slate-400 font-bold">All caught up! No active assignments.</p>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950 transition-colors">
      {tokenPackModal && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-6 bg-slate-900/80 backdrop-blur-md">
           <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-[3rem] p-12 border border-slate-100 shadow-2xl relative">
              <button onClick={() => setTokenPackModal(false)} className="absolute top-8 right-8 text-2xl text-slate-400">✕</button>
              <h3 className="text-2xl font-black mb-8 text-center">Top up Tokens</h3>
              <div className="grid gap-4">
                {[
                  { tokens: 100, price: '$9.99', label: 'Starter' },
                  { tokens: 500, price: '$39.99', label: 'Pro' },
                  { tokens: 1000, price: '$69.99', label: 'Elite' },
                ].map(pack => (
                  <button 
                    key={pack.tokens}
                    onClick={() => { onBuyTokens(pack.tokens); setTokenPackModal(false); }}
                    className="p-6 bg-slate-50 dark:bg-slate-800 rounded-3xl border-2 border-transparent hover:border-emerald-500 transition-all flex items-center justify-between group"
                  >
                    <div className="text-left">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{pack.label} Pack</p>
                      <p className="text-2xl font-black text-slate-900 dark:text-white">{pack.tokens} 💎</p>
                    </div>
                    <div className="px-6 py-3 bg-white dark:bg-slate-900 rounded-xl font-black text-emerald-600 group-hover:bg-emerald-500 group-hover:text-white transition-all shadow-sm">{pack.price}</div>
                  </button>
                ))}
              </div>
           </div>
        </div>
      )}

      {selectedAppDetail && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-6 bg-slate-900/80 backdrop-blur-md">
           <div className="bg-white dark:bg-slate-900 w-full max-lg rounded-[3rem] p-12 border border-slate-100 shadow-2xl relative">
              <button onClick={() => setSelectedAppDetail(null)} className="absolute top-8 right-8 text-2xl text-slate-400">✕</button>
              <h3 className="text-3xl font-black mb-6">{selectedAppDetail.internshipTitle}</h3>
              <div className="space-y-6">
                <section>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Company</label>
                  <p className="font-bold text-slate-800 dark:text-slate-200">{selectedAppDetail.companyName}</p>
                </section>
                <section>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Current Status</label>
                  <span className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest ${getStatusColor(selectedAppDetail.status)}`}>
                    {selectedAppDetail.status}
                  </span>
                </section>
                <p className="text-sm font-medium text-slate-500">Your application is currently active. The recruitment team at {selectedAppDetail.companyName} will contact you if your profile meets their requirements.</p>
              </div>
              <button onClick={() => setSelectedAppDetail(null)} className="w-full mt-10 py-4 bg-slate-900 text-white rounded-2xl font-black uppercase text-xs">Close</button>
           </div>
        </div>
      )}

      {submittingAssignment && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-6 bg-slate-900/80 backdrop-blur-md">
           <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-[3rem] p-12 border border-slate-100 shadow-2xl">
              <h3 className="text-2xl font-black mb-8">Submit Assignment</h3>
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Submission Response</label>
                  <textarea rows={4} className="w-full p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none font-bold" placeholder="Paste your link or response..." />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <button onClick={() => setSubmittingAssignment(null)} className="py-4 bg-slate-50 text-slate-400 rounded-2xl font-black uppercase text-[10px]">Cancel</button>
                  <button onClick={() => { onSubmitTask(submittingAssignment.id); setSubmittingAssignment(null); }} className="py-4 bg-[#00a859] text-white rounded-2xl font-black uppercase text-[10px]">Confirm Submission</button>
                </div>
              </div>
           </div>
        </div>
      )}

      <aside className="w-24 md:w-72 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col py-8 px-4">
        <div className="mb-12 flex flex-col items-center cursor-pointer" onClick={onBackToHome}>
          <Logo className="md:flex hidden" />
          <div className="w-12 h-12 bg-[#00a859] rounded-2xl md:hidden flex items-center justify-center text-2xl shadow-lg text-white mb-2">🎓</div>
        </div>
        
        <nav className="flex-grow space-y-3">
          {[
            { id: 'home', label: 'Home Feed', icon: '🏠' },
            { id: 'academy', label: 'CertiAcademy', icon: '🎓' },
            { id: 'wallet', label: 'Token Wallet', icon: '💎' },
            { id: 'applications', label: 'Applications', icon: '💼' },
            { id: 'view-resume', label: 'My Resume', icon: '👤' },
            { id: 'assignments', label: 'Assignments', icon: '📝' },
            { id: 'referrals', label: 'Referrals', icon: '🎁' },
            { id: 'settings', label: 'Settings', icon: '⚙️' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as DashboardTab)}
              className={`w-full flex items-center justify-center md:justify-start gap-4 p-5 rounded-[1.8rem] font-black transition-all ${
                activeTab === tab.id 
                  ? "bg-[#00a859] text-white shadow-xl shadow-emerald-900/20 scale-[1.02]" 
                  : "text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800"
              }`}
            >
              <span className="text-2xl">{tab.icon}</span>
              <span className="hidden md:block text-[10px] uppercase tracking-widest">{tab.label}</span>
            </button>
          ))}
        </nav>

        <div className="mt-auto space-y-4 pt-10 border-t border-slate-50 dark:border-slate-800">
           <button onClick={onLogout} className="w-full p-5 rounded-2xl font-black text-slate-400 hover:text-red-600 flex items-center justify-center md:justify-start gap-4 group transition-colors">
              <span className="text-2xl group-hover:rotate-12 transition-transform">🚪</span>
              <span className="hidden md:block text-[10px] uppercase tracking-widest">Logout</span>
           </button>
        </div>
      </aside>

      <main className="flex-grow overflow-y-auto p-8 md:p-16">
        <div className="max-w-6xl mx-auto">
          {activeTab === 'home' && renderHome()}
          {activeTab === 'academy' && renderAcademy()}
          {activeTab === 'wallet' && renderWallet()}
          {activeTab === 'applications' && renderApplications()}
          {activeTab === 'assignments' && renderAssignments()}
          {activeTab === 'referrals' && renderReferrals()}
          {activeTab === 'view-resume' && (
             <div className="animate-in fade-in duration-500">
               <h2 className="text-4xl font-black mb-10 tracking-tighter">Professional Resume</h2>
               <div className="bg-white dark:bg-slate-900 p-12 rounded-[3.5rem] border border-slate-100 dark:border-slate-800 shadow-xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full -mr-32 -mt-32"></div>
                  
                  <div className="flex flex-col md:flex-row items-center gap-8 mb-12 relative z-10">
                     <div className="w-32 h-32 bg-emerald-500 rounded-[2.5rem] flex items-center justify-center text-5xl text-white shadow-2xl">👤</div>
                     <div className="text-center md:text-left">
                       <h3 className="text-3xl font-black text-slate-900 dark:text-white">{profile.firstName} {profile.lastNameInitial}</h3>
                       <p className="text-emerald-600 font-bold uppercase tracking-widest text-xs">{profile.education.institution}</p>
                       <div className="mt-4 flex flex-wrap justify-center md:justify-start gap-2">
                          {profile.skills.map(s => <span key={s} className="px-3 py-1 bg-slate-50 dark:bg-slate-800 rounded-lg text-[10px] font-black uppercase text-slate-400">{s}</span>)}
                       </div>
                     </div>
                  </div>

                  {/* Referral Stats in Profile */}
                  <div className="grid grid-cols-3 gap-4 mb-12 p-6 bg-slate-50 dark:bg-slate-800/50 rounded-3xl border border-slate-100 dark:border-slate-800 relative z-10">
                     <div className="text-center">
                        <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Trust Score</p>
                        <p className="text-xl font-black text-[#00a859]">{profile.rating} ⭐</p>
                     </div>
                     <div className="text-center border-x border-slate-200 dark:border-slate-700">
                        <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Tokens</p>
                        <p className="text-xl font-black text-slate-900 dark:text-white">{profile.tokenBalance} 💎</p>
                     </div>
                     <div className="text-center">
                        <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Courses</p>
                        <p className="text-xl font-black text-sky-500">{profile.ownedCourses.length}</p>
                     </div>
                  </div>

                  <div className="prose dark:prose-invert max-w-none relative z-10">
                    <h4 className="text-xs font-black uppercase text-slate-400 tracking-widest mb-4">Bio</h4>
                    <p className="text-lg font-medium leading-relaxed italic text-slate-700 dark:text-slate-300">"{profile.bio}"</p>
                  </div>
               </div>
             </div>
          )}
          {activeTab === 'edit-resume' && (
            <div className="max-w-4xl mx-auto bg-white dark:bg-slate-900 p-12 rounded-[3.5rem] border border-slate-100 dark:border-slate-800 shadow-xl">
               <h3 className="text-3xl font-black mb-10 text-slate-900 dark:text-white">Profile Customization</h3>
               <div className="space-y-8">
                  <div className="grid md:grid-cols-2 gap-8">
                     <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">First Name</label>
                        <input className="w-full p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none font-bold" defaultValue={profile.firstName} />
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">University</label>
                        <input className="w-full p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none font-bold" defaultValue={profile.education.institution} />
                     </div>
                  </div>
                  <div className="space-y-2">
                     <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Professional Statement</label>
                     <textarea rows={4} className="w-full p-6 rounded-[2rem] bg-slate-50 dark:bg-slate-800 border-none font-bold" defaultValue={profile.bio} />
                  </div>
                  <button onClick={() => onUpdateProfile(profile)} className="w-full py-5 bg-[#00a859] text-white rounded-2xl font-black uppercase shadow-xl transition-all">Save Profile Changes</button>
               </div>
            </div>
          )}
          {activeTab === 'settings' && (
            <div className="max-w-4xl mx-auto bg-white dark:bg-slate-900 p-12 rounded-[3.5rem] border border-slate-100 dark:border-slate-800 shadow-xl">
               <h3 className="text-3xl font-black mb-8 text-slate-900 dark:text-white">System Settings</h3>
               <button onClick={toggleDarkMode} className="w-full flex items-center justify-between p-8 bg-slate-50 dark:bg-slate-800 rounded-[2rem] hover:bg-slate-100 dark:hover:bg-slate-700 transition-all">
                  <div className="text-left">
                    <p className="font-black text-slate-900 dark:text-white text-lg">Visual Preference</p>
                    <p className="text-sm text-slate-400 font-medium">Toggle between Light and Dark interface themes.</p>
                  </div>
                  <span className="text-5xl">{isDarkMode ? '🌞' : '🌙'}</span>
               </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};
