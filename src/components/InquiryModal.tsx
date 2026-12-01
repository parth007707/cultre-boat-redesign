import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, X } from 'lucide-react';
import { useFocusTrap } from '../hooks/useFocusTrap';

interface InquiryModalProps {
  open: boolean;
  defaultDiscipline: string;
  onClose: () => void;
}

const DISCIPLINE_OPTIONS = ['PR', 'Design', 'Social', 'Integrated'];

export function InquiryModal({ open, defaultDiscipline, onClose }: InquiryModalProps) {
  const [name, setName] = useState('');
  const [brand, setBrand] = useState('');
  const [email, setEmail] = useState('');
  const [discipline, setDiscipline] = useState(defaultDiscipline || 'Integrated');
  const [brief, setBrief] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setDiscipline(defaultDiscipline || 'Integrated');
  }, [defaultDiscipline, open]);

  const resetAndClose = useCallback(() => {
    setSubmitted(false);
    setError('');
    setName('');
    setBrand('');
    setEmail('');
    setBrief('');
    onClose();
  }, [onClose]);

  useFocusTrap(panelRef, open, resetAndClose);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmedEmail = email.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

    if (!name.trim() || !brand.trim()) {
      setError('Please enter your name and fashion or lifestyle house.');
      return;
    }
    if (!emailValid) {
      setError('Please provide a valid work email address.');
      return;
    }
    if (brief.trim().length < 12) {
      setError('Please share a brief note about your upcoming season or project.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#142736]/80 p-4 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="inquiry-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) resetAndClose();
          }}
        >
          <motion.div
            ref={panelRef}
            tabIndex={-1}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="my-auto w-full max-w-xl border border-white/20 bg-[#1E384D] p-6 text-white focus:outline-none sm:p-10"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/15 pb-6">
              <div>
                <p className="text-xs text-[#BDD0DF]">New Business &amp; Press</p>
                <h2
                  id="inquiry-modal-title"
                  className="mt-1 font-serif text-3xl font-light text-white sm:text-4xl"
                >
                  Start a Conversation
                </h2>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                aria-label="Close inquiry dialog"
                className="inline-flex h-10 w-10 items-center justify-center text-white/75 transition-colors hover:text-white"
              >
                <X className="h-5 w-5" strokeWidth={1.35} aria-hidden="true" />
              </button>
            </div>

            {submitted ? (
              <div className="space-y-6 py-8">
                <div className="inline-flex h-11 w-11 items-center justify-center border border-white/30 text-white">
                  <Check className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-serif text-3xl font-light text-white">Inquiry Received</h3>
                  <p className="text-sm leading-relaxed text-[#BDD0DF]">
                    Thank you, {name}. Our {discipline.toLowerCase()} directors in Paris and Mumbai
                    have received your brief for {brand} and will respond to {email} within two
                    business days.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="border border-white px-6 py-3 text-xs font-medium tracking-[0.06em] text-white transition-colors hover:bg-white hover:text-[#1E384D]"
                >
                  Return to Cultre Boat
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="mt-6 space-y-5"
                noValidate
                aria-describedby={error ? 'inquiry-form-error' : undefined}
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="inquiry-name" className="mb-1.5 block text-xs text-[#BDD0DF]">
                      Your Name
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      required
                      autoComplete="name"
                      aria-invalid={Boolean(error && !name.trim())}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Clara Laurent"
                      className="w-full border border-white/25 bg-[#294A63]/60 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="inquiry-brand" className="mb-1.5 block text-xs text-[#BDD0DF]">
                      Brand or House
                    </label>
                    <input
                      id="inquiry-brand"
                      type="text"
                      required
                      autoComplete="organization"
                      aria-invalid={Boolean(error && !brand.trim())}
                      value={brand}
                      onChange={(e) => setBrand(e.target.value)}
                      placeholder="Maison Solis"
                      className="w-full border border-white/25 bg-[#294A63]/60 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="inquiry-email" className="mb-1.5 block text-xs text-[#BDD0DF]">
                    Work Email
                  </label>
                  <input
                    id="inquiry-email"
                    type="email"
                    required
                    autoComplete="email"
                    aria-invalid={Boolean(error && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="clara@maisonsolis.com"
                    className="w-full border border-white/25 bg-[#294A63]/60 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-white focus:outline-none"
                  />
                </div>

                <div>
                  <span id="inquiry-discipline-label" className="mb-2 block text-xs text-[#BDD0DF]">
                    Primary Discipline
                  </span>
                  <div
                    role="group"
                    aria-labelledby="inquiry-discipline-label"
                    className="grid grid-cols-2 gap-2 sm:grid-cols-4"
                  >
                    {DISCIPLINE_OPTIONS.map((option) => {
                      const active = discipline === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setDiscipline(option)}
                          className={`border px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors duration-200 ${
                            active
                              ? 'border-white bg-white text-[#1E384D]'
                              : 'border-white/25 bg-transparent text-white/80 hover:border-white/60 hover:text-white'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label htmlFor="inquiry-brief" className="mb-1.5 block text-xs text-[#BDD0DF]">
                    Season &amp; Project Scope
                  </label>
                  <textarea
                    id="inquiry-brief"
                    rows={3}
                    required
                    aria-invalid={Boolean(error && brief.trim().length < 12)}
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    placeholder="Share your upcoming collection launch, press timeline, or design scope..."
                    className="w-full border border-white/25 bg-[#294A63]/60 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-white focus:outline-none"
                  />
                </div>

                {error && (
                  <p id="inquiry-form-error" role="alert" className="text-xs text-[#FFD6D6]">
                    {error}
                  </p>
                )}

                <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                  <span className="text-xs text-[#BDD0DF]">
                    Direct desk: studio@cultreboat.com
                  </span>
                  <button
                    type="submit"
                    className="bg-white px-6 py-3 text-xs font-semibold tracking-[0.06em] text-[#1E384D] whitespace-nowrap transition-opacity duration-200 hover:opacity-90"
                  >
                    Send Inquiry
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
