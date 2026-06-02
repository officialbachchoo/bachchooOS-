import React from 'react';
import { Send, Bell, CheckCircle2 } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = React.useState('');
  const [success, setSuccess] = React.useState(false);
  const [error, setError] = React.useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError('Please entering a valid email address.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please entering a valid format (e.g. name@domain.com).');
      return;
    }
    setError('');
    setSuccess(true);
    setEmail('');
  };

  return (
    <section className="py-16 bg-linear-to-br from-primary to-blue-600 rounded-xl mx-4 sm:mx-8 px-6 sm:px-12 relative overflow-hidden shadow-xl shadow-primary/10 mb-12" id="newsletter">
      {/* Decorative ambient blobs */}
      <div className="absolute -top-12 -right-12 h-64 w-64 rounded-full bg-white/5 blur-3xl"></div>
      <div className="absolute -bottom-16 -left-16 h-72 w-72 rounded-full bg-blue-300/10 blur-3xl"></div>

      <div className="relative z-10 grid gap-8 lg:grid-cols-2 lg:items-center max-w-6xl mx-auto">
        <div id="newsletter-text-container">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold text-white mb-4 uppercase tracking-wider">
            <Bell className="h-3.5 w-3.5" />
            <span>Stay Updated</span>
          </div>
          <h2 className="font-display text-2.5xl font-extrabold tracking-tight text-white sm:text-3.5xl">
            Never miss a new offline tool
          </h2>
          <p className="mt-3 text-blue-100 max-w-lg text-sm sm:text-base leading-relaxed">
            We regularly deploy ultra-fast browser tools based on community feedback. Sign up to get product updates and cool release announcements instantly.
          </p>
        </div>

        <div>
          {success ? (
            <div className="rounded-xl bg-white/10 p-6 text-center text-white backdrop-blur-xs border border-white/15 animate-in zoom-in-95 duration-300">
              <div className="flex justify-center mb-3">
                <CheckCircle2 className="h-9 w-9 text-emerald-400" />
              </div>
              <h3 className="font-display text-lg font-bold">Successfully Subscribed!</h3>
              <p className="mt-1 text-sm text-blue-100">
                You will be notified about upcoming tool releases. Welcome to bachchooOS!
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="space-y-3">
              <div className="flex flex-col sm:flex-row gap-2.5">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Enter your professional email"
                  className="w-full flex-auto rounded-lg bg-white/10 px-4 py-3 text-white placeholder-blue-100 border border-white/10 focus:outline-hidden focus:ring-2 focus:ring-white focus:border-transparent text-sm"
                  id="newsletter-email-input"
                />
                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 rounded-lg bg-white text-primary px-6 py-3 font-bold text-sm transition-all hover:bg-accent-blue active:scale-95 shadow-md shadow-black/5 cursor-pointer shrink-0"
                  id="newsletter-submit-btn"
                >
                  <span>Subscribe</span>
                  <Send className="h-4 w-4 text-primary" />
                </button>
              </div>
              {error && (
                <p className="text-xs font-semibold text-rose-200 ml-1">
                  {error}
                </p>
              )}
              <p className="text-[11px] text-blue-100/70 ml-1">
                We value your privacy. No spam. Unsubscribe at any time.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
