import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { navLinks, site } from '@/data/site';
import { cn } from '@/lib/utils';

const socials = [
  { label: 'Instagram', href: 'https://instagram.com', Icon: Instagram },
  { label: 'Facebook', href: 'https://facebook.com', Icon: Facebook },
  { label: 'LinkedIn', href: 'https://linkedin.com', Icon: Linkedin },
];

function Newsletter() {
  const [email, setEmail] = useState('');
  const [state, setState] = useState<'idle' | 'error' | 'done'>('idle');

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setState('error');
      return;
    }
    setState('done');
    setEmail('');
  };

  if (state === 'done') {
    return (
      <p role="status" className="flex items-center gap-2 text-[13px] text-champagne">
        <Check className="h-4 w-4" aria-hidden="true" /> You are on the list. Welcome to Horizon.
      </p>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="w-full max-w-sm">
      <label htmlFor="newsletter-email" className="label-overline text-champagne">
        The Horizon Letter
      </label>
      <p className="mt-3 text-[13px] leading-relaxed text-white/50">
        Off-market homes and market notes, sent monthly.
      </p>
      <div className="mt-4 flex items-center gap-2 border-b border-white/20 pb-2 focus-within:border-champagne">
        <input
          id="newsletter-email"
          type="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            setState('idle');
          }}
          placeholder="Your email address"
          aria-invalid={state === 'error' ? true : undefined}
          aria-describedby={state === 'error' ? 'newsletter-error' : undefined}
          className="h-8 w-full bg-transparent text-[13px] text-white placeholder:text-white/35 focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Subscribe to the Horizon Letter"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-champagne transition-colors hover:bg-white/10"
        >
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
      {state === 'error' && (
        <p id="newsletter-error" className="mt-2 text-[11.5px] text-red-300">
          Please enter a valid email address.
        </p>
      )}
    </form>
  );
}

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="shell py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.7fr_1fr_1fr] lg:gap-10">
          <div>
            <Logo />
            <p className="mt-6 max-w-[34ch] text-[13.5px] leading-relaxed text-white/50">
              A real estate practice for architecturally significant homes, private estates and
              considered investment property.
            </p>
            <div className="mt-7 flex items-center gap-2.5">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition-all duration-300 hover:border-champagne hover:text-champagne"
                >
                  <Icon className="h-[15px] w-[15px]" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Footer" className="lg:border-l lg:border-white/10 lg:pl-10">
            <p className="label-overline text-white/35">Explore</p>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[13.5px] text-white/65 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:border-l lg:border-white/10 lg:pl-10">
            <p className="label-overline text-white/35">Contact</p>
            <ul className="mt-5 space-y-4 text-[13.5px] text-white/65">
              <li>
                <a href={site.phoneHref} className="flex items-start gap-3 hover:text-white">
                  <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-champagne" aria-hidden="true" />
                  {site.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="flex items-start gap-3 hover:text-white">
                  <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-champagne" aria-hidden="true" />
                  {site.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-champagne" aria-hidden="true" />
                <span>
                  {site.address.line1}
                  <br />
                  {site.address.line2}
                </span>
              </li>
            </ul>
          </div>

          <div className="lg:border-l lg:border-white/10 lg:pl-10">
            <Newsletter />
          </div>
        </div>

        <div
          className={cn(
            'mt-14 flex flex-col gap-4 border-t border-white/10 pt-7 text-[11.5px] text-white/35',
            'sm:flex-row sm:items-center sm:justify-between',
          )}
        >
          <p>© {new Date().getFullYear()} Horizon Properties. All rights reserved.</p>
          <ul className="flex items-center gap-6">
            <li>
              <Link to="/contact" className="hover:text-white/70">
                Privacy
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-white/70">
                Terms
              </Link>
            </li>
            <li className="text-white/25">Licensed real estate brokerage</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
