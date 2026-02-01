
import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { HowItWorks, AudienceSections } from './components/Features';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';
import { InternshipExplorer } from './components/InternshipExplorer';
import { StudentDashboard } from './components/Dashboard';
import { RecruiterDashboard } from './components/RecruiterDashboard';
import { AuthPage } from './components/Auth';
import { IntroAnimation } from './components/IntroAnimation';
import { Onboarding } from './components/Onboarding';
import { Logo } from './components/Logo';
import { UserRole, UserProfile, Application, Assignment, Internship, Course } from './types';

type View = 'gateway' | 'home' | 'explore' | 'dashboard' | 'recruiter' | 'login' | 'signup' | 'onboarding';
type LegalType = 'privacy' | 'terms' | 'about' | 'referral' | 'none';

// Mock Talent Data for Recruiters
const INITIAL_TALENT = [
  { id: 't1', name: 'Amina Okonkwo', email: 'amina@certiyup.com', age: 22, location: 'Lagos, Nigeria', tags: ['Technology', 'Design', 'React'], img: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&q=80&w=200', bio: 'Frontend enthusiast with a passion for clean UI.', education: 'B.Sc Computer Science', experience: '1 Year Freelance', rating: 4.8 },
  { id: 't2', name: 'Kwame Asante', email: 'kwame@certiyup.com', age: 24, location: 'Accra, Ghana', tags: ['Marketing', 'Business', 'Strategy'], img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200', bio: 'Marketing graduate with experience in digital campaigns.', education: 'MBA Candidate', experience: 'Marketing Intern @ GlobalAds', rating: 4.5 },
];

const LegalModal: React.FC<{ type: LegalType; onClose: () => void; referralCode?: string }> = ({ type, onClose, referralCode }) => {
  if (type === 'none') return null;

  const contentMap = {
    privacy: {
      title: "Privacy Policy",
      body: "At Certiyup, we take your privacy seriously. We collect minimal data required to verify your internship status and connect you with recruiters. Your professional data is encrypted and never sold to third parties. We use industry-standard security measures to protect your identity and placement records."
    },
    terms: {
      title: "Terms of Service",
      body: "By using Certiyup, you agree to provide truthful information in your profile and applications. Recruiters agree to post only verified and legitimate internship opportunities. Misuse of the platform or fraudulent activity will result in immediate account termination."
    },
    about: {
      title: "About Us",
      body: "Certiyup was founded by Paragon Studios to revolutionize the early-career job market. We solve the problem of fake internship postings by providing a trusted ecosystem where students find real growth opportunities and recruiters find reliable, pre-vetted talent. Our mission is to make every internship experience count towards a real career."
    },
    referral: {
      title: "Refer a Friend",
      body: "Share the gift of a verified career start. When your friends sign up using your link, they join a community of trusted talent. For every successful hire from your network, both of you earn profile trust badges!"
    }
  };

  const current = contentMap[type as keyof typeof contentMap];

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-6 bg-slate-900/80 backdrop-blur-md">
      <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-[3rem] p-12 border border-slate-100 dark:border-slate-800 shadow-2xl relative">
        <div className="flex justify-between items-start mb-10">
           <h3 className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter">{current.title}</h3>
           <button onClick={onClose} className="w-12 h-12 flex items-center justify-center rounded-2xl bg-slate-50 dark:bg-slate-800 hover:bg-red-50 text-xl transition-all">✕</button>
        </div>
        <div className="prose dark:prose-invert max-w-none">
          <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed font-medium mb-8">
            {current.body}
          </p>
          {type === 'referral' && referralCode && (
            <div className="bg-slate-50 dark:bg-slate-800 p-8 rounded-3xl border-2 border-dashed border-emerald-500/30 text-center">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Your Unique Link</p>
              <div className="flex items-center gap-3 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-700">
                <code className="flex-grow text-emerald-600 font-bold break-all">certiyup.com/ref/{referralCode}</code>
                <button 
                  onClick={() => {
                    navigator.clipboard.writeText(`https://certiyup.com/ref/${referralCode}`);
                    alert("Referral link copied!");
                  }}
                  className="px-6 py-2 bg-emerald-500 text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-emerald-600 transition-all active:scale-95"
                >
                  Copy
                </button>
              </div>
            </div>
          )}
        </div>
        <div className="mt-12">
          <button onClick={onClose} className="w-full py-5 bg-[#00a859] text-white rounded-2xl font-black text-lg hover:bg-emerald-700 transition-all shadow-xl">Done</button>
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [showIntro, setShowIntro] = useState(true);
  const [currentView, setCurrentView] = useState<View>('gateway');
  const [userRole, setUserRole] = useState<UserRole | null>(null);
  const [legalView, setLegalView] = useState<LegalType>('none');
  const [toast, setToast] = useState<string | null>(null);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      if (saved) return saved === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  // Global State
  const [profile, setProfile] = useState<UserProfile>({
    firstName: 'Alex',
    lastNameInitial: 'J.',
    email: 'alex@certiyup.com',
    emailVerified: true,
    role: 'student',
    rating: 4.8,
    region: 'San Francisco, CA',
    tokenBalance: 250,
    ownedCourses: [],
    education: { institution: 'SF State University', level: 'Undergraduate', fieldOfStudy: 'Computer Science' },
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'Figma'],
    availability: { type: 'Full-time', duration: '3 Months' },
    interests: ['Engineering', 'Product Design', 'FinTech'],
    bio: "Passionate frontend developer with a focus on creating accessible and high-performance user interfaces.",
    links: { email: 'alex@certiyup.com', linkedin: 'linkedin.com/in/alexj', portfolio: 'alexj.dev' },
    referralStats: {
      code: 'ALEXJ2023',
      totalReferrals: 12,
      successfulHires: 3
    }
  });

  const [apps, setApps] = useState<Application[]>([
    { id: 'a1', internshipId: '1', status: 'reviewed', appliedDate: '2023-11-05', internshipTitle: 'Frontend Developer Intern', companyName: 'TechFlow Systems' },
    { id: 'a2', internshipId: '4', status: 'interviewing', appliedDate: '2023-11-06', internshipTitle: 'Data Analyst Intern', companyName: 'InsightMetrics' },
  ]);

  const [tasks, setTasks] = useState<Assignment[]>([
    { id: 'as1', title: 'React Performance Audit', description: 'Analyze the current landing page and suggest 3 performance improvements.', dueDate: '2023-11-20', status: 'pending', senderName: 'TechFlow Systems' }
  ]);

  const [talentPool, setTalentPool] = useState(INITIAL_TALENT);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const handleApply = (internship: Internship) => {
    if (apps.find(a => a.internshipId === internship.id)) {
      showToast("You've already applied to this!");
      return;
    }
    const newApp: Application = {
      id: `a${Date.now()}`,
      internshipId: internship.id,
      status: 'pending',
      appliedDate: new Date().toISOString().split('T')[0],
      internshipTitle: internship.title,
      companyName: internship.company
    };
    setApps([newApp, ...apps]);
    showToast(`Successfully applied to ${internship.company}!`);
  };

  const handleBuyTokens = (amount: number) => {
    setProfile(prev => ({ ...prev, tokenBalance: prev.tokenBalance + amount }));
    showToast(`Added ${amount} CertiTokens to your wallet!`);
  };

  const handleBuyCourse = (course: Course) => {
    if (profile.tokenBalance < course.priceInTokens) {
      showToast("Not enough tokens! Refer a friend or top up.");
      return;
    }
    setProfile(prev => ({
      ...prev,
      tokenBalance: prev.tokenBalance - course.priceInTokens,
      ownedCourses: [...prev.ownedCourses, course.id]
    }));
    showToast(`Enrolled in ${course.title}! Your internship path is now active.`);
  };

  const handleSubmitTask = (taskId: string) => {
    setTasks(tasks.map(t => t.id === taskId ? { ...t, status: 'submitted' as const } : t));
    showToast("Assignment submitted successfully!");
  };

  const handleRateTalent = (talentId: string) => {
    setTalentPool(talentPool.map(t => {
      if (t.id === talentId) {
        const newRating = Math.min(5, t.rating + 0.1);
        showToast(`Increased ${t.name}'s trust rating to ${newRating.toFixed(1)} ⭐`);
        return { ...t, rating: Number(newRating.toFixed(1)) };
      }
      return t;
    }));
  };

  useEffect(() => {
    const session = localStorage.getItem('certiyup_session');
    const role = localStorage.getItem('certiyup_role') as UserRole | null;
    
    const timer = setTimeout(() => {
      setShowIntro(false);
      if (session === 'active' && role) {
        setUserRole(role);
        setCurrentView('home');
      } 
      else if (session === 'active' && !role) {
        setCurrentView('onboarding');
      }
      else {
        setCurrentView('gateway');
      }
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => setIsDarkMode(prev => !prev);

  const handleLogout = () => {
    localStorage.removeItem('certiyup_session');
    localStorage.removeItem('certiyup_role');
    setUserRole(null);
    setCurrentView('gateway');
  };

  const handleAuthSuccess = () => {
    const role = localStorage.getItem('certiyup_role') as UserRole | null;
    if (role) {
      setUserRole(role);
      setCurrentView('home');
    } else {
      setCurrentView('onboarding');
    }
  };

  const handleOnboardingComplete = (role: UserRole) => {
    localStorage.setItem('certiyup_role', role);
    setUserRole(role);
    setCurrentView('home');
  };

  if (showIntro) {
    return <IntroAnimation />;
  }

  const renderContent = () => {
    switch (currentView) {
      case 'gateway':
        return (
          <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-slate-50 dark:bg-slate-950">
            <div className="max-w-md w-full text-center space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
              <Logo size="lg" className="justify-center mb-8" />
              <div className="space-y-4">
                <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">Access Your Future</h1>
                <p className="text-slate-500 dark:text-slate-400 font-medium">Verified internships for students, top-tier talent for recruiters.</p>
              </div>
              <div className="grid gap-4">
                <button 
                  onClick={() => setCurrentView('signup')}
                  className="w-full py-5 bg-[#00a859] text-white rounded-2xl font-black text-xl hover:bg-emerald-700 transition-all shadow-2xl shadow-emerald-900/20 active:scale-95"
                >
                  Create New Account
                </button>
                <button 
                  onClick={() => setCurrentView('login')}
                  className="w-full py-5 bg-white dark:bg-slate-900 text-slate-900 dark:text-white border-2 border-slate-100 dark:border-slate-800 rounded-2xl font-black text-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all active:scale-95"
                >
                  Sign In
                </button>
              </div>
            </div>
          </div>
        );
      case 'home':
        return (
          <>
            <Hero onExplore={() => setCurrentView('explore')} onSignUp={() => setCurrentView(userRole ? 'dashboard' : 'signup')} />
            <HowItWorks />
            <AudienceSections onStudentCta={() => setCurrentView('explore')} onRecruiterCta={() => setCurrentView('recruiter')} />
            <Testimonials />
          </>
        );
      case 'explore':
        return <InternshipExplorer onApply={handleApply} currentApps={apps} />;
      case 'recruiter':
      case 'dashboard':
        if (!userRole) { setCurrentView('login'); return null; }
        if (userRole === 'recruiter') {
          return (
            <RecruiterDashboard 
              onLogout={handleLogout} 
              onBackToHome={() => setCurrentView('home')}
              isDarkMode={isDarkMode} 
              toggleDarkMode={toggleDarkMode}
              talentPool={talentPool}
              onRateTalent={handleRateTalent}
              onNotify={showToast}
            />
          );
        }
        return (
          <StudentDashboard 
            onLogout={handleLogout} 
            onBackToHome={() => setCurrentView('home')}
            isDarkMode={isDarkMode} 
            toggleDarkMode={toggleDarkMode}
            profile={profile}
            apps={apps}
            tasks={tasks}
            onApply={handleApply}
            onSubmitTask={handleSubmitTask}
            onUpdateProfile={(p) => { setProfile(p); showToast("Profile updated!"); }}
            onBuyTokens={handleBuyTokens}
            onBuyCourse={handleBuyCourse}
          />
        );
      case 'onboarding':
        return <Onboarding onComplete={handleOnboardingComplete} />;
      case 'login':
        return <AuthPage type="login" onSwitch={(t) => setCurrentView(t as any)} onSuccess={handleAuthSuccess} />;
      case 'signup':
        return <AuthPage type="signup" onSwitch={(t) => setCurrentView(t as any)} onSuccess={handleAuthSuccess} />;
      default:
        return <Hero onExplore={() => setCurrentView('explore')} onSignUp={() => setCurrentView('signup')} />;
    }
  };

  const showNavAndFooter = !['login', 'signup', 'onboarding', 'gateway', 'dashboard'].includes(currentView);

  return (
    <Layout>
      {toast && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[99999] px-8 py-4 bg-[#00a859] text-white rounded-full font-black text-xs uppercase tracking-widest shadow-2xl animate-in slide-in-from-top-4">
          ✨ {toast}
        </div>
      )}
      <LegalModal type={legalView} onClose={() => setLegalView('none')} referralCode={profile.referralStats?.code} />
      {showNavAndFooter && (
        <Navbar 
          onNavigate={(view) => setCurrentView(view)} 
          currentView={currentView} 
          isDarkMode={isDarkMode}
          toggleDarkMode={toggleDarkMode}
          userRole={userRole}
          onLogout={handleLogout}
        />
      )}
      <div className={`${showNavAndFooter ? "min-h-[calc(100vh-80px)]" : ""} transition-colors duration-300`}>
        {renderContent()}
      </div>
      {showNavAndFooter && <Footer onShowLegal={(t) => setLegalView(t)} />}
    </Layout>
  );
};

export default App;
