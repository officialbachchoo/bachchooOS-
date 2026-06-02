import React from 'react';
import { ArrowLeft, LayoutGrid, ChevronRight } from 'lucide-react';
import { Tool, ToolCategory } from '../types';
import { TOOLS_DATA } from '../data/tools';
import PdfTools from './tools/PdfTools';
import ImageTools from './tools/ImageTools';
import TextTools from './tools/TextTools';
import DeveloperTools from './tools/DeveloperTools';

interface ToolWorkspaceProps {
  tool: Tool;
  onClose: () => void;
  onSelectTool: (tool: Tool) => void;
  addNotification: (text: string, type: 'success' | 'error' | 'info') => void;
  triggerConfetti: () => void;
}

export default function ToolWorkspace({
  tool,
  onClose,
  onSelectTool,
  addNotification,
  triggerConfetti
}: ToolWorkspaceProps) {
  // Get other tools in same category for the sidebar selector
  const siblingTools = TOOLS_DATA.filter((t) => t.category === tool.category);

  const getCategoryLabel = (cat: ToolCategory) => {
    switch (cat) {
      case 'pdf': return 'PDF Tools';
      case 'image': return 'Image Tools';
      case 'text': return 'Text Tools';
      case 'dev': return 'Developer Tools';
      default: return '';
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 mt-1.5 animate-in fade-in duration-300" id="tool-focus-workspace">
      
      {/* Breadcrumb / Navigation bar header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-7 bg-white dark:bg-gray-950 p-2.5 rounded-xl border border-sleek-border dark:border-gray-900 shadow-[0_2px_8px_rgba(0,0,0,0.01)]" id="breadcrumb-bar">
        <div className="flex items-center gap-1.5 sm:gap-2.5 text-xs sm:text-sm font-semibold text-gray-500">
          <button
            onClick={onClose}
            className="flex items-center gap-1.5 text-primary hover:text-primary-hover font-bold dark:text-blue-400 bg-accent-blue dark:bg-blue-950/20 px-3.5 py-1.5 rounded-lg active:scale-95 transition"
            id="workspace-back-btn"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Dashboard</span>
          </button>
          <ChevronRight className="h-3.5 w-3.5 text-gray-300" />
          <span className="text-gray-400 dark:text-gray-500 truncate max-w-[120px] sm:max-w-none">
            {getCategoryLabel(tool.category)}
          </span>
          <ChevronRight className="h-3.5 w-3.5 text-gray-300" />
          <span className="text-[#0f172a] dark:text-gray-250 font-bold bg-accent-blue/40 px-2.5 py-1 rounded-md">
            {tool.name}
          </span>
        </div>

        <button
          onClick={onClose}
          className="flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-gray-700 hover:bg-gray-50 dark:hover:bg-gray-900 bg-transparent border border-sleek-border dark:border-gray-800 rounded-lg px-4 py-2"
          id="workspace-close-btn"
        >
          <LayoutGrid className="h-3.5 w-3.5 text-primary" />
          <span>Exit Workspace</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
        
        {/* Workspace Sidebar selector list - allowed jumping between utilities in same group */}
        <aside className="lg:col-span-3 flex flex-col gap-4">
          <div className="bg-white border border-sleek-border rounded-xl p-4 dark:border-gray-850 dark:bg-gray-950 flex flex-col gap-3 shadow-[0_4px_12px_rgba(0,0,0,0.01)]">
            <h4 className="font-display font-bold text-[11px] text-[#64748b] uppercase tracking-wider mb-1 border-b border-[#e2e8f0]/40 p-1 pb-2.5 dark:border-gray-900 dark:text-gray-500">
              {getCategoryLabel(tool.category)} Set
            </h4>
            
            <nav className="flex flex-col gap-1">
              {siblingTools.map((sibling) => (
                <button
                  key={sibling.id}
                  onClick={() => onSelectTool(sibling)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs font-bold transition flex items-center justify-between group cursor-pointer ${
                    sibling.id === tool.id
                      ? 'bg-primary text-white'
                      : 'text-gray-500 hover:bg-[#f8fafc] dark:text-gray-350 dark:hover:bg-gray-900'
                  }`}
                  id={`sibling-nav-${sibling.id}`}
                >
                  <span className="truncate max-w-[85%]">{sibling.name}</span>
                  <ChevronRight className={`h-3.5 w-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all ${
                    sibling.id === tool.id ? 'opacity-100 text-white' : 'text-gray-400'
                  }`} />
                </button>
              ))}
            </nav>
          </div>

          {/* Quick SaaS support block */}
          <div className="bg-linear-to-tr from-primary to-blue-500 text-white rounded-xl p-5 select-none relative overflow-hidden shadow-xs">
            <div className="absolute -right-6 -bottom-6 h-28 w-28 bg-white/5 rounded-full blur-xl"></div>
            <h5 className="font-display font-bold text-sm mb-1.5">100% Secure &amp; Safe</h5>
            <p className="text-[11px] text-blue-100 leading-normal mb-3">
              This terminal runs entirely client-side. No API limits or server tracking databases are introduced.
            </p>
            <div className="text-[10px] font-bold uppercase tracking-wider bg-white/10 px-2.5 py-1 rounded-sm inline-block">
              SANDBOX IS SECURE
            </div>
          </div>
        </aside>

        {/* Workspace Active Tool container */}
        <main className="lg:col-span-9 bg-white border border-sleek-border rounded-xl p-5 sm:p-7 dark:border-gray-850 dark:bg-gray-950 shadow-[0_4px_12px_rgba(0,0,0,0.01)] relative">
          {tool.category === 'pdf' && (
            <PdfTools tool={tool} addNotification={addNotification} triggerConfetti={triggerConfetti} />
          )}
          {tool.category === 'image' && (
            <ImageTools tool={tool} addNotification={addNotification} triggerConfetti={triggerConfetti} />
          )}
          {tool.category === 'text' && (
            <TextTools tool={tool} addNotification={addNotification} triggerConfetti={triggerConfetti} />
          )}
          {tool.category === 'dev' && (
            <DeveloperTools tool={tool} addNotification={addNotification} triggerConfetti={triggerConfetti} />
          )}
        </main>

      </div>
    </div>
  );
}
