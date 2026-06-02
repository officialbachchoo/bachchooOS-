import React from 'react';
import { Search, Sparkles, CheckCircle, Shield, Settings, Zap, Star } from 'lucide-react';
import { Tool, ToolCategory } from '../types';

interface HeroProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: ToolCategory | 'all';
  setSelectedCategory: (category: ToolCategory | 'all') => void;
  onSelectTool: (tool: Tool) => void;
  filteredTools: Tool[];
}

export default function Hero({
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  onSelectTool,
  filteredTools
}: HeroProps) {
  const [showSuggestions, setShowSuggestions] = React.useState(false);

  const categories: { id: ToolCategory | 'all'; label: string; countId: ToolCategory | null }[] = [
    { id: 'all', label: 'All Utilities', countId: null },
    { id: 'pdf', label: 'PDF Tools', countId: 'pdf' },
    { id: 'image', label: 'Image Tools', countId: 'image' },
    { id: 'text', label: 'Text Tools', countId: 'text' },
    { id: 'dev', label: 'Developer Tools', countId: 'dev' },
  ];

  const handleSuggestionClick = (tool: Tool) => {
    onSelectTool(tool);
    setSearchQuery('');
    setShowSuggestions(false);
  };

  const suggestions = searchQuery.trim() 
    ? filteredTools.slice(0, 5)
    : [];

  return (
    <section className="relative py-20 px-4 md:px-8 overflow-hidden bg-sleek-bg dark:bg-slate-950 transition-colors duration-300" id="top">
      {/* SaaS visual backgrounds */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-7xl h-96 opacity-30 dark:opacity-20 pointer-events-none">
        <div className="absolute top-10 left-10 w-72 h-72 rounded-full bg-blue-400 blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-blue-300 blur-3xl"></div>
      </div>

      <div className="mx-auto max-w-5xl text-center relative z-10 flex flex-col items-center">
        {/* Badge */}
        <div 
          className="inline-flex items-center gap-1.5 rounded-full bg-accent-blue px-3.5 py-1 text-xs font-bold text-primary border border-[#e2e8f0] transition-transform duration-300 hover:scale-102 dark:bg-blue-950/40 dark:text-blue-400 dark:border-blue-900/50 mb-6 uppercase tracking-wider"
          id="hero-badge"
        >
          <Sparkles className="h-3.5 w-3.5 text-primary animate-pulse" />
          <span>⚡ All-in-One Free Online Tools</span>
        </div>

        {/* Headline */}
        <h1 className="font-display text-4.5xl sm:text-6.5xl font-extrabold tracking-tight text-[#0f172a] dark:text-white max-w-3xl leading-none">
          Save Time.<br />
          Everything You Need,<br />
          <span className="bg-gradient-to-r from-primary to-blue-500 bg-clip-text text-transparent">In One Place.</span>
        </h1>

        {/* Subtitle */}
        <p className="mt-5 text-[#64748b] dark:text-gray-400 text-sm sm:text-[17px] max-w-2xl leading-relaxed">
          bachchooOS provides powerful browser-based tools that help students, creators, developers, professionals and businesses complete daily tasks faster.
        </p>

        {/* Ratings */}
        <div className="flex items-center gap-1.5 my-5.5" id="hero-rating">
          <div className="flex items-center text-amber-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-4.5 w-4.5 fill-amber-400 text-amber-400" />
            ))}
          </div>
          <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">
            4.9/5
          </span>
          <span className="text-xs text-gray-400 font-medium">
            (From 12,000+ happy users)
          </span>
        </div>

        {/* Dynamic Search Box */}
        <div className="relative w-full max-w-xl my-4 mx-auto" id="search-box-wrapper">
          <div className="flex items-center rounded-xl border border-[#e2e8f0] bg-white shadow-[0_4px_12px_rgba(0,0,0,0.03)] px-4 dark:border-gray-800 dark:bg-gray-900 dark:shadow-none focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary transition-all duration-200">
            <Search className="h-5 w-5 text-[#64748b] ml-1" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowSuggestions(true);
              }}
              onFocus={() => setShowSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
              placeholder="Search any tool (e.g., PDF compressor, QR generator)..."
              className="w-full bg-transparent py-4 px-3 text-sm focus:outline-hidden text-gray-800 dark:text-gray-200"
              id="main-app-search-input"
            />
          </div>

          {/* Search Suggestions dropdown */}
          {showSuggestions && suggestions.length > 0 && (
            <div className="absolute left-0 right-0 top-full mt-2 z-50 rounded-xl border border-sleek-border bg-white shadow-xl overflow-hidden text-left py-2 dark:border-gray-800 dark:bg-gray-950 animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="px-4 py-1.5 text-[11px] font-bold text-[#64748b] dark:text-gray-500 uppercase tracking-wider">
                Matching Utilities
              </div>
              {suggestions.map((tool) => (
                <button
                  key={tool.id}
                  onClick={() => handleSuggestionClick(tool)}
                  className="w-full flex items-center justify-between px-4 py-3 hover:bg-[#f8fafc] dark:hover:bg-blue-950/20 text-sm text-gray-700 dark:text-gray-200 transition-colors"
                >
                  <div className="flex flex-col flex-1 truncate mr-4">
                    <span className="font-semibold text-[#0f172a] dark:text-white text-sm">{tool.name}</span>
                    <span className="text-xs text-[#64748b] truncate">{tool.description}</span>
                  </div>
                  <span className="text-[10px] font-bold tracking-wider rounded bg-accent-blue text-primary px-2 py-0.5 uppercase dark:bg-blue-950/60 dark:text-blue-400 shrink-0">
                    {tool.category === 'dev' ? 'dev' : tool.category}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Category filtering Pills */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 mt-5 max-w-3xl" id="categories">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-lg text-[13px] font-bold transition-all duration-200 border cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-white text-primary border-[#e2e8f0] shadow-[0_2px_4px_rgba(0,0,0,0.02)] dark:bg-gray-900 dark:border-gray-800 dark:text-blue-400'
                  : 'bg-transparent text-[#64748b] border-transparent hover:text-gray-900 dark:text-gray-400'
              }`}
              id={`filter-pill-${cat.id}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Trust Elements */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-12 w-full max-w-4xl" id="trust-grid">
          {[
            { label: '100% Free Forever', desc: 'No premium paywalls', icon: CheckCircle },
            { label: 'No login required', desc: 'No email or forms setup', icon: Zap },
            { label: 'Privacy Focused', desc: 'Data is kept locally', icon: Shield },
            { label: 'In-browser Execution', desc: 'Fast, secure & client-only', icon: Settings },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div 
                key={idx}
                className="flex items-center gap-3 bg-white dark:bg-gray-950 border border-sleek-border dark:border-gray-800/85 rounded-xl p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(37,99,235,0.04)]"
              >
                <div className="p-2 rounded-lg bg-accent-blue text-primary dark:bg-blue-950 dark:text-blue-400 select-none">
                  <Icon className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h4 className="font-bold text-[#0f172a] dark:text-white text-sm leading-none mb-1">
                    {item.label}
                  </h4>
                  <p className="text-xs text-[#64748b] font-medium leading-tight">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
