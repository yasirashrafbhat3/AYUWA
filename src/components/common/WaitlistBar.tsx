import { CheckCircle2, ArrowRight } from 'lucide-react';
import { useState, type FormEvent } from 'react';

export function WaitlistBar() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubmitted(true);
    setEmail('');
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
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#C5A059] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#12100E] transition-all hover:bg-[#E6A23C]"
          >
            <span>Join</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </form>
      )}
    </div>
  );
}
