import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { ChatInterface } from './components/ChatInterface';
import { MoodTracker } from './components/MoodTracker';
import { ViewState } from './types';
import { TRANSLATIONS } from './constants';
import { Globe } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('dashboard');
  const [language, setLanguage] = useState<'en' | 'fa'>('en');

  const isRTL = language === 'fa';
  const t = TRANSLATIONS[language];

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'fa' : 'en');
  };

  const renderContent = () => {
    switch (view) {
      case 'chat':
        return <ChatInterface language={language} />;
      case 'mood':
        return <MoodTracker language={language} />;
      case 'dashboard':
      default:
        return (
            <div className="space-y-8">
                {/* Welcome Banner */}
                <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 relative overflow-hidden">
                    <div className="absolute top-0 right-0 rtl:left-0 rtl:right-auto w-64 h-64 bg-primary-50 rounded-full -mr-16 -mt-16 rtl:-ml-16 rtl:mr-auto opacity-50 blur-3xl pointer-events-none"></div>
                    
                    <h1 className="text-3xl font-bold text-slate-800 mb-2">
                        {t.welcome} <span className="text-primary-600">User</span>
                    </h1>
                    <p className="text-slate-500 text-lg">
                        {t.dailyQuote}
                    </p>
                    
                    <div className="mt-8 flex gap-4">
                        <button 
                            onClick={() => setView('chat')}
                            className="px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-xl font-medium shadow-lg shadow-primary-200 transition-all hover:-translate-y-0.5"
                        >
                            {t.startSession}
                        </button>
                        <button 
                             onClick={() => setView('mood')}
                             className="px-6 py-3 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 rounded-xl font-medium transition-all"
                        >
                            {t.saveMood}
                        </button>
                    </div>
                </div>

                {/* Simple Dashboard Widgets */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm h-64 flex flex-col justify-center items-center text-slate-400">
                        <span className="text-sm">{language === 'en' ? 'Activity Chart (Demo)' : 'نمودار فعالیت (دمو)'}</span>
                    </div>
                     <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm h-64 flex flex-col justify-center items-center text-slate-400">
                        <span className="text-sm">{language === 'en' ? 'Wellness Score (Demo)' : 'امتیاز سلامتی (دمو)'}</span>
                    </div>
                </div>
            </div>
        );
    }
  };

  return (
    <div 
      dir={isRTL ? 'rtl' : 'ltr'} 
      className={`flex h-screen bg-calm-50 overflow-hidden transition-all duration-300 ${isRTL ? 'font-persian' : 'font-sans'}`}
    >
      
      {/* Sidebar */}
      <Sidebar currentView={view} setView={setView} language={language} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-full relative">
        
        {/* Top Bar */}
        <div className="h-16 bg-white/80 backdrop-blur-sm border-b border-slate-100 flex items-center justify-between px-8 sticky top-0 z-20">
           <div className="text-sm text-slate-400 font-medium">
                {new Date().toLocaleDateString(language === 'fa' ? 'fa-IR' : 'en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
           </div>
           <button 
            onClick={toggleLanguage}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-slate-100 text-slate-600 transition-colors"
           >
             <Globe size={16} />
             <span className="text-sm font-medium uppercase">{language === 'fa' ? 'فارسی' : 'English'}</span>
           </button>
        </div>

        {/* Page Content */}
        <main className="flex-1 overflow-hidden p-4 md:p-8 max-w-7xl mx-auto w-full">
            {renderContent()}
        </main>

      </div>
    </div>
  );
};

export default App;