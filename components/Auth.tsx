
import React, { useState, useMemo, useEffect } from 'react';
import { Logo } from './Logo';

interface AuthProps {
  type: 'login' | 'signup';
  onSwitch: (type: 'login' | 'signup') => void;
  onSuccess: () => void;
}

type ResetStep = 'none' | 'request' | 'verify' | 'new-password' | 'success';
type SignupStep = 'details' | 'verify';

export const AuthPage: React.FC<AuthProps> = ({ type, onSwitch, onSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  // Forgot Password States
  const [resetStep, setResetStep] = useState<ResetStep>('none');
  const [resetEmail, setResetEmail] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);

  // Signup Verification States
  const [signupStep, setSignupStep] = useState<SignupStep>('details');
  const [signupCode, setSignupCode] = useState('');
  const [resendTimer, setResendTimer] = useState(0);

  // Timer for resending code
  useEffect(() => {
    let interval: any;
    if (resendTimer > 0) {
      interval = setInterval(() => {
        setResendTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [resendTimer]);

  const calculateStrength = (p: string) => {
    if (!p) return 0;
    let strength = 0;
    if (p.length >= 8) strength += 1;
    if (/[A-Z]/.test(p) && /[a-z]/.test(p)) strength += 1;
    if (/[0-9]/.test(p)) strength += 1;
    if (/[^A-Za-z0-9]/.test(p)) strength += 1;
    return strength;
  };

  const getStrengthMeta = (strength: number) => {
    switch (strength) {
      case 0: return { label: 'Too short', color: 'text-slate-400', bar: 'bg-slate-200 dark:bg-slate-700' };
      case 1: return { label: 'Weak', color: 'text-red-500', bar: 'bg-red-500' };
      case 2: return { label: 'Fair', color: 'text-orange-500', bar: 'bg-orange-500' };
      case 3: return { label: 'Good', color: 'text-yellow-500', bar: 'bg-yellow-500' };
      case 4: return { label: 'Strong', color: 'text-emerald-500', bar: 'bg-emerald-500' };
      default: return { label: '', color: '', bar: '' };
    }
  };

  const passwordStrength = useMemo(() => calculateStrength(password), [password]);
  const newPasswordStrength = useMemo(() => calculateStrength(newPassword), [newPassword]);
  
  const strengthLabel = useMemo(() => getStrengthMeta(passwordStrength), [passwordStrength]);
  const newStrengthLabel = useMemo(() => getStrengthMeta(newPasswordStrength), [newPasswordStrength]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading) return;
    setIsLoading(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      if (type === 'login') {
        localStorage.setItem('certiyup_session', 'active');
        onSuccess();
      } else {
        if (signupStep === 'details') {
          setSignupStep('verify');
          setResendTimer(30);
        } else {
          localStorage.setItem('certiyup_session', 'active');
          onSuccess();
        }
      }
    } catch (error) {
      console.error("Authentication failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendSignupCode = async () => {
    if (resendTimer > 0 || isLoading) return;
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setResendTimer(30);
    setIsLoading(false);
  };

  const handleResetRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsLoading(false);
    setResetStep('verify');
  };

  const handleVerifyCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsLoading(false);
    setResetStep('new-password');
  };

  const handleSetNewPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsLoading(false);
    setResetStep('success');
  };

  const renderResetModal = () => {
    if (resetStep === 'none') return null;

    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
        <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-[2.5rem] border border-slate-200 dark:border-slate-800 shadow-2xl relative overflow-hidden">
          {isLoading && (
            <div className="absolute top-0 left-0 h-1 bg-emerald-500 dark:bg-sky-500 w-full overflow-hidden">
              <div className="w-full h-full bg-emerald-400 dark:bg-sky-400 origin-left animate-[loading_1.5s_infinite_linear]"></div>
            </div>
          )}
          
          <div className="p-10">
            <div className="flex justify-between items-start mb-6">
              <h3 className="text-2xl font-black text-slate-900 dark:text-white">Reset Password</h3>
              <button 
                onClick={() => setResetStep('none')}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors text-xl"
              >
                ✕
              </button>
            </div>

            {resetStep === 'request' && (
              <form onSubmit={handleResetRequest} className="space-y-6">
                <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">
                  Enter your email address and we'll send you a verification code.
                </p>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Email Address</label>
                  <input 
                    type="email" 
                    required
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                    disabled={isLoading}
                    placeholder="name@company.com"
                    className="w-full px-5 py-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                  />
                </div>
                <button 
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-4 bg-[#00a859] text-white rounded-xl font-black text-lg hover:bg-emerald-700 transition-all flex items-center justify-center gap-2"
                >
                  {isLoading ? 'Sending...' : 'Send Reset Code'}
                </button>
              </form>
            )}

            {resetStep === 'verify' && (
              <form onSubmit={handleVerifyCode} className="space-y-6">
                <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">
                  We've sent a code to <span className="font-bold text-slate-900 dark:text-white">{resetEmail}</span>.
                </p>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">6-Digit Code</label>
                  <input 
                    type="text" 
                    required
                    maxLength={6}
                    value={verificationCode}
                    onChange={(e) => setVerificationCode(e.target.value)}
                    disabled={isLoading}
                    placeholder="123456"
                    className="w-full px-4 py-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-center text-3xl tracking-[0.5em] font-black focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                  />
                </div>
                <button 
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-4 bg-[#00a859] text-white rounded-xl font-black text-lg hover:bg-emerald-700 transition-all"
                >
                  Verify and Continue
                </button>
              </form>
            )}

            {resetStep === 'new-password' && (
              <form onSubmit={handleSetNewPassword} className="space-y-6">
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">New Password</label>
                  <div className="relative">
                    <input 
                      type={showNewPassword ? "text" : "password"} 
                      required
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      disabled={isLoading}
                      placeholder="••••••••"
                      className="w-full px-5 py-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none transition-all pr-12"
                    />
                    <button 
                      type="button"
                      onClick={() => setShowNewPassword(!showNewPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors flex items-center justify-center p-2"
                      aria-label={showNewPassword ? "Hide password" : "Show password"}
                    >
                      {showNewPassword ? (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                      ) : (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.888 9.888L3 3m18 18l-6.888-6.888" /></svg>
                      )}
                    </button>
                  </div>
                  {newPassword.length > 0 && (
                    <div className="mt-3 space-y-2">
                      <div className="flex justify-between items-center text-[10px] font-black">
                        <span className="text-slate-400 uppercase tracking-widest">Security Level</span>
                        <span className={newStrengthLabel.color}>{newStrengthLabel.label}</span>
                      </div>
                      <div className="grid grid-cols-4 gap-1.5">
                        {[1, 2, 3, 4].map((step) => (
                          <div 
                            key={step} 
                            className={`h-1 rounded-full transition-all duration-500 ${
                              newPasswordStrength >= step ? newStrengthLabel.bar : 'bg-slate-100 dark:bg-slate-800'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                <button 
                  type="submit"
                  disabled={isLoading || newPasswordStrength < 2}
                  className="w-full py-4 bg-[#00a859] text-white rounded-xl font-black text-lg hover:bg-emerald-700 transition-all disabled:opacity-50"
                >
                  Update Password
                </button>
              </form>
            )}

            {resetStep === 'success' && (
              <div className="text-center py-6">
                <div className="w-20 h-20 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 rounded-3xl flex items-center justify-center text-4xl mx-auto mb-8">
                  ✓
                </div>
                <h4 className="text-2xl font-black text-slate-900 dark:text-white mb-2">Success!</h4>
                <p className="text-slate-500 dark:text-slate-400 mb-10 font-medium">
                  Your password has been reset. You can now sign in with your new password.
                </p>
                <button 
                  onClick={() => setResetStep('none')}
                  className="w-full py-5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-2xl font-black text-lg hover:bg-[#00a859] dark:hover:bg-emerald-500 dark:hover:text-white transition-all shadow-xl"
                >
                  Return to Sign In
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 px-6 py-12 transition-colors duration-300">
      {renderResetModal()}
      
      <div className="max-w-md w-full">
        <div className="text-center mb-10 animate-in fade-in duration-700">
          <Logo size="lg" className="justify-center mb-8" />
          <h2 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            {type === 'login' ? 'Welcome Back' : signupStep === 'details' ? 'Join Certiyup' : 'Verify Email'}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium">
            {type === 'login' 
              ? 'Enter your credentials to continue' 
              : signupStep === 'details' 
                ? 'Create an account to start your journey'
                : `We've sent a code to ${email}`}
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-10 rounded-[3rem] border border-slate-200 dark:border-slate-800 shadow-2xl relative overflow-hidden transition-all">
          {isLoading && resetStep === 'none' && (
            <div className="absolute top-0 left-0 h-1 bg-emerald-500 w-full overflow-hidden">
              <div className="w-full h-full bg-emerald-300 origin-left animate-[loading_1.5s_infinite_linear]"></div>
            </div>
          )}
          
          <form 
            onSubmit={handleSubmit} 
            className={`space-y-6 transition-all duration-300 ${isLoading && resetStep === 'none' ? 'opacity-50 pointer-events-none scale-[0.98]' : 'opacity-100 scale-100'}`}
          >
            {type === 'signup' && signupStep === 'details' && (
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 px-1">Full Name</label>
                <input 
                  type="text" 
                  required
                  disabled={isLoading}
                  placeholder="John Doe"
                  className="w-full px-5 py-3.5 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white focus:ring-2 focus:ring-[#00a859] outline-none transition-all font-bold"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            )}

            {signupStep === 'details' && (
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 px-1">Email Address</label>
                <input 
                  type="email" 
                  required
                  disabled={isLoading}
                  placeholder="name@company.com"
                  className="w-full px-5 py-3.5 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white focus:ring-2 focus:ring-[#00a859] outline-none transition-all font-bold"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            )}

            {signupStep === 'details' && (
              <div>
                <div className="flex justify-between mb-2 px-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Password</label>
                  {type === 'login' && (
                    <button 
                      type="button" 
                      disabled={isLoading}
                      onClick={() => setResetStep('request')}
                      className="text-[10px] text-emerald-600 font-black uppercase tracking-widest hover:underline"
                    >
                      Forgot?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <input 
                    type={showPassword ? "text" : "password"} 
                    required
                    disabled={isLoading}
                    placeholder="••••••••"
                    className="w-full px-5 py-3.5 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white focus:ring-2 focus:ring-[#00a859] outline-none transition-all font-bold pr-12"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors flex items-center justify-center p-2"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                    ) : (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.888 9.888L3 3m18 18l-6.888-6.888" /></svg>
                    )}
                  </button>
                </div>
                
                <div className="mt-6 flex flex-col gap-6">
                  {type === 'login' && (
                    <label className="flex items-center gap-3 cursor-pointer group">
                      <div className="relative flex items-center">
                        <input 
                          type="checkbox" 
                          checked={rememberMe}
                          onChange={(e) => setRememberMe(e.target.checked)}
                          disabled={isLoading}
                          className="peer sr-only"
                        />
                        <div className="w-6 h-6 border-2 border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 peer-checked:bg-emerald-500 peer-checked:border-emerald-500 transition-all"></div>
                        <svg className="absolute w-4 h-4 text-white left-1 pointer-events-none opacity-0 peer-checked:opacity-100 transition-opacity" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                      </div>
                      <span className="text-sm font-bold text-slate-500 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">Remember me for 30 days</span>
                    </label>
                  )}

                  {type === 'signup' && password.length > 0 && (
                    <div className="space-y-2 px-1">
                      <div className="flex justify-between items-center text-[10px] font-black">
                        <span className="text-slate-400 uppercase tracking-widest">Strength</span>
                        <span className={strengthLabel.color}>{strengthLabel.label}</span>
                      </div>
                      <div className="grid grid-cols-4 gap-1.5">
                        {[1, 2, 3, 4].map((step) => (
                          <div 
                            key={step} 
                            className={`h-1 rounded-full transition-all duration-500 ${
                              passwordStrength >= step ? strengthLabel.bar : 'bg-slate-100 dark:bg-slate-800'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {type === 'signup' && signupStep === 'verify' && (
              <div className="space-y-8 py-4 text-center animate-in slide-in-from-right duration-500">
                <div className="flex flex-col gap-4">
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest text-left px-1">Verification Code</label>
                  <input 
                    type="text" 
                    required
                    maxLength={6}
                    value={signupCode}
                    onChange={(e) => setSignupCode(e.target.value.replace(/\D/g, ''))}
                    disabled={isLoading}
                    placeholder="000000"
                    className="w-full px-4 py-5 rounded-2xl border-2 border-slate-50 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-center text-4xl tracking-[0.5em] font-black focus:ring-2 focus:ring-[#00a859] outline-none transition-all shadow-inner"
                  />
                </div>
                
                <div className="space-y-4">
                  <button 
                    type="button"
                    onClick={handleResendSignupCode}
                    disabled={resendTimer > 0 || isLoading}
                    className="text-xs font-black text-emerald-600 uppercase tracking-widest hover:underline disabled:text-slate-300 disabled:no-underline"
                  >
                    {resendTimer > 0 ? `Resend in ${resendTimer}s` : "Resend code"}
                  </button>
                </div>
              </div>
            )}

            <button 
              type="submit"
              disabled={isLoading || (type === 'signup' && signupStep === 'verify' && signupCode.length < 6)}
              className="w-full py-5 bg-[#00a859] text-white rounded-2xl font-black text-xl hover:bg-emerald-700 shadow-2xl shadow-emerald-900/20 transition-all transform hover:-translate-y-1 active:scale-95 disabled:opacity-50 disabled:translate-y-0 flex items-center justify-center gap-3"
            >
              {isLoading && resetStep === 'none' ? (
                <>
                  <svg className="animate-spin h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Authenticating...</span>
                </>
              ) : (
                <span>{type === 'login' ? 'Sign In' : signupStep === 'details' ? 'Get Started' : 'Verify & Continue'}</span>
              )}
            </button>
          </form>

          <div className="mt-10 pt-8 border-t border-slate-100 dark:border-slate-800 text-center">
            <p className="text-slate-500 font-bold">
              {type === 'login' ? "New to Certiyup?" : "Already a member?"}
              <button 
                disabled={isLoading}
                onClick={() => onSwitch(type === 'login' ? 'signup' : 'login')}
                className="ml-2 text-emerald-600 font-black uppercase tracking-widest text-xs hover:underline"
              >
                {type === 'login' ? 'Create Account' : 'Log In'}
              </button>
            </p>
          </div>
        </div>
        
        <p className="mt-10 text-center text-slate-400 dark:text-slate-500 text-xs font-bold leading-relaxed transition-colors">
          Security is our priority. By continuing, you agree to our <br />
          <a href="#" className="underline">Terms of Service</a> and <a href="#" className="underline">Privacy Policy</a>.
        </p>
      </div>
      <style>{`
        @keyframes loading {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-in {
          animation-duration: 0.5s;
          animation-fill-mode: forwards;
        }
        .fade-in {
          animation-name: fadeIn;
        }
        .slide-in-from-right {
          animation-name: slideInRight;
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideInRight {
          from { transform: translateX(30px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
};
