import React from 'react';
import { Sparkles, Compass, Shield, Zap, UserCheck, CheckCircle2, Award } from 'lucide-react';

export default function About() {
  return (
    <section 
      id="about" 
      className="scroll-mt-16 py-20 border-t border-gray-150 bg-slate-50/40 dark:bg-slate-900/10 dark:border-gray-900/60 transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" id="about-heading-area">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 dark:bg-blue-950/45 px-3.5 py-1 text-[11px] font-bold text-primary dark:text-blue-400 mb-4 uppercase tracking-widest border border-blue-100/30">
            <Compass className="h-3.5 w-3.5" />
            <span>Discover bachchooOS</span>
          </div>
          <h2 className="font-display text-3.5xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-4.5xl">
            Welcome to <span className="text-primary dark:text-blue-400">bachchooOS</span>
          </h2>
          <p className="mt-4 text-gray-500 dark:text-gray-400 text-sm sm:text-base leading-relaxed">
            At bachchooOS, our mission is simple: to save your time and simplify your daily digital tasks.
          </p>
        </div>

        {/* Main Content Layout - Bento Grid style */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Big Vision Block */}
          <div className="lg:col-span-5 space-y-6" id="about-vision-block">
            <div className="border border-gray-150/80 bg-white dark:bg-slate-950 dark:border-gray-800 p-6 sm:p-8 rounded-2.5xl space-y-5 shadow-xs">
              <h3 className="font-display text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-amber-500" />
                <span>Our Vision</span>
              </h3>
              <p className="text-xs sm:text-sm text-gray-505 dark:text-gray-405 leading-relaxed">
                To become one of the most trusted all-in-one productivity platforms by providing simple, powerful, and free tools that help millions of users worldwide.
              </p>
              
              <div className="pt-4 border-t border-gray-100 dark:border-gray-900">
                <blockquote className="font-display font-medium text-xs sm:text-sm text-slate-500 dark:text-slate-450 italic leading-relaxed">
                  "In today's digital world, people waste valuable time switching between multiple websites for simple tasks. bachchooOS brings everything together in one place, making productivity easier, faster, and more efficient."
                </blockquote>
              </div>
            </div>

            {/* Accent Callout Hero Block */}
            <div className="flex flex-col justify-between p-6 sm:p-8 rounded-2.5xl bg-gradient-to-br from-primary to-blue-600 text-white shadow-md shadow-primary/15 relative overflow-hidden">
              <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none select-none translate-x-4 translate-y-4">
                <div className="h-44 w-44 rounded-full border-4 border-white" />
              </div>
              <div className="space-y-4 z-10">
                <span className="text-[10px] uppercase tracking-widest font-bold bg-white/20 px-2.5 py-0.5 rounded-full inline-block">
                  Brand Motto
                </span>
                <p className="font-display font-extrabold text-[#f1f5f9] text-base sm:text-lg leading-snug">
                  "Save Time. Everything You Need, In One Place."
                </p>
                <div className="pt-1.5 flex items-center gap-2 text-[11px] text-blue-100">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Your absolute productivity companion.</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Detailed Values & Bullet lists */}
          <div className="lg:col-span-7 space-y-6" id="about-details-block">
            {/* Mission Statement */}
            <div className="border border-gray-150/80 bg-white dark:bg-slate-950 dark:border-gray-800 p-6 sm:p-8 rounded-2.5xl space-y-4 shadow-xs">
              <h3 className="font-display text-base font-bold text-gray-900 dark:text-white uppercase tracking-wider">
                Who We Serve
              </h3>
              <p className="text-xs sm:text-sm text-gray-505 dark:text-gray-400 leading-relaxed">
                We believe useful online tools should be fast, accessible, and free for everyone. Whether you're a student, creator, developer, freelancer, professional, or business owner, bachchooOS provides a growing collection of browser-based tools designed to help you work smarter.
              </p>
            </div>

            {/* Product Core Principles */}
            <div className="border border-gray-150/80 bg-white dark:bg-slate-950 dark:border-gray-850 p-6 sm:p-8 rounded-2.5xl space-y-5 shadow-xs">
              <h3 className="font-display text-sm font-extrabold uppercase tracking-widest text-[#FF8A00] flex items-center gap-1.5">
                <Zap className="h-4 w-4" />
                <span>Built to Be Standard-Setting</span>
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex gap-3">
                  <div className="h-7 w-7 rounded-lg bg-blue-50 dark:bg-blue-950/40 text-primary dark:text-blue-400 shrink-0 flex items-center justify-center font-bold text-xs">
                    1
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-gray-850 dark:text-white">Fast and easy to use</h4>
                    <p className="text-[11px] text-gray-400 mt-0.5 leading-snug">Zero delay, optimized single-click executions.</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="h-7 w-7 rounded-lg bg-blue-50 dark:bg-blue-950/40 text-primary dark:text-blue-400 shrink-0 flex items-center justify-center font-bold text-xs">
                    2
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-gray-850 dark:text-white">Completely free</h4>
                    <p className="text-[11px] text-gray-400 mt-0.5 leading-snug">Permanent free access to pro grade actions.</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="h-7 w-7 rounded-lg bg-blue-50 dark:bg-blue-950/40 text-primary dark:text-blue-400 shrink-0 flex items-center justify-center font-bold text-xs">
                    3
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-gray-850 dark:text-white">Accessible from any device</h4>
                    <p className="text-[11px] text-gray-400 mt-0.5 leading-snug">Adaptive on mobile, desktop, tablets.</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="h-7 w-7 rounded-lg bg-blue-50 dark:bg-blue-950/40 text-primary dark:text-blue-400 shrink-0 flex items-center justify-center font-bold text-xs">
                    4
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-gray-850 dark:text-white">Privacy-focused</h4>
                    <p className="text-[11px] text-gray-400 mt-0.5 leading-snug">Files are processed in local secure memory.</p>
                  </div>
                </div>

                <div className="flex gap-3 sm:col-span-2">
                  <div className="h-7 w-7 rounded-lg bg-blue-50 dark:bg-blue-950/40 text-primary dark:text-blue-400 shrink-0 flex items-center justify-center font-bold text-xs">
                    5
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-gray-850 dark:text-white">No unnecessary sign-ups</h4>
                    <p className="text-[11px] text-gray-400 mt-0.5 leading-snug">Jump straight in. None of your logs are tracked or registered.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Our Promise Section */}
            <div className="border border-emerald-100 bg-emerald-50/5 dark:bg-slate-950 dark:border-emerald-900/30 p-6 sm:p-8 rounded-2.5xl space-y-4 shadow-xs">
              <h3 className="font-display text-sm font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest flex items-center gap-1.5">
                <Award className="h-4.5 w-4.5" />
                <span>Our Uncompromised Promises</span>
              </h3>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="p-3.5 rounded-xl bg-white dark:bg-gray-900/40 border border-emerald-100/50 dark:border-emerald-900/20 text-center">
                  <div className="font-display font-extrabold text-xs text-gray-900 dark:text-white">100% Free Tools</div>
                  <div className="text-[10px] text-slate-400 mt-1">No surprise payment request</div>
                </div>
                <div className="p-3.5 rounded-xl bg-white dark:bg-gray-900/40 border border-emerald-100/50 dark:border-emerald-900/20 text-center">
                  <div className="font-display font-extrabold text-xs text-gray-900 dark:text-white">No Setup</div>
                  <div className="text-[10px] text-slate-400 mt-1">Ready right out of the box</div>
                </div>
                <div className="p-3.5 rounded-xl bg-white dark:bg-gray-900/40 border border-emerald-100/50 dark:border-emerald-900/20 text-center">
                  <div className="font-display font-extrabold text-xs text-gray-900 dark:text-white">Fast Speeds</div>
                  <div className="text-[10px] text-slate-400 mt-1">Zero backend queues</div>
                </div>
                <div className="p-3.5 rounded-xl bg-white dark:bg-gray-900/40 border border-emerald-100/50 dark:border-emerald-900/20 text-center col-span-2 sm:col-span-1.5">
                  <div className="font-display font-extrabold text-xs text-gray-900 dark:text-white">User Privacy First</div>
                  <div className="text-[10px] text-slate-400 mt-1">Your data belongs to you</div>
                </div>
                <div className="p-3.5 rounded-xl bg-white dark:bg-gray-900/40 border border-emerald-100/50 dark:border-emerald-900/20 text-center col-span-2 sm:col-span-1.5">
                  <div className="font-display font-extrabold text-xs text-gray-900 dark:text-white">Active Updates</div>
                  <div className="text-[10px] text-slate-400 mt-1">Continuous improvements</div>
                </div>
              </div>
              
              <div className="pt-2 text-center">
                <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                  Thank you for choosing bachchooOS. Stay productive! 🚀
                </span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
