import React from 'react';
import { Sparkles, Sun, Moon, Laptop, Menu, X, ArrowRight } from 'lucide-react';

interface HeaderProps {
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onGetStarted: () => void;
  userEmail?: string;
}

export default function Header({
  darkMode,
  setDarkMode,
  activeTab,
  setActiveTab,
  onGetStarted,
  userEmail
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navItems = [
    { id: 'top', label: 'Home' },
    { id: 'tools', label: 'All Tools' },
    { id: 'categories', label: 'Categories' },
    { id: 'faqs', label: 'About Us' },
    { id: 'contact', label: 'Contact Us' }
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    
    // Smooth scroll to element
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full transition-colors duration-300 border-b border-sleek-border bg-white/80 dark:bg-slate-900/85 dark:border-gray-800 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <div 
          onClick={() => handleNavClick('top')} 
          className="flex cursor-pointer items-center gap-2.5 transition-transform duration-200 active:scale-95"
          id="hdr-logo-container"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-linear-to-tr from-primary to-blue-500 shadow-md shadow-primary/20">
            <span className="font-display text-lg font-bold text-white">b</span>
          </div>
          <div className="flex flex-col">
            <span className="font-display text-lg font-extrabold tracking-tight text-[#0f172a] dark:text-white">
              bachchoo<span className="text-primary dark:text-blue-400">OS</span>
            </span>
            <span className="text-[9px] font-bold tracking-widest uppercase text-gray-400 dark:text-gray-500">
              toolkit v1.0
            </span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-all duration-200 ${
                activeTab === item.id
                  ? 'bg-accent-blue text-primary dark:bg-blue-950/40 dark:text-blue-400'
                  : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800/50 hover:text-gray-950 dark:hover:text-white'
              }`}
              id={`nav-item-${item.id}`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          {userEmail && (
            <span className="hidden lg:inline text-xs font-mono text-gray-400 border border-sleek-border dark:border-gray-800 rounded-md px-2 py-1">
              {userEmail}
            </span>
          )}

          {/* Theme Switcher Button */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-sleek-border bg-white text-gray-700 shadow-xs transition-all hover:bg-gray-50 hover:text-primary dark:border-gray-800 dark:bg-gray-950 dark:text-gray-350 dark:hover:bg-gray-900 dark:hover:text-blue-400"
            aria-label="Toggle theme"
            id="theme-toggler-btn"
          >
            {darkMode ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
          </button>

          {/* CTA Link Button */}
          <button
            onClick={onGetStarted}
            className="hidden sm:flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-bold text-white shadow-xs transition-all hover:bg-primary-hover active:scale-95"
            id="cta-get-started"
          >
            <span>Get Started</span>
            <ArrowRight className="h-4 w-4" />
          </button>

          {/* Mobile Menu Icon */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex md:hidden h-9 w-9 items-center justify-center rounded-xl border border-sleek-border bg-white text-gray-700 transition-all dark:border-gray-800 dark:bg-gray-950 dark:text-gray-300"
            aria-label="Toggle menu"
            id="mobile-menu-btn"
          >
            {mobileMenuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Flyout */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-sleek-border bg-white/95 px-4 pt-2 pb-6 shadow-lg dark:border-gray-800 dark:bg-gray-950/98 animate-in fade-in slide-in-from-top duration-200">
          <div className="flex flex-col gap-1.5">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`flex w-full items-center px-4 py-2.5 rounded-xl text-base font-semibold transition-all ${
                  activeTab === item.id
                    ? 'bg-accent-blue text-primary dark:bg-blue-950/30 dark:text-blue-400'
                    : 'text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-900'
                }`}
                id={`mobile-nav-${item.id}`}
              >
                {item.label}
              </button>
            ))}
            <div className="mt-4 border-t border-sleek-border pt-4 dark:border-gray-850">
              <button
                onClick={() => {
                  onGetStarted();
                  setMobileMenuOpen(false);
                }}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 text-base font-semibold text-white shadow-xs hover:bg-primary-hover"
                id="mobile-cta"
              >
                <span>Get Started</span>
                <ArrowRight className="h-4.5 w-4.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
