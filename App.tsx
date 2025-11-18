
import React from 'react';
import { HashRouter as Router, Routes, Route, NavLink, Navigate } from 'react-router-dom';
import { LayoutDashboard, Target, MessageSquare, Award, FileText, Menu, X, Palette, Globe, UserCircle, BookOpen } from 'lucide-react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { AuthProvider, useAuth } from './context/AuthContext';

import Dashboard from './pages/Dashboard';
import OKRModule from './pages/OKRModule';
import CFRModule from './pages/CFRModule';
import SkillsHub from './pages/SkillsHub';
import Specifications from './pages/Specifications';
import DesignGuide from './pages/DesignGuide';
import AdoptionGuide from './pages/AdoptionGuide';

const Navigation: React.FC = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const { t, language, setLanguage } = useLanguage();
  const { currentUser, switchUser, availableUsers } = useAuth();

  const linkClass = ({ isActive }: { isActive: boolean }) => 
    `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
      isActive 
        ? 'bg-ht-primary text-ht-primary-content shadow-sm font-semibold' 
        : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800'
    }`;

  const toggleLanguage = () => {
    setLanguage(language === 'es' ? 'en' : 'es');
  };

  return (
    <>
      {/* Mobile Header */}
      <div className="md:hidden bg-slate-900 text-white p-4 flex justify-between items-center">
        <span className="font-bold text-lg">HGA</span>
        <button onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-40 w-64 bg-slate-900 text-white transform transition-transform duration-200 ease-in-out
        md:translate-x-0 md:relative md:block
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-6 border-b border-slate-800">
          <h1 className="text-2xl font-bold tracking-tighter flex items-center gap-2">
             <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-ht-primary to-ht-secondary"></div>
             HGA
          </h1>
          <p className="text-xs text-slate-500 mt-2">Humanthinking Growth App</p>
        </div>

        <nav className="p-4 space-y-2 mt-4">
          <NavLink to="/dashboard" className={linkClass} onClick={() => setIsOpen(false)}>
            <LayoutDashboard size={20} />
            <span>{t('nav.dashboard')}</span>
          </NavLink>
          
          <NavLink to="/okrs" className={linkClass} onClick={() => setIsOpen(false)}>
            <Target size={20} />
            <span>{t('nav.okr')}</span>
          </NavLink>

          <NavLink to="/cfr" className={linkClass} onClick={() => setIsOpen(false)}>
            <MessageSquare size={20} />
            <span>{t('nav.cfr')}</span>
          </NavLink>

          <NavLink to="/skills" className={linkClass} onClick={() => setIsOpen(false)}>
            <Award size={20} />
            <span>{t('nav.skills')}</span>
          </NavLink>

          <div className="pt-8 mt-8 border-t border-slate-800">
            <p className="px-4 text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">{t('nav.system')}</p>
            <NavLink to="/guide" className={linkClass} onClick={() => setIsOpen(false)}>
              <BookOpen size={20} />
              <span>{t('nav.guide')}</span>
            </NavLink>
            <NavLink to="/specs" className={linkClass} onClick={() => setIsOpen(false)}>
              <FileText size={20} />
              <span>{t('nav.specs')}</span>
            </NavLink>
            <NavLink to="/design" className={linkClass} onClick={() => setIsOpen(false)}>
              <Palette size={20} />
              <span>{t('nav.design')}</span>
            </NavLink>
          </div>
        </nav>

        <div className="absolute bottom-0 w-full p-6 border-t border-slate-800 space-y-4">
           {/* Language Switcher */}
           <button 
             onClick={toggleLanguage}
             className="w-full flex items-center justify-between px-3 py-2 bg-slate-800 hover:bg-slate-700 rounded text-xs text-slate-300 transition-colors"
           >
              <div className="flex items-center gap-2">
                <Globe size={14} />
                <span>{t('nav.language')}</span>
              </div>
              <span className="font-mono font-bold uppercase text-ht-primary">{language}</span>
           </button>

           {/* Session Switcher (Demo) */}
           <div className="relative group">
             <div className="flex items-center gap-3 cursor-pointer p-2 rounded hover:bg-slate-800 transition-colors">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-ht-primary to-ht-secondary flex items-center justify-center font-bold text-slate-800 text-xs">
                  {currentUser.avatarInitials}
                </div>
                <div className="flex-1 min-w-0">
                   <p className="text-sm font-medium truncate">{currentUser.name}</p>
                   <p className="text-xs text-slate-500 truncate">{currentUser.role.replace('_', ' ')}</p>
                </div>
             </div>
             
             {/* Dropdown for Demo Users */}
             <div className="absolute bottom-full left-0 w-full bg-slate-800 border border-slate-700 rounded-lg shadow-xl mb-2 hidden group-hover:block p-2 z-50">
               <p className="text-[10px] text-slate-500 uppercase font-bold mb-2 px-2">Switch User (Demo)</p>
               {availableUsers.map(u => (
                 <button 
                   key={u.id}
                   onClick={() => switchUser(u.id)}
                   className={`w-full text-left px-2 py-2 text-xs rounded hover:bg-slate-700 flex items-center gap-2 ${u.id === currentUser.id ? 'bg-slate-700 text-white' : 'text-slate-400'}`}
                 >
                   <div className="w-4 h-4 rounded-full bg-slate-600 flex items-center justify-center text-[8px]">{u.avatarInitials}</div>
                   {u.name}
                 </button>
               ))}
             </div>
           </div>
        </div>
      </div>
    </>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <LanguageProvider>
        <Router>
          <div className="flex h-screen overflow-hidden bg-ht-bg">
            <Navigation />
            <main className="flex-1 overflow-y-auto">
              <Routes>
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/okrs" element={<OKRModule />} />
                <Route path="/cfr" element={<CFRModule />} />
                <Route path="/skills" element={<SkillsHub />} />
                <Route path="/guide" element={<AdoptionGuide />} />
                <Route path="/specs" element={<Specifications />} />
                <Route path="/design" element={<DesignGuide />} />
              </Routes>
            </main>
          </div>
        </Router>
      </LanguageProvider>
    </AuthProvider>
  );
};

export default App;
