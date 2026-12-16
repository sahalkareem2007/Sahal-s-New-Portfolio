import { FormEvent, useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { CONTACT_CHANNELS, PERSONAL_INFO } from '../data/portfolioData';

export function ContactFooterSection() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [messageText, setMessageText] = useState('');
  const [formNotice, setFormNotice] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const handleCopy = async (id: string, value: string) => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(value);
      }
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 2000);
    } catch {
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 2000);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);
    setFormNotice(null);

    const trimmedName = senderName.trim();
    const trimmedEmail = senderEmail.trim();
    const trimmedMessage = messageText.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setFormError('Please fill in your name, email address, and message.');
      return;
    }

    setFormNotice(
      `Thank you, ${trimmedName}. Your inquiry has been recorded in this portfolio preview—connect a real email address in the placeholder fields to enable live delivery.`
    );
    setSenderName('');
    setSenderEmail('');
    setMessageText('');
  };

  return (
    <>
      {/* Section 7: Contact */}
      <section id="contact" className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Placeholder Contact Directory */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-sm font-medium text-blue-600">Contact</p>
                <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
                  Get in touch.
                </h2>
                <p className="mt-3 text-base text-slate-600 leading-relaxed">
                  Below are placeholder contact and social media entries ready to be updated with
                  personal links.
                </p>
              </div>

              <div className="space-y-3">
                {CONTACT_CHANNELS.map((channel) => {
                  const isCopied = copiedId === channel.id;
                  return (
                    <div
                      key={channel.id}
                      className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-slate-500">{channel.label}</p>
                        <p className="mt-0.5 text-sm font-semibold text-slate-900 truncate">
                          {channel.value}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleCopy(channel.id, channel.value)}
                        aria-label={`${channel.actionLabel}: ${channel.label}`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:text-slate-900 hover:border-slate-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {isCopied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-blue-600" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-slate-500" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Interactive Message Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8 space-y-5"
              >
                <div className="flex items-center gap-2.5">
                  <Mail className="w-5 h-5 text-blue-600" aria-hidden="true" />
                  <h3 className="text-lg font-bold text-slate-900">Send a Message</h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Enter your name"
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-slate-700 mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    placeholder="Write your message here..."
                    className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 resize-y"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-sm font-medium text-red-700">
                    {formError}
                  </p>
                )}

                {formNotice && (
                  <p role="status" className="text-sm font-medium text-blue-700">
                    {formNotice}
                  </p>
                )}

                <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-slate-500">
                    Placeholder form ready for email integration.
                  </p>
                  <button
                    type="submit"
                    className="px-5 py-2.5 text-sm font-medium text-white bg-slate-900 rounded-lg hover:bg-blue-600 transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                  >
                    Send Message
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer with Academic Submission Credit */}
      <footer className="bg-slate-900 text-slate-300">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-8 border-b border-slate-800">
            <div>
              <p className="text-base font-bold text-white">{PERSONAL_INFO.name}</p>
              <p className="mt-1 text-sm text-slate-400">
                {PERSONAL_INFO.profession} · {PERSONAL_INFO.university}
              </p>
            </div>

            <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-sm">
              <a href="#home" className="hover:text-white transition-colors">
                Home
              </a>
              <a href="#about" className="hover:text-white transition-colors">
                About
              </a>
              <a href="#education" className="hover:text-white transition-colors">
                Education
              </a>
              <a href="#skills" className="hover:text-white transition-colors">
                Skills
              </a>
              <a href="#projects" className="hover:text-white transition-colors">
                Projects
              </a>
              <a href="#achievements" className="hover:text-white transition-colors">
                Achievements
              </a>
              <a href="#contact" className="hover:text-white transition-colors">
                Contact
              </a>
            </nav>
          </div>

          {/* Academic Submission Credit — Clearly Separated */}
          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm">
            <p className="text-slate-400">
              Academic Portfolio · {PERSONAL_INFO.shortDegree}
            </p>
            <p className="font-semibold text-white">
              Submitted to: {PERSONAL_INFO.submittedTo}
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
