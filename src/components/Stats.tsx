import { ShieldCheck, Zap, Heart, Flame } from 'lucide-react';

export default function Stats() {
  const stats = [
    { label: 'Global Active Users', value: '1M+', icon: Heart, color: 'text-rose-500' },
    { label: 'Powerful Browser Tools', value: '20+', icon: Flame, color: 'text-amber-500' },
    { label: 'Completed Safe Tasks', value: '5M+', icon: Zap, color: 'text-blue-500' },
    { label: 'Platform Reliability', value: '99.9%', icon: ShieldCheck, color: 'text-emerald-500' },
  ];

  return (
    <section className="py-12 bg-[#f8fafc] dark:bg-slate-900/30 border-y border-sleek-border dark:border-slate-800" id="stats">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4 lg:gap-8 overflow-hidden">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div 
                key={idx}
                className="group relative flex flex-col items-center justify-center rounded-xl border border-sleek-border bg-white p-6 text-center shadow-[0_2px_8px_rgba(0,0,0,0.01)] transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:shadow-[0_8px_24px_rgba(37,99,235,0.08)] dark:border-gray-800/80 dark:bg-gray-950 dark:hover:border-blue-900/50"
                id={`stat-card-${idx}`}
              >
                <div className="p-2 w-10 h-10 flex items-center justify-center rounded-lg bg-accent-blue text-primary mb-3.5 group-hover:scale-105 transition-transform duration-200 dark:bg-blue-950/40 dark:text-blue-400">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="font-display text-2.5xl font-extrabold tracking-tight text-[#0f172a] dark:text-white sm:text-3.5xl">
                  {stat.value}
                </div>
                <div className="mt-1.5 text-[10px] font-bold text-[#64748b] dark:text-gray-500 uppercase tracking-widest">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
