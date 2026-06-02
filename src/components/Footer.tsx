import React from 'react';
import { Instagram, Twitter, Linkedin, Facebook, Heart, ExternalLink } from 'lucide-react';
import Logo from './Logo';

interface FooterProps {
  onSelectTool: (toolId: string) => void;
  setActiveTab: (tab: string) => void;
}

export default function Footer({ onSelectTool, setActiveTab }: FooterProps) {
  const handleNavClick = (id: string) => {
    setActiveTab(id);
    // Smooth scroll to element, with safety delay for dynamic page mount
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 60);
  };

  return (
    <footer className="bg-[#f8fafc] border-t border-sleek-border dark:bg-[#0f172a] dark:border-gray-900/60 pt-16 pb-12 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand/About */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2.5">
              <Logo className="h-9 w-9" />
              <span className="font-display text-lg font-extrabold text-[#0f172a] dark:text-white">
                bachchoo<span className="text-primary dark:text-blue-400">OS</span>
              </span>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed max-w-sm">
              Your complete toolkit for everyday tasks. Fast, safe, and free offline tools that run direct in your browser. No sign-ups or server uploads required.
            </p>
            {/* Social media */}
            <div className="flex items-center gap-3.5 mt-2">
              <a 
                href="https://instagram.com/bachchooos" 
                target="_blank" 
                rel="noreferrer" 
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-white border border-gray-200 text-gray-500 hover:text-rose-500 hover:border-rose-100 shadow-xs dark:bg-gray-900 dark:border-gray-800 dark:text-gray-400 dark:hover:text-rose-400"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a 
                href="#twitter" 
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-white border border-gray-200 text-gray-500 hover:text-sky-500 hover:border-sky-100 shadow-xs dark:bg-gray-900 dark:border-gray-800 dark:text-gray-400 dark:hover:text-sky-400"
                aria-label="Twitter X"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a 
                href="#linkedin" 
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-white border border-gray-200 text-gray-500 hover:text-blue-600 hover:border-blue-100 shadow-xs dark:bg-gray-900 dark:border-gray-800 dark:text-gray-400 dark:hover:text-blue-400"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a 
                href="#facebook" 
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-white border border-gray-200 text-gray-500 hover:text-blue-800 hover:border-blue-100 shadow-xs dark:bg-gray-900 dark:border-gray-800 dark:text-gray-400 dark:hover:text-blue-500"
                aria-label="Facebook"
              >
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-bold tracking-wider text-[#64748b] dark:text-gray-500 uppercase mb-4.5">
              Quick Links
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <button onClick={() => handleNavClick('top')} className="text-gray-500 dark:text-gray-400 hover:text-primary transition font-semibold">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('tools')} className="text-gray-500 dark:text-gray-400 hover:text-primary transition font-semibold">
                  All Tools
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('categories')} className="text-gray-500 dark:text-gray-400 hover:text-primary transition font-semibold">
                  Categories
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('about')} className="text-gray-500 dark:text-gray-400 hover:text-primary transition font-semibold">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('faqs')} className="text-gray-500 dark:text-gray-400 hover:text-primary transition font-semibold">
                  FAQs
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('newsletter')} className="text-gray-500 dark:text-gray-400 hover:text-primary transition font-semibold">
                  Newsletter
                </button>
              </li>
            </ul>
          </div>

          {/* Popular Tools */}
          <div>
            <h3 className="text-xs font-bold tracking-wider text-[#64748b] dark:text-gray-500 uppercase mb-4.5">
              Popular Tools
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <button onClick={() => onSelectTool('pdf-compressor')} className="text-gray-500 dark:text-gray-400 hover:text-primary transition font-semibold text-left">
                  PDF Compressor
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTool('image-compressor')} className="text-gray-500 dark:text-gray-400 hover:text-primary transition font-semibold text-left">
                  Image Compressor
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTool('password-generator')} className="text-gray-500 dark:text-gray-400 hover:text-primary transition font-semibold text-left">
                  Password Generator
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTool('qr-generator')} className="text-gray-500 dark:text-gray-400 hover:text-primary transition font-semibold text-left">
                  QR Code Generator
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTool('json-formatter')} className="text-gray-500 dark:text-gray-400 hover:text-primary transition font-semibold text-left">
                  JSON Formatter
                </button>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-xs font-bold tracking-wider text-[#64748b] dark:text-gray-500 uppercase mb-4.5">
              Resources
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <button onClick={() => handleNavClick('faqs')} className="text-gray-500 dark:text-gray-400 hover:text-primary transition font-semibold text-left">
                  Sitemap &amp; Blog
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('faqs')} className="text-gray-500 dark:text-gray-400 hover:text-primary transition font-semibold text-left">
                  FAQs &amp; Help Desk
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('faqs')} className="text-gray-500 dark:text-gray-400 hover:text-primary transition-colors font-semibold text-left">
                  Technical Support
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('privacy')} className="text-gray-500 dark:text-gray-400 hover:text-primary transition font-semibold text-left cursor-pointer">
                  Privacy Policy
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-sleek-border dark:border-gray-900/60 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-semibold text-gray-400 dark:text-gray-500">
          <div className="flex items-center gap-1.5 flex-wrap justify-center text-center">
            <span>© 2026 bachchooOS. All Rights Reserved.</span>
            <span className="hidden sm:inline">•</span>
            <span className="flex items-center gap-1">
              Made with <Heart className="h-3 w-3 text-rose-500 fill-rose-500" /> by bachchooos
            </span>
          </div>

          <div className="flex items-center gap-4.5">
            <span className="text-slate-500">Instagram: <a href="https://instagram.com/bachchooos" target="_blank" rel="noreferrer" className="text-primary dark:text-blue-400 font-bold hover:underline">@bachchooOS</a></span>
          </div>
        </div>
      </div>
    </footer>
  );
}
