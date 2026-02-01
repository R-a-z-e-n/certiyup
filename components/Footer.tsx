
import React from 'react';
import { Logo } from './Logo';

interface FooterProps {
  onShowLegal: (type: 'privacy' | 'terms' | 'about' | 'referral') => void;
}

export const Footer: React.FC<FooterProps> = ({ onShowLegal }) => {
  const FEEDBACK_URL = "https://docs.google.com/forms/d/e/1FAIpQLSebzm4BnjfxQQyEl18Ry2pghoGmV0CcvY7bd5OLk3_FHgRGYQ/viewform?usp=sharing&ouid=111656557488244709132";

  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-12 mb-12">
          <div className="col-span-2">
            <Logo size="sm" className="mb-6" />
            <p className="text-slate-500 dark:text-slate-400 mb-6 max-w-xs">
              Certiyup – Internships you can trust. Connecting verified talent with amazing opportunities.
            </p>
            <div className="flex gap-4">
               {['LinkedIn', 'Instagram', 'Twitter'].map(s => (
                 <a key={s} href="#" className="text-slate-400 dark:text-slate-500 hover:text-emerald-600 dark:hover:text-sky-400 transition-colors font-medium">{s}</a>
               ))}
            </div>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 dark:text-white mb-6 transition-colors">Product</h4>
            <ul className="space-y-4 text-slate-500 dark:text-slate-400">
              <li><button onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})} className="hover:text-emerald-600 dark:hover:text-sky-400 transition-colors">Explore</button></li>
              <li><button onClick={() => onShowLegal('about')} className="hover:text-emerald-600 dark:hover:text-sky-400 transition-colors">About Us</button></li>
              <li><button onClick={() => onShowLegal('referral')} className="text-emerald-600 dark:text-emerald-400 font-bold hover:underline transition-all">Refer a Friend</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 dark:text-white mb-6 transition-colors">Support</h4>
            <ul className="space-y-4 text-slate-500 dark:text-slate-400">
              <li>
                <a 
                  href={FEEDBACK_URL} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="px-4 py-2 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 rounded-lg text-xs font-black uppercase tracking-widest hover:bg-emerald-500 hover:text-white transition-all inline-block"
                >
                  Give Feedback
                </a>
              </li>
              <li><a href="#" className="hover:text-emerald-600 dark:hover:text-sky-400 transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-emerald-600 dark:hover:text-sky-400 transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 dark:text-white mb-6 transition-colors">Legal</h4>
            <ul className="space-y-4 text-slate-500 dark:text-slate-400">
              <li><button onClick={() => onShowLegal('privacy')} className="hover:text-emerald-600 dark:hover:text-sky-400 transition-colors">Privacy Policy</button></li>
              <li><button onClick={() => onShowLegal('terms')} className="hover:text-emerald-600 dark:hover:text-sky-400 transition-colors">Terms of Service</button></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-slate-100 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center text-slate-400 dark:text-slate-500 text-sm gap-4">
          <p>© 2023 Certiyup Platform. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-600 dark:hover:text-slate-300 transition-colors">Status</a>
            <a href="#" className="hover:text-slate-600 dark:hover:text-slate-300 transition-colors">Security</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
