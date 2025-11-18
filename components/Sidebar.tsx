import React from 'react';
import { LayoutDashboard, MessageSquareHeart, BarChart3, User, LogOut } from 'lucide-react';
import { ViewState, UserProfile } from '../types';
import { TRANSLATIONS } from '../constants';

interface SidebarProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
  language: 'en' | 'fa';
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, setView, language }) => {
  const t = TRANSLATIONS[language];
  const isRTL = language === 'fa';

  const NavItem = ({ view, icon: Icon, label }: { view: ViewState; icon: any; label: string }) => (
    <button
      onClick={() => setView(view)}
      className={`w-full flex items-center gap-3 px-4 py-3 transition-all duration-200 rounded-xl mb-2
        ${currentView === view 
          ? 'bg-primary-500 text-white shadow-md shadow-primary-200' 
          : 'text-slate-500 hover:bg-primary-50 hover:text-primary-600'
        }
        ${isRTL ? 'flex-row-reverse text-right' : 'flex-row text-left'}
      `}
    >
      <Icon size={20} />
      <span className="font-medium">{label}</span>
    </button>
  );

  return (
    <div className={`h-full w-64 bg-white border-slate-100 flex flex-col p-6 shadow-xl z-10 ${isRTL ? 'border-l' : 'border-r'}`}>
      <div className={`flex items-center gap-3 mb-10 ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
        <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg">
          S
        </div>
        <h1 className={`text-xl font-bold text-slate-800 ${language === 'fa' ? 'font-persian' : ''}`}>
          {t.appTitle}
        </h1>
      </div>

      <nav className="flex-1">
        <NavItem view="dashboard" icon={LayoutDashboard} label={t.dashboard} />
        <NavItem view="chat" icon={MessageSquareHeart} label={t.chat} />
        <NavItem view="mood" icon={BarChart3} label={t.mood} />
        <NavItem view="profile" icon={User} label={t.profile} />
      </nav>

      <div className="border-t border-slate-100 pt-6">
        <button className={`w-full flex items-center gap-3 px-4 py-2 text-rose-500 hover:bg-rose-50 rounded-lg transition-colors ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
          <LogOut size={18} />
          <span>{t.logout}</span>
        </button>
      </div>
    </div>
  );
};
