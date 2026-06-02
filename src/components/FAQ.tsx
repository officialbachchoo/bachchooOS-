import React from 'react';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { FAQ_DATA } from '../data/tools';

export default function FAQ() {
  const [openIdx, setOpenIdx] = React.useState<number | null>(0);

  const toggleFAQ = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section className="py-20" id="faqs">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-14" id="faq-heading-container">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-accent-blue px-3.5 py-1 text-[11px] font-bold text-primary border border-sleek-border dark:bg-blue-950/40 dark:text-blue-400 mb-4.5 uppercase tracking-wider">
            <HelpCircle className="h-3.5 w-3.5" />
            <span>Got Questions?</span>
          </div>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#0f172a] dark:text-white sm:text-4.5xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-3.5 text-[#64748b] dark:text-gray-400 text-sm sm:text-base leading-relaxed">
            Have questions about how our browser toolkit works? We have answers. Learn how bachchooOS processes file conversions and compression locally and safely.
          </p>
        </div>

        {/* Collapsible Questions */}
        <div className="space-y-3.5">
          {FAQ_DATA.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className={`overflow-hidden rounded-xl border transition-all duration-200 ${
                  isOpen
                    ? 'border-primary bg-white shadow-[0_8px_24px_rgba(37,99,235,0.04)] dark:border-blue-900/40 dark:bg-blue-950/5'
                    : 'border-sleek-border bg-white hover:border-[#cbd5e1] dark:border-gray-800/80 dark:bg-gray-950 dark:hover:border-gray-700'
                }`}
                id={`faq-item-${idx}`}
              >
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="flex w-full items-center justify-between px-6 py-5 text-left text-sm sm:text-base font-bold text-[#0f172a] dark:text-white"
                >
                  <span>{faq.question}</span>
                  <span className="ml-4 flex h-6.5 w-6.5 items-center justify-center rounded-md bg-[#f8fafc] text-gray-400 dark:bg-gray-900">
                    {isOpen ? (
                      <ChevronUp className="h-4 w-4 text-primary" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </span>
                </button>
                <div
                  className={`transition-all duration-300 ease-in-out ${
                    isOpen ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="border-t border-[#f1f5f9] px-6 py-5 text-xs sm:text-sm text-[#64748b] dark:border-gray-800/40 dark:text-gray-400 leading-relaxed">
                    {faq.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
