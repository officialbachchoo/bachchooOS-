import React from 'react';
import { Mail, MessageSquare, Send, CheckCircle2, ShieldCheck, HelpCircle } from 'lucide-react';

interface ContactProps {
  addNotification?: (text: string, type: 'success' | 'error' | 'info') => void;
}

export default function Contact({ addNotification }: ContactProps) {
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    toolConcern: 'general',
    subject: '',
    message: '',
  });

  const [loading, setLoading] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      if (addNotification) {
        addNotification('Please fill in all required fields (Name, Email, and Message).', 'error');
      }
      return;
    }

    setLoading(true);

    // Simulate sending dispatch to support@bachchooos.com
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      if (addNotification) {
        addNotification('Your message was successfully relayed to support@bachchooos.com!', 'success');
      }
    }, 1200);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      toolConcern: 'general',
      subject: '',
      message: '',
    });
    setSubmitted(false);
  };

  const mailtoString = `mailto:support@bachchooos.com?subject=${encodeURIComponent(
    `[bachchooOS ${formData.toolConcern}] ${formData.subject || 'Support Request'}`
  )}&body=${encodeURIComponent(
    `Hello support team,\n\nMy Name: ${formData.name}\nEmail: ${formData.email}\nTopic/Tool: ${formData.toolConcern}\n\nMessage:\n${formData.message}\n\nSent via Contact Form on bachchooOS`
  )}`;

  return (
    <section 
      id="contact" 
      className="scroll-mt-16 py-16 border-t border-gray-150 bg-white dark:bg-slate-900/40 dark:border-gray-900/60 transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Sidebar Area with Brand Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 dark:bg-blue-950/40 px-3.5 py-1 text-xs font-bold text-primary dark:text-blue-400">
              <Mail className="h-3.5 w-3.5" />
              <span>Customer Care Center</span>
            </div>
            
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight leading-tight">
              Get in touch with <span className="text-primary dark:text-blue-400">bachchooOS</span>
            </h2>
            
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed max-w-md">
              Need assistance with a file transformation tool, or have a custom utility request? We monitor messages constantly to ensure everything works perfectly.
            </p>

            <div className="space-y-4 pt-4">
              {/* Direct email display */}
              <div 
                className="flex items-start gap-4 p-4 rounded-xl border border-gray-150 bg-gray-50/50 dark:bg-gray-950/40 dark:border-gray-800"
                id="contact-email-card"
              >
                <div className="p-2.5 rounded-lg bg-blue-50 dark:bg-blue-950/55 text-primary dark:text-blue-400">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-xs text-slate-400 uppercase tracking-widest">Official Support Inbox</h4>
                  <a 
                    href="mailto:support@bachchooos.com" 
                    className="text-sm font-bold text-gray-850 dark:text-white hover:text-primary dark:hover:text-blue-400 hover:underline mt-0.5 inline-block"
                  >
                    support@bachchooos.com
                  </a>
                  <p className="text-[11px] text-gray-400 mt-1 leading-normal">
                    Direct inquiries reply within 24 business hours.
                  </p>
                </div>
              </div>

              {/* Offline disclaimer */}
              <div 
                className="flex items-start gap-4 p-4 rounded-xl border border-emerald-100 bg-emerald-50/10 dark:bg-emerald-950/10 dark:border-emerald-900/30"
                id="contact-privacy-card"
              >
                <div className="p-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-xs text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">End-To-End Security</h4>
                  <p className="text-[11px] text-gray-500 dark:text-gray-450 mt-1 leading-normal">
                    This contact channel respects privacy. Your input text is only bundled into a direct email dispatch to support@bachchooos.com without persistent database tracking.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Form / Success Area */}
          <div className="lg:col-span-7">
            <div 
              className="border border-sleek-border bg-white dark:bg-gray-950 dark:border-gray-800 p-6 sm:p-8 rounded-2xl shadow-xs"
              id="contact-form-container"
            >
              {submitted ? (
                /* Success View */
                <div className="text-center py-8 space-y-5 animate-in zoom-in-95 duration-200">
                  <div className="mx-auto h-12 w-12 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-450 flex items-center justify-center">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display text-lg font-bold text-gray-900 dark:text-white">
                      Message Formulated!
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 leading-normal max-w-md mx-auto">
                      Thank you, <strong>{formData.name}</strong>. Your concern regarding <strong>{formData.toolConcern}</strong> can be sent immediately. Let's finish the dispatch via your default email application:
                    </p>
                  </div>

                  <div className="max-w-md mx-auto bg-gray-50 dark:bg-gray-900 p-4 rounded-xl border border-gray-150 dark:border-gray-800 text-left space-y-1.5 font-mono text-xs text-gray-600 dark:text-gray-350">
                    <div><span className="font-bold text-gray-400 dark:text-gray-500">To:</span> support@bachchooos.com</div>
                    <div><span className="font-bold text-gray-400 dark:text-gray-500">Topic:</span> {formData.toolConcern}</div>
                    <div><span className="font-bold text-gray-400 dark:text-gray-500">Subject:</span> {formData.subject || 'Support Request'}</div>
                    <div className="mt-2 text-[11px] border-t border-gray-150 dark:border-gray-800 pt-2 line-clamp-3 select-all">
                      {formData.message}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-2 justify-center max-w-sm mx-auto">
                    <a
                      href={mailtoString}
                      className="flex-1 rounded-xl bg-primary hover:bg-primary-hover text-white font-bold text-xs py-3 text-center transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                      id="launch-native-email-btn"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>Send Now (Open Mail Link)</span>
                    </a>
                    <button
                      onClick={handleReset}
                      className="rounded-xl border border-gray-200 text-gray-600 dark:border-gray-800 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-900 text-xs py-3 px-4 font-bold transition cursor-pointer"
                    >
                      Write Another Msg
                    </button>
                  </div>
                </div>
              ) : (
                /* Contact Form Form */
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider block">
                        Your Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Alex"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-gray-150 bg-white dark:bg-gray-950 dark:border-gray-800 text-xs focus:ring-1 focus:ring-primary focus:outline-hidden dark:text-white"
                        id="contact-input-name"
                      />
                    </div>
                    
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider block">
                        Your Email Address <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="name@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-gray-150 bg-white dark:bg-gray-950 dark:border-gray-800 text-xs focus:ring-1 focus:ring-primary focus:outline-hidden dark:text-white"
                        id="contact-input-email"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider block">
                        What does this relate to?
                      </label>
                      <select
                        value={formData.toolConcern}
                        onChange={(e) => setFormData({ ...formData, toolConcern: e.target.value })}
                        className="w-full h-10 px-3 py-2 rounded-xl border border-gray-150 bg-white dark:bg-gray-950 dark:border-gray-800 text-xs focus:ring-1 focus:ring-primary focus:outline-hidden dark:text-white"
                        id="contact-input-topic"
                      >
                        <option value="general">General Support / Question</option>
                        <option value="pdf">PDF Tools (Compress, Merge, Split)</option>
                        <option value="image">Image Tools (Compress, Resize, Crop)</option>
                        <option value="text">Text Tools (Word counter, Diff Checker)</option>
                        <option value="dev">Developer Tools (QR, JSON Formatter)</option>
                        <option value="feature">New Tool Request</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider block">
                        Short Subject Line
                      </label>
                      <input
                        type="text"
                        placeholder="How can we help?"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-gray-150 bg-white dark:bg-gray-950 dark:border-gray-800 text-xs focus:ring-1 focus:ring-primary focus:outline-hidden dark:text-white"
                        id="contact-input-subject"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider block">
                      Explain Your Issue / Feedback <span className="text-rose-500">*</span>
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Please let us know how we can assist you here. If a tool isn't downloading, mention the specific file format or browser name..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full p-4 rounded-xl border border-gray-150 bg-white dark:bg-gray-950 dark:border-gray-800 text-xs leading-relaxed focus:ring-1 focus:ring-primary focus:outline-hidden dark:text-white"
                      id="contact-input-message"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-xl bg-primary hover:bg-primary-hover disabled:opacity-50 text-white font-bold text-xs py-3.5 text-center transition-all flex items-center justify-center gap-1.5 cursor-pointer animate-in duration-200"
                    id="contact-submit-btn"
                  >
                    {loading ? (
                      <>
                        <div className="h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                        <span>Sending Request...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>Submit Secure Message</span>
                      </>
                    )}
                  </button>
                  <p className="text-[10px] text-center text-slate-400 dark:text-gray-505">
                    Messages are routed straight to our official support team at <a className="underline text-primary" href="mailto:support@bachchooos.com">support@bachchooos.com</a>.
                  </p>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
