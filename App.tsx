import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Students from './components/Students';
import Courses from './components/Courses';
import { TRANSLATIONS } from './constants';
import { Language, ViewState } from './types';
import { Menu, Globe, Bell, User, Send, Bot } from 'lucide-react';
import { generateAIContent } from './services/geminiService';

function App() {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [currentView, setCurrentView] = useState<ViewState>('dashboard');
  const [lang, setLang] = useState<Language>('uz');
  
  // AI Assistant State
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);

  const t = TRANSLATIONS[lang];

  const handleAiSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiPrompt.trim()) return;
    
    setIsAiLoading(true);
    const response = await generateAIContent(aiPrompt, lang);
    setAiResponse(response);
    setIsAiLoading(false);
  };

  const renderContent = () => {
    if (currentView === 'ai-assistant') {
        return (
            <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 text-center">
                    <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Bot className="w-8 h-8" />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-800 mb-2">{t.askAi}</h2>
                    <p className="text-slate-500 mb-6">Powered by Gemini 2.5 Flash</p>
                    
                    <form onSubmit={handleAiSubmit} className="relative">
                        <input
                            type="text"
                            value={aiPrompt}
                            onChange={(e) => setAiPrompt(e.target.value)}
                            placeholder={t.aiPromptPlaceholder}
                            className="w-full pl-4 pr-12 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                        />
                        <button 
                            type="submit"
                            disabled={isAiLoading}
                            className="absolute right-2 top-2 bottom-2 bg-indigo-600 text-white p-2 rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50"
                        >
                            <Send className="w-5 h-5" />
                        </button>
                    </form>
                </div>

                {isAiLoading && (
                    <div className="flex justify-center p-8">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
                    </div>
                )}

                {aiResponse && !isAiLoading && (
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 animate-slide-up">
                        <h3 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
                            <Bot className="w-4 h-4 text-indigo-500" /> AI Response
                        </h3>
                        <div className="prose prose-slate max-w-none whitespace-pre-wrap text-slate-600 leading-relaxed">
                            {aiResponse}
                        </div>
                    </div>
                )}
            </div>
        )
    }

    switch (currentView) {
      case 'dashboard': return <Dashboard lang={lang} />;
      case 'students': return <Students lang={lang} />;
      case 'courses': return <Courses lang={lang} />;
      default: return <Dashboard lang={lang} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <Sidebar 
        currentView={currentView} 
        setView={(view) => {
            setCurrentView(view);
            setSidebarOpen(false);
        }} 
        lang={lang}
        isOpen={isSidebarOpen}
      />

      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="bg-white border-b border-slate-100 h-16 flex items-center justify-between px-4 sm:px-6 shadow-sm z-20">
            <div className="flex items-center gap-4">
                <button 
                    onClick={() => setSidebarOpen(!isSidebarOpen)}
                    className="md:hidden p-2 text-slate-500 hover:bg-slate-100 rounded-lg"
                >
                    <Menu className="w-6 h-6" />
                </button>
                <h2 className="hidden sm:block text-lg font-semibold text-slate-800">
                    {TRANSLATIONS[lang][currentView === 'ai-assistant' ? 'aiAssistant' : currentView]}
                </h2>
            </div>

            <div className="flex items-center gap-3 sm:gap-6">
                {/* Language Switcher */}
                <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-lg">
                    <button 
                        onClick={() => setLang('en')}
                        className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${lang === 'en' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                        EN
                    </button>
                    <button 
                        onClick={() => setLang('uz')}
                        className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${lang === 'uz' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                        UZ
                    </button>
                    <button 
                        onClick={() => setLang('ru')}
                        className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${lang === 'ru' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                        RU
                    </button>
                </div>

                <div className="flex items-center gap-4 border-l border-slate-100 pl-6">
                    <button className="relative text-slate-400 hover:text-slate-600 transition-colors">
                        <Bell className="w-5 h-5" />
                        <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                    </button>
                    <div className="flex items-center gap-3 cursor-pointer">
                        <div className="text-right hidden sm:block">
                            <p className="text-sm font-medium text-slate-800">Admin User</p>
                            <p className="text-xs text-slate-500">Administrator</p>
                        </div>
                        <div className="w-9 h-9 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center border-2 border-indigo-50">
                            <User className="w-5 h-5" />
                        </div>
                    </div>
                </div>
            </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-8 relative">
            {renderContent()}
            
            <footer className="mt-12 text-center border-t border-slate-200 pt-6 pb-2">
                <p className="text-sm text-slate-500 font-medium">
                    {t.projectAuthor}
                </p>
            </footer>
        </main>
      </div>
      
      {/* Overlay for mobile sidebar */}
      {isSidebarOpen && (
        <div 
            className="fixed inset-0 bg-black/20 z-20 md:hidden backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
        ></div>
      )}
    </div>
  );
}

export default App;
