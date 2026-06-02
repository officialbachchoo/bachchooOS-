import React from 'react';
import { Shield, Eye, Lock, Cookie, Server, CheckCircle2, ShieldCheck, Mail } from 'lucide-react';

export default function PrivacyPolicy() {
  return (
    <section 
      id="privacy" 
      className="scroll-mt-16 py-16 border-t border-gray-150 bg-slate-50/20 dark:bg-slate-900/10 dark:border-gray-900/60 transition-colors duration-300"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        
        {/* Header Block */}
        <div className="text-center mb-12" id="privacy-heading-area">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 dark:bg-blue-950/45 px-3.5 py-1 text-[11px] font-bold text-primary dark:text-blue-400 mb-4 uppercase tracking-widest border border-blue-100/30">
            <Shield className="h-3.5 w-3.5 animate-pulse" />
            <span>Privacy Policy</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            Privacy Policy
          </h2>
          <p className="mt-2 text-xs text-[#64748b] dark:text-gray-400 font-mono">
            Last Updated: June 2026
          </p>
          <p className="mt-4 text-sm text-gray-550 dark:text-gray-400 leading-relaxed max-w-2.5xl mx-auto">
            Welcome to <strong>bachchooOS</strong>. Your privacy is important to us. This Privacy Policy explains how we collect, use, and protect your information when you use our website and services.
          </p>
        </div>

        {/* Content Box */}
        <div 
          className="border border-gray-150/80 bg-white dark:bg-slate-950 dark:border-gray-850 p-6 sm:p-10 rounded-2.5xl shadow-xs space-y-8"
          id="privacy-legal-content"
        >
          
          {/* 1. Information We Collect */}
          <div className="space-y-3.5">
            <h3 className="font-display text-base font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-blue-50 dark:bg-blue-950/40 text-primary dark:text-blue-400 font-mono text-xs font-bold shrink-0">1</span>
              <span>Information We Collect</span>
            </h3>
            <p className="text-xs sm:text-sm text-gray-505 dark:text-gray-400 leading-relaxed pl-8">
              Most tools on bachchooOS operate directly within your browser.
            </p>
            <div className="pl-8 space-y-2">
              <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">We may collect:</span>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-505 dark:text-gray-400">
                <li className="flex items-center gap-2 bg-slate-50 dark:bg-gray-900/40 p-2.5 rounded-lg border border-gray-100 dark:border-gray-900">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                  <span>Basic website analytics</span>
                </li>
                <li className="flex items-center gap-2 bg-slate-50 dark:bg-gray-900/40 p-2.5 rounded-lg border border-gray-100 dark:border-gray-900">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                  <span>Browser and device information</span>
                </li>
                <li className="flex items-center gap-2 bg-slate-50 dark:bg-gray-900/40 p-2.5 rounded-lg border border-gray-100 dark:border-gray-900">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                  <span>Pages visited</span>
                </li>
                <li className="flex items-center gap-2 bg-slate-50 dark:bg-gray-900/40 p-2.5 rounded-lg border border-gray-100 dark:border-gray-900">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                  <span>Anonymous usage statistics</span>
                </li>
                <li className="flex items-center gap-2 bg-slate-50 dark:bg-gray-900/40 p-2.5 rounded-lg border border-gray-100 dark:border-gray-900 sm:col-span-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                  <span>Error and performance reports</span>
                </li>
              </ul>
            </div>
            <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400 leading-relaxed pl-8 pt-1">
              • We do not sell your personal information.
            </p>
          </div>

          {/* 2. File Processing */}
          <div className="space-y-3.5 border-t border-gray-100 dark:border-gray-900 pt-6">
            <h3 className="font-display text-base font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-blue-50 dark:bg-blue-950/40 text-primary dark:text-blue-400 font-mono text-xs font-bold shrink-0">2</span>
              <span>File Processing</span>
            </h3>
            <p className="text-xs sm:text-sm text-gray-550 dark:text-gray-400 leading-relaxed pl-8">
              Many tools allow users to upload files for processing.
            </p>
            <div className="pl-8 space-y-2">
              <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">Whenever possible:</span>
              <ul className="space-y-2 text-xs text-gray-505 dark:text-gray-400">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>Files are processed locally in your browser</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>Files are not permanently stored on our servers</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>Uploaded content is automatically removed after processing</span>
                </li>
              </ul>
            </div>
            <p className="text-xs text-gray-400 dark:text-gray-500 italic pl-8 pt-1">
              Users remain responsible for the files they upload.
            </p>
          </div>

          {/* 3. Cookies */}
          <div className="space-y-3.5 border-t border-gray-100 dark:border-gray-900 pt-6">
            <h3 className="font-display text-base font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-blue-50 dark:bg-blue-950/40 text-primary dark:text-blue-400 font-mono text-xs font-bold shrink-0">3</span>
              <span>Cookies</span>
            </h3>
            <p className="text-xs sm:text-sm text-gray-550 dark:text-gray-400 leading-relaxed pl-8">
              We may use cookies and similar technologies to:
            </p>
            <ul className="pl-8 space-y-2 text-xs text-gray-505 dark:text-gray-400">
              <li className="flex items-center gap-2">
                <div className="h-1 w-2 bg-blue-500 rounded-xs shrink-0" />
                <span>Improve website functionality</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="h-1 w-2 bg-blue-500 rounded-xs shrink-0" />
                <span>Remember user preferences</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="h-1 w-2 bg-blue-500 rounded-xs shrink-0" />
                <span>Analyze website traffic</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="h-1 w-2 bg-blue-500 rounded-xs shrink-0" />
                <span>Enhance user experience</span>
              </li>
            </ul>
            <p className="text-xs text-slate-400 dark:text-slate-500 pl-8 pt-1">
              You can disable cookies through your browser settings.
            </p>
          </div>

          {/* 4. How We Use Information */}
          <div className="space-y-3.5 border-t border-gray-100 dark:border-gray-900 pt-6">
            <h3 className="font-display text-base font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-blue-50 dark:bg-blue-950/40 text-primary dark:text-blue-400 font-mono text-xs font-bold shrink-0">4</span>
              <span>How We Use Information</span>
            </h3>
            <p className="text-xs sm:text-sm text-gray-550 dark:text-gray-400 leading-relaxed pl-8">
              Information collected may be used to:
            </p>
            <ul className="pl-8 space-y-1.5 text-xs text-gray-505 dark:text-gray-405">
              <li>• Improve website performance</li>
              <li>• Maintain security</li>
              <li>• Fix technical issues</li>
              <li>• Analyze usage trends</li>
              <li>• Enhance user experience</li>
            </ul>
          </div>

          {/* 5. Third-Party Services */}
          <div className="space-y-3.5 border-t border-gray-100 dark:border-gray-900 pt-6">
            <h3 className="font-display text-base font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-blue-50 dark:bg-blue-950/40 text-primary dark:text-blue-400 font-mono text-xs font-bold shrink-0">5</span>
              <span>Third-Party Services</span>
            </h3>
            <p className="text-xs sm:text-sm text-gray-550 dark:text-gray-400 leading-relaxed pl-8">
              We may use trusted third-party services for:
            </p>
            <ul className="pl-8 space-y-1.5 text-xs text-gray-505 dark:text-gray-405">
              <li>• Website hosting</li>
              <li>• Analytics</li>
              <li>• Performance monitoring</li>
              <li>• Security protection</li>
            </ul>
            <p className="text-xs text-[#64748b] dark:text-gray-500 pl-8 pt-1 leading-normal">
              These services may collect information according to their own privacy policies.
            </p>
          </div>

          {/* 6. Data Security */}
          <div className="space-y-3.5 border-t border-gray-100 dark:border-gray-900 pt-6">
            <h3 className="font-display text-base font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-blue-50 dark:bg-blue-950/40 text-primary dark:text-blue-400 font-mono text-xs font-bold shrink-0">6</span>
              <span>Data Security</span>
            </h3>
            <p className="text-xs sm:text-sm text-gray-555 dark:text-gray-400 leading-relaxed pl-8">
              We implement reasonable security measures to protect user information and maintain platform integrity. However, no method of online transmission or storage is completely secure.
            </p>
          </div>

          {/* 7. Children's Privacy */}
          <div className="space-y-3.5 border-t border-gray-100 dark:border-gray-900 pt-6">
            <h3 className="font-display text-base font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-blue-50 dark:bg-blue-950/40 text-primary dark:text-blue-400 font-mono text-xs font-bold shrink-0">7</span>
              <span>Children's Privacy</span>
            </h3>
            <p className="text-xs sm:text-sm text-gray-555 dark:text-gray-400 leading-relaxed pl-8">
              bachchooOS does not knowingly collect personal information from children under applicable legal age requirements. If such information is discovered, appropriate action will be taken.
            </p>
          </div>

          {/* 8. External Links */}
          <div className="space-y-3.5 border-t border-gray-100 dark:border-gray-900 pt-6">
            <h3 className="font-display text-base font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-blue-50 dark:bg-blue-950/40 text-primary dark:text-blue-400 font-mono text-xs font-bold shrink-0">8</span>
              <span>External Links</span>
            </h3>
            <p className="text-xs sm:text-sm text-gray-555 dark:text-gray-400 leading-relaxed pl-8">
              Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of those websites.
            </p>
          </div>

          {/* 9. Changes to This Policy */}
          <div className="space-y-3.5 border-t border-gray-100 dark:border-gray-900 pt-6">
            <h3 className="font-display text-base font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-blue-50 dark:bg-blue-950/40 text-primary dark:text-blue-400 font-mono text-xs font-bold shrink-0">9</span>
              <span>Changes to This Policy</span>
            </h3>
            <p className="text-xs sm:text-sm text-gray-555 dark:text-gray-400 leading-relaxed pl-8">
              We may update this Privacy Policy at any time. Updates will be posted on this page along with the revised date.
            </p>
          </div>

          {/* 10. Contact Us */}
          <div className="space-y-3.5 border-t border-gray-100 dark:border-gray-900 pt-6">
            <h3 className="font-display text-base font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-blue-50 dark:bg-blue-950/40 text-primary dark:text-blue-400 font-mono text-xs font-bold shrink-0">10</span>
              <span>Contact Us</span>
            </h3>
            <p className="text-xs sm:text-sm text-gray-555 dark:text-gray-400 leading-relaxed pl-8">
              If you have questions regarding this Privacy Policy, please contact us through our{' '}
              <a 
                href="#contact" 
                className="font-bold text-primary dark:text-blue-450 hover:underline inline-flex items-center gap-0.5"
              >
                Contact page
              </a>
              .
            </p>
          </div>

          {/* Subtle footer accent motto */}
          <div className="pt-8 border-t border-gray-100 dark:border-gray-900 text-center space-y-1">
            <span className="font-display text-[15px] font-extrabold text-gray-900 dark:text-white block">
              bachchoo<span className="text-primary dark:text-blue-400">OS</span>
            </span>
            <p className="text-xs font-bold text-slate-450 dark:text-gray-500 uppercase tracking-widest">
              Save Time. Everything You Need, In One Place.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
