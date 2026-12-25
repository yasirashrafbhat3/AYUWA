import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useState, type FormEvent } from 'react';

// Optional: drop your free Formspree endpoint ID here to receive emails directly
const FORMSPREE_ENDPOINT = '';

export function WaitlistBar() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !cleaned.includes('@')) return;
    setSending(true);

    try {
      const saved = JSON.parse(localStorage.getItem('ayuwa_waitlist') || '[]');
      if (!saved.includes(cleaned)) {
        saved.push(cleaned);
        localStorage.setItem('ayuwa_waitlist', JSON.stringify(saved));
      }

      if (FORMSPREE_ENDPOINT) {
        await fetch(FORMSPREE_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ email: cleaned, source: 'AYUWA Launch Waitlist' })
        });
      }
    } catch {
      // Fallback: still confirm gracefully in UI
    } finally {
      setSending(false);
      setSubmitted(true);
      setEmail('');
    }
  };

  return (
    <div className="mx-auto mt-10 max-w-md">
      {submitted ? (
        <div className="flex items-center justify-center gap-2 rounded-full border border-[#C5A059]/40 bg-[#C5A059]/10 px-6 py-3.5 text-sm font-medium text-[#C5A059]">
          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          <span>You’re on the AYUWA private launch list.</span>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 rounded-full border border-[#C5A059]/35 bg-[#12100E] p-1.5 pl-5 transition-colors focus-within:border-[#C5A059]"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email for early access"
            className="w-full bg-transparent text-sm text-[#F7F1E5] placeholder:text-[#F7F1E5]/45 focus:outline-none"
          />
          <button
            type="submit"
            disabled={sending}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#C5A059] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#12100E] transition-all hover:bg-[#E6A23C] disabled:opacity-60"
          >
            <span>{sending ? '...' : 'Join'}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </form>
      )}
    </div>
  );
}
