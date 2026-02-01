
import React, { useState } from 'react';
import { Logo } from './Logo';
import { UserRole } from '../types';

interface NavbarProps {
  onNavigate: (view: 'home' | 'explore' | 'dashboard' | 'recruiter' | 'login' | 'signup') => void;
  currentView: string;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  userRole: UserRole | null;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  onNavigate, 
  currentView, 
  isDarkMode, 
  toggleDarkMode,
  userRole,
  onLogout
}) => {
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-6 py-4 transition-colors duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <button 
          className="cursor-pointer transition-transform hover:scale-105" 
          onClick={() => onNavigate('home')}
        >
          <Logo />
        </button>
        
        <div className="hidden md:flex items-center gap-8 text-slate-600 dark:text-slate-400 font-medium">
          <button 
            onClick={() => onNavigate('home')}
            className={`hover:text-emerald-600 dark:hover:text-sky-400 transition-colors ${currentView === 'home' ? 'text-emerald-600 dark:text-sky-400 font-bold' : ''}`}
          >
            Home
          </button>
          <button 
            onClick={() => onNavigate('explore')}
            className={`hover:text-emerald-600 dark:hover:text-sky-400 transition-colors ${currentView === 'explore' ? 'text-emerald-600 dark:text-sky-400 font-bold' : ''}`}
          >
            Explore
          </button>
          <button 
            onClick={() => onNavigate('dashboard')}
            className={`hover:text-emerald-600 dark:hover:text-sky-400 transition-colors ${currentView === 'dashboard' ? 'text-emerald-600 dark:text-sky-400 font-bold' : ''}`}
          >
            Dashboard
          </button>
          <button 
            onClick={() => onNavigate('recruiter')}
            className={`hover:text-emerald-600 dark:hover:text-sky-400 transition-colors ${currentView === 'recruiter' ? 'text-emerald-600 dark:text-sky-400 font-bold' : ''}`}
          >
            Recruiters
          </button>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={toggleDarkMode}
            className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all mr-2"
            aria-label="Toggle dark mode"
          >
            {isDarkMode ? '🌞' : '🌙'}
          </button>

          {!userRole ? (
            <>
              <button 
                onClick={() => onNavigate('login')}
                className="hidden sm:block px-5 py-2.5 text-slate-600 dark:text-slate-300 font-semibold hover:text-emerald-600 dark:hover:text-sky-400"
              >
                Login
              </button>
              <button 
                onClick={() => onNavigate('signup')}
                className="px-5 py-2.5 bg-[#00a859] dark:bg-sky-600 text-white rounded-lg font-semibold hover:bg-emerald-700 dark:hover:bg-sky-500 shadow-md shadow-emerald-100 dark:shadow-sky-950 transition-all"
              >
                Sign Up
              </button>
            </>
          ) : (
            <div className="relative">
              <button 
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-2 p-1.5 pr-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-emerald-500 transition-all group"
              >
                <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center text-white text-xl">👤</div>
                <div className="hidden sm:block text-left">
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Active {userRole}</div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">Alex J.</div>
                </div>
                <span className="text-slate-400 group-hover:text-emerald-500 ml-2">▾</span>
              </button>

              {showProfileMenu && (
                <div className="absolute right-0 mt-3 w-64 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl z-50 p-2 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="p-4 border-b border-slate-50 dark:border-slate-800 mb-2">
                    <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Account Details</p>
                    <p className="text-sm font-bold text-slate-900 dark:text-white mt-1">alex@certiyup.com</p>
                  </div>
                  <div className="p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-2xl transition-all cursor-default flex items-center gap-3">
                     <span className="text-xl">{userRole === 'student' ? '🎓' : '💼'}</span>
                     <div>
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Primary Role</p>
                       <p className="text-sm font-bold text-slate-900 dark:text-white capitalize">{userRole}</p>
                     </div>
                  </div>
                  <button 
                    onClick={() => { onLogout(); setShowProfileMenu(false); }}
                    className="w-full flex items-center gap-3 p-4 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-2xl text-left transition-all group text-red-500 mt-2"
                  >
                    <span className="text-xl group-hover:translate-x-1 transition-transform">🚪</span>
                    <span className="text-sm font-black uppercase tracking-widest">Logout Session</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};
