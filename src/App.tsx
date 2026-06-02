/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import confetti from 'canvas-confetti';
import { 
  Percent, Merge, Scissors, FileImage, ImagePlay, 
  ImageDown, Scaling, Crop, RefreshCw, Eraser, 
  FileText, Baseline, CaseSensitive, Binary, Diff, 
  Braces, ShieldAlert, Link2, KeyRound, QrCode, 
  Sparkles, Flame, History, Compass, Search, FilterX, HelpCircle, Star
} from 'lucide-react';

import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import FAQ from './components/FAQ';
import About from './components/About';
import PrivacyPolicy from './components/PrivacyPolicy';
import Newsletter from './components/Newsletter';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ToolWorkspace from './components/ToolWorkspace';
import Toast from './components/Toast';

import { Tool, ToolCategory, FeedbackMessage } from './types';
import { TOOLS_DATA } from './data/tools';

// Pure Lucide icon translator
export const getToolIcon = (iconName: string, className = "h-5 w-5") => {
  switch (iconName) {
    case 'Percent': return <Percent className={className} />;
    case 'Merge': return <Merge className={className} />;
    case 'Scissors': return <Scissors className={className} />;
    case 'FileImage': return <FileImage className={className} />;
    case 'ImagePlay': return <ImagePlay className={className} />;
    case 'ImageDown': return <ImageDown className={className} />;
    case 'Scaling': return <Scaling className={className} />;
    case 'Crop': return <Crop className={className} />;
    case 'RefreshCw': return <RefreshCw className={className} />;
    case 'Eraser': return <Eraser className={className} />;
    case 'FileText': return <FileText className={className} />;
    case 'Baseline': return <Baseline className={className} />;
    case 'CaseSensitive': return <CaseSensitive className={className} />;
    case 'Binary': return <Binary className={className} />;
    case 'Diff': return <Diff className={className} />;
    case 'Braces': return <Braces className={className} />;
    case 'ShieldAlert': return <ShieldAlert className={className} />;
    case 'Link2': return <Link2 className={className} />;
    case 'KeyRound': return <KeyRound className={className} />;
    case 'QrCode': return <QrCode className={className} />;
    default: return <FileText className={className} />;
  }
};

export default function App() {
  const [darkMode, setDarkMode] = React.useState<boolean>(() => {
    const saved = localStorage.getItem('theme');
    return saved === 'dark';
  });

  const [activeTab, setActiveTab] = React.useState('top');
  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedCategory, setSelectedCategory] = React.useState<ToolCategory | 'all'>('all');
  const [selectedTool, setSelectedTool] = React.useState<Tool | null>(null);
  const [recentlyUsedIds, setRecentlyUsedIds] = React.useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('recent_tools');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [notifications, setNotifications] = React.useState<FeedbackMessage[]>([]);

  // Update theme on HTML body
  React.useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  // Sync recently used tools to localstorage
  const trackRecentlyUsed = (toolId: string) => {
    setRecentlyUsedIds((prev) => {
      const filtered = prev.filter((id) => id !== toolId);
      const updated = [toolId, ...filtered].slice(0, 5); // Keep up to 5 items
      localStorage.setItem('recent_tools', JSON.stringify(updated));
      return updated;
    });
  };

  const handleSelectTool = (tool: Tool) => {
    setSelectedTool(tool);
    trackRecentlyUsed(tool.id);
    setActiveTab('top'); // Reset navigation tab to home/workspace view
    
    // Smooth scroll up to workspace target
    setTimeout(() => {
      const workspace = document.getElementById('tool-focus-workspace');
      if (workspace) {
        workspace.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 100);
  };

  const addNotification = (text: string, type: 'success' | 'error' | 'info') => {
    const newMsg: FeedbackMessage = {
      id: Date.now().toString(),
      type,
      text
    };
    setNotifications((prev) => [...prev, newMsg]);

    // Auto close notification after 4000ms
    setTimeout(() => {
      removeNotification(newMsg.id);
    }, 4000);
  };

  const removeNotification = (id: string) => {
    setNotifications((prev) => prev.filter((m) => m.id !== id));
  };

  const triggerConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#2563EB', '#3B82F6', '#818CF8', '#10B981']
    });
  };

  // Live Filtering Logic
  const filteredTools = TOOLS_DATA.filter((tool) => {
    const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          tool.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          tool.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || tool.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const popularTools = TOOLS_DATA.filter(t => t.popular);
  const recentlyUsedTools = recentlyUsedIds
    .map(id => TOOLS_DATA.find(t => t.id === id))
    .filter((t): t is Tool => !!t);

  const isHomePage = activeTab === 'top' || activeTab === 'tools' || activeTab === 'categories';

  const handleSetActiveTab = (tabId: string) => {
    setSelectedTool(null);
    if (tabId === 'top') {
      setSearchQuery('');
      setSelectedCategory('all');
    }
    setActiveTab(tabId);
  };

  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  const handleGetStarted = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setSelectedTool(null);
    setActiveTab('top');
    setTimeout(() => {
      const grid = document.getElementById('tools');
      if (grid) {
        grid.scrollIntoView({ behavior: 'smooth' });
      }
    }, 60);
  };

  return (
    <div className="min-h-screen bg-sleek-bg dark:bg-slate-950 transition-colors duration-300 relative selection:bg-primary selection:text-white pb-0">
      
      {/* Header Navigator */}
      <Header
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        activeTab={activeTab}
        setActiveTab={handleSetActiveTab}
        onGetStarted={handleGetStarted}
      />

      {/* Hero Header Area - Only when on homepage and no tool is selected */}
      {!selectedTool && isHomePage && (
        <Hero
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          onSelectTool={handleSelectTool}
          filteredTools={filteredTools}
        />
      )}

      {/* Dynamic Main Workspace Container */}
      {selectedTool ? (
        <div className="bg-slate-50/30 dark:bg-gray-950 px-2 sm:px-4">
          <ToolWorkspace
            tool={selectedTool}
            onClose={() => setSelectedTool(null)}
            onSelectTool={handleSelectTool}
            addNotification={addNotification}
            triggerConfetti={triggerConfetti}
          />
        </div>
      ) : (
        /* CONDITIONAL TAB AND PAGE RENDERING */
        <>
          {isHomePage ? (
            /* GRID DASHBOARD HOME VIEW */
            <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-16" id="tools">
              
              {/* RECENTLY USED SECTION */}
              {recentlyUsedTools.length > 0 && (
                <section className="animate-in fade-in duration-300" id="recently-used-section">
                  <div className="flex items-center gap-2 border-b border-[#e2e8f0] dark:border-gray-800/80 pb-3 mb-6.5">
                    <History className="h-4.5 w-4.5 text-primary dark:text-blue-400" />
                    <h3 className="font-display text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider">
                      Recently Used Utilities
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                    {recentlyUsedTools.map((t) => (
                      <div
                        key={t.id}
                        onClick={() => handleSelectTool(t)}
                        className="group relative cursor-pointer border border-sleek-border bg-white p-4 rounded-xl flex flex-col items-center text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:shadow-[0_8px_24px_rgba(37,99,235,0.08)] dark:border-gray-800 dark:bg-gray-900/40 dark:hover:bg-gray-900 active:scale-95"
                        id={`recent-card-${t.id}`}
                      >
                        <div className="p-2 w-10 h-10 flex items-center justify-center rounded-lg bg-accent-blue text-primary mb-3.5 group-hover:scale-105 transition duration-200 dark:bg-blue-950/30 dark:text-blue-400">
                          {getToolIcon(t.icon, "h-4.5 w-4.5")}
                        </div>
                        <h4 className="font-bold text-xs text-gray-850 dark:text-white truncate max-w-full">
                          {t.name}
                        </h4>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* MAIN TOOLS LIST VIEW */}
              <section className="space-y-6.5">
                <div className="flex items-center justify-between border-b border-sleek-border dark:border-gray-800/80 pb-4 mb-3">
                  <div className="flex items-center gap-2">
                    <Compass className="h-5 w-5 text-primary dark:text-blue-400" />
                    <h3 className="font-display text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider">
                      {selectedCategory === 'all' ? 'All Toolbox Utilities' : `${selectedCategory.toUpperCase()} Tools`}
                    </h3>
                  </div>
                  <span className="text-xs font-mono text-[#64748b]">
                    Displaying: {filteredTools.length} of {TOOLS_DATA.length} results
                  </span>
                </div>

                {filteredTools.length === 0 ? (
                  <div className="text-center py-16 border rounded-2xl bg-white border-sleek-border dark:border-gray-800/80 dark:bg-gray-950 flex flex-col items-center" id="no-search-results">
                    <div className="p-4 rounded-full bg-[#f8fafc] text-[#64748b] mb-3.5 dark:bg-gray-900">
                      <FilterX className="h-8 w-8" />
                    </div>
                    <h4 className="font-display font-bold text-gray-900 dark:text-white text-base">
                      No matching tools found
                    </h4>
                    <p className="text-xs text-slate-500 max-w-xs mt-1 leading-normal mb-4">
                      We couldn't locate any tool matching "{searchQuery}". Double-check spelling or browse category pills.
                    </p>
                    <button
                      onClick={() => {
                        setSearchQuery('');
                        setSelectedCategory('all');
                      }}
                      className="rounded-lg border border-[#e2e8f0] hover:bg-[#f8fafc] dark:border-gray-800 dark:hover:bg-gray-900 text-xs px-4 py-2 font-bold text-[#64748b] dark:text-gray-300 transition"
                    >
                      Reset Filter &amp; Search
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4" id="tools-grid-list">
                    {filteredTools.map((t) => (
                      <div
                        key={t.id}
                        onClick={() => handleSelectTool(t)}
                        className="group relative cursor-pointer border border-[#e2e8f0] bg-white p-4.5 rounded-xl flex flex-col gap-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:shadow-[0_8px_24px_rgba(37,99,235,0.08)] dark:border-gray-800/80 dark:bg-gray-950 dark:hover:border-blue-900/40 active:scale-98 animate-in fade-in zoom-in-95 duration-100"
                        id={`tool-card-${t.id}`}
                      >
                        {/* Badge */}
                        {t.popular && (
                          <span className="absolute top-3.5 right-3.5 inline-flex items-center gap-0.5 rounded-full bg-accent-blue px-2 py-0.5 text-[9px] font-extrabold text-primary dark:bg-blue-950/40 dark:text-blue-400 uppercase tracking-widest leading-none">
                            <Flame className="h-2.5 w-2.5 fill-primary text-primary" />
                            <span>POPULAR</span>
                          </span>
                        )}

                        {/* Icon Circle */}
                        <div className="h-10 w-10 min-w-10 rounded-lg bg-accent-blue text-primary flex items-center justify-center transition-transform duration-200 group-hover:scale-105 dark:bg-blue-950/40 dark:text-blue-400 select-none">
                          {getToolIcon(t.icon, "h-5 w-5")}
                        </div>

                        {/* Title & Desc */}
                        <div className="flex flex-col gap-1 flex-auto">
                          <h4 className="font-display font-bold text-[#0f172a] dark:text-white text-sm sm:text-[15px] leading-snug group-hover:text-primary dark:group-hover:text-blue-400 transition-colors">
                            {t.name}
                          </h4>
                          <p className="text-xs text-[#64748b] dark:text-gray-400 leading-normal limit-lines-2 flex-auto card-desc-truncate">
                            {t.description}
                          </p>
                        </div>

                        {/* Category pill */}
                        <div className="flex items-center justify-between border-t border-[#e2e8f0] dark:border-gray-800 pt-3 mt-1">
                          <span className="text-[9px] font-bold tracking-widest bg-[#f8fafc] text-[#64748b] px-2 py-0.5 rounded-md uppercase dark:bg-gray-900">
                            {t.category === 'dev' ? 'dev' : t.category}
                          </span>
                          <span className="text-[10px] font-bold text-primary dark:text-blue-400 flex items-center gap-0.5 group-hover:translate-x-0.5 transition duration-200">
                            <span>Open Tool</span>
                            <Sparkles className="h-3 w-3" />
                          </span>
                        </div>

                      </div>
                    ))}
                  </div>
                )}
              </section>

              {/* POPULAR TOOLS ROW SECTION */}
              {filteredTools.length > 0 && selectedCategory === 'all' && searchQuery === '' && (
                <section className="border-t border-gray-150 dark:border-gray-900 pt-12 animate-in fade-in duration-300" id="popular-section">
                  <div className="flex items-center gap-2 mb-6.5">
                    <Flame className="h-5 w-5 text-amber-500 fill-amber-500 animate-pulse" />
                    <h3 className="font-display text-base font-extrabold text-gray-850 dark:text-white uppercase tracking-wider">
                      Trending Popular Tools
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {popularTools.slice(0, 3).map((t) => (
                      <div
                        key={t.id}
                        onClick={() => handleSelectTool(t)}
                        className="cursor-pointer border border-gray-150/80 bg-white p-5 rounded-2.5xl flex flex-col gap-3 group transition hover:border-blue-200 dark:border-gray-850 dark:bg-gray-950 dark:hover:border-blue-900/30"
                      >
                        <div className="flex justify-between items-start">
                          <div className="h-9 w-9 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center dark:bg-amber-950/30 dark:text-amber-400">
                            {getToolIcon(t.icon, "h-4.5 w-4.5")}
                          </div>
                          <span className="text-[8px] font-bold tracking-widest text-[#FF8A00] bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full dark:bg-amber-950/20 dark:border-amber-900/20">
                            TRENDING
                          </span>
                        </div>
                        <span className="font-display font-extrabold text-sm text-gray-850 dark:text-white group-hover:text-amber-600 transition">
                          {t.name}
                        </span>
                        <p className="text-xs text-gray-400 leading-relaxed truncate">
                          {t.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Platform Stats Display */}
              <Stats />

            </div>
          ) : (
            /* ISOLATED SUB-PAGE SECTION DISPLAY */
            <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-10">
              {/* Back breadcrumb */}
              <div className="flex items-center animate-in slide-in-from-left-4 duration-300">
                <button
                  onClick={() => {
                    setActiveTab('top');
                    setSelectedTool(null);
                  }}
                  className="inline-flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-primary dark:text-gray-400 dark:hover:text-blue-400 transition cursor-pointer bg-white px-4 py-2.5 rounded-xl border border-sleek-border shadow-xs dark:bg-gray-950 dark:border-gray-850"
                  id="breadcrumb-nav-back"
                >
                  <span>← Back to Home Toolbox</span>
                </button>
              </div>

              {activeTab === 'about' && (
                <div className="animate-in fade-in duration-300" id="about">
                  <About />
                </div>
              )}

              {activeTab === 'faqs' && (
                <div className="animate-in fade-in duration-300" id="faqs">
                  <FAQ />
                </div>
              )}

              {activeTab === 'privacy' && (
                <div className="animate-in fade-in duration-300" id="privacy">
                  <PrivacyPolicy />
                </div>
              )}

              {activeTab === 'newsletter' && (
                <div className="animate-in fade-in duration-300" id="newsletter">
                  <Newsletter />
                </div>
              )}

              {activeTab === 'contact' && (
                <div className="animate-in fade-in duration-300" id="contact">
                  <Contact addNotification={addNotification} />
                </div>
              )}
            </div>
          )}
        </>
      )}

      {/* Structured multi-column Footer component */}
      <Footer
        onSelectTool={(toolId) => {
          const matched = TOOLS_DATA.find(t => t.id === toolId);
          if (matched) {
            handleSelectTool(matched);
            handleSetActiveTab('top');
          }
        }}
        setActiveTab={handleSetActiveTab}
      />

      {/* Floating alert system area */}
      {notifications.length > 0 && (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-full px-4 select-none pointer-events-none" id="notifications-layer">
          {notifications.map((msg) => (
            <Toast key={msg.id} message={msg} onClose={removeNotification} />
          ))}
        </div>
      )}

    </div>
  );
}
