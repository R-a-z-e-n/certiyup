
import React, { useState } from 'react';
import { Logo } from './Logo';
import { UserRole } from '../types';

interface OnboardingProps {
  onComplete: (role: UserRole) => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const handleContinue = () => {
    if (selectedRole) {
      setShowConfirmModal(true);
    }
  };

  const handleFinalConfirm = () => {
    if (selectedRole) {
      onComplete(selectedRole);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center p-6 transition-colors duration-300">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12 animate-in fade-in slide-in-from-top-4 duration-700">
          <Logo size="lg" className="justify-center mb-8" />
          <h2 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">Choose Your Role</h2>
          <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg">Select how you want to use the Certiyup platform.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-150">
          {/* Intern / Student Role */}
          <button
            onClick={() => setSelectedRole('student')}
            className={`group relative p-10 rounded-[3rem] border-4 transition-all duration-500 text-left overflow-hidden ${
              selectedRole === 'student'
                ? 'bg-white dark:bg-slate-900 border-[#00a859] shadow-2xl shadow-emerald-900/10'
                : 'bg-white/50 dark:bg-slate-900/50 border-transparent hover:bg-white dark:hover:bg-slate-900 border-slate-100 dark:border-slate-800'
            }`}
          >
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-4xl mb-6 transition-transform duration-500 group-hover:scale-110 ${
              selectedRole === 'student' ? 'bg-[#00a859] text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'
            }`}>
              🎓
            </div>
            <h3 className={`text-2xl font-black mb-3 ${selectedRole === 'student' ? 'text-slate-900 dark:text-white' : 'text-slate-500'}`}>
              I'm an Intern
            </h3>
            <p className="text-slate-400 dark:text-slate-500 font-medium leading-relaxed">
              Find verified opportunities, build your professional portfolio, and kickstart your career.
            </p>
            {selectedRole === 'student' && (
              <div className="absolute top-6 right-6 w-8 h-8 bg-[#00a859] rounded-full flex items-center justify-center text-white text-sm">
                ✓
              </div>
            )}
          </button>

          {/* Recruiter Role */}
          <button
            onClick={() => setSelectedRole('recruiter')}
            className={`group relative p-10 rounded-[3rem] border-4 transition-all duration-500 text-left overflow-hidden ${
              selectedRole === 'recruiter'
                ? 'bg-white dark:bg-slate-900 border-[#00a859] shadow-2xl shadow-emerald-900/10'
                : 'bg-white/50 dark:bg-slate-900/50 border-transparent hover:bg-white dark:hover:bg-slate-900 border-slate-100 dark:border-slate-800'
            }`}
          >
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-4xl mb-6 transition-transform duration-500 group-hover:scale-110 ${
              selectedRole === 'recruiter' ? 'bg-[#00a859] text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'
            }`}>
              💼
            </div>
            <h3 className={`text-2xl font-black mb-3 ${selectedRole === 'recruiter' ? 'text-slate-900 dark:text-white' : 'text-slate-500'}`}>
              I'm a Recruiter
            </h3>
            <p className="text-slate-400 dark:text-slate-500 font-medium leading-relaxed">
              Hire top talent, post verified listings, and manage your internship pipeline efficiently.
            </p>
            {selectedRole === 'recruiter' && (
              <div className="absolute top-6 right-6 w-8 h-8 bg-[#00a859] rounded-full flex items-center justify-center text-white text-sm">
                ✓
              </div>
            )}
          </button>
        </div>

        <div className="text-center animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
          <button
            onClick={handleContinue}
            disabled={!selectedRole}
            className="px-12 py-5 bg-[#00a859] text-white rounded-2xl font-black text-xl hover:bg-emerald-700 transition-all shadow-2xl shadow-emerald-900/20 disabled:opacity-30 disabled:cursor-not-allowed active:scale-95 transform hover:-translate-y-1"
          >
            Continue as {selectedRole === 'student' ? 'Intern' : selectedRole === 'recruiter' ? 'Recruiter' : 'Selected Role'}
          </button>
        </div>
      </div>

      {/* Confirmation Popup Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-[3rem] border border-slate-200 dark:border-slate-800 shadow-2xl p-10 text-center scale-up-center">
            <div className="w-20 h-20 bg-emerald-50 dark:bg-emerald-950/30 text-[#00a859] rounded-3xl flex items-center justify-center text-4xl mx-auto mb-8">
              ❓
            </div>
            <h3 className="text-3xl font-black text-slate-900 dark:text-white mb-4">Confirm Selection</h3>
            <p className="text-slate-500 dark:text-slate-400 mb-10 text-lg leading-relaxed">
              Are you sure you want to proceed as a <span className="text-[#00a859] font-black">{selectedRole === 'student' ? 'Intern' : 'Recruiter'}</span>? Your role is <span className="underline decoration-red-500 font-black">unchangeable</span> after this selection.
            </p>
            <div className="grid gap-4">
              <button
                onClick={handleFinalConfirm}
                className="w-full py-5 bg-[#00a859] text-white rounded-2xl font-black text-xl hover:bg-emerald-700 shadow-xl shadow-emerald-900/20 transition-all active:scale-95"
              >
                Yes, I'm sure
              </button>
              <button
                onClick={() => setShowConfirmModal(false)}
                className="w-full py-5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-2xl font-black text-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
              >
                Go back
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .scale-up-center {
          animation: scale-up-center 0.4s cubic-bezier(0.390, 0.575, 0.565, 1.000) both;
        }
        @keyframes scale-up-center {
          0% { transform: scale(0.5); }
          100% { transform: scale(1); }
        }
      `}</style>
    </div>
  );
};
