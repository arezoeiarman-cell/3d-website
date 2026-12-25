import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Phone, X } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { navLinks, site } from '@/data/site';
import { useScrolled } from '@/lib/hooks';
import { cn } from '@/lib/utils';

export function Header() {
  const scrolled = useScrolled(24);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 ease-horizon',
        // No backdrop blur while the menu is open: a filtered ancestor would become
        // the containing block for the fixed-position mobile menu.
        menuOpen
          ? 'bg-navy'
          : scrolled
            ? 'bg-navy/95 shadow-[0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl'
            : 'bg-transparent',
      )}
    >
      <div className="shell flex h-[70px] items-center justify-between gap-6 lg:h-[84px]">
        <Logo compact={scrolled} className="relative z-50" />

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    cn(
                      'group relative inline-block py-2 text-[13px] font-medium tracking-[0.01em] transition-colors duration-300',
                      isActive ? 'text-white' : 'text-white/75 hover:text-white',
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      {link.label}
                      <span
                        aria-hidden="true"
                        className={cn(
                          'absolute -bottom-0.5 left-0 h-px bg-champagne transition-all duration-400 ease-horizon',
                          isActive ? 'w-full' : 'w-0 group-hover:w-full',
                        )}
                      />
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={site.phoneHref}
            className="hidden items-center gap-2.5 rounded-full border border-white/35 px-5 py-2.5 text-[12.5px] font-medium text-white transition-all duration-300 ease-horizon hover:border-white hover:bg-white hover:text-navy sm:inline-flex"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            {site.phone}
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="relative z-50 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-white/60 lg:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
      <div
        id="mobile-menu"
        className="fixed inset-0 top-0 z-40 flex animate-fade-in flex-col overflow-y-auto bg-navy px-6 pb-10 pt-[86px] lg:hidden"
      >
        <nav aria-label="Mobile" className="flex-1">
          <ul className="flex flex-col">
            {navLinks.map((link, index) => (
              <li key={link.to} className="border-b border-white/10">
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  style={{ animationDelay: `${index * 45}ms` }}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center justify-between py-4 text-[19px] font-medium tracking-[-0.01em] transition-colors',
                      menuOpen && 'animate-fade-up',
                      isActive ? 'text-champagne' : 'text-white',
                    )
                  }
                >
                  {link.label}
                  <span aria-hidden="true" className="text-[11px] text-white/30">
                    0{index + 1}
                  </span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-8 space-y-3">
          <a
            href={site.phoneHref}
            className="flex items-center gap-3 text-[15px] font-medium text-white"
          >
            <Phone className="h-4 w-4 text-champagne" aria-hidden="true" />
            {site.phone}
          </a>
          <p className="text-[13px] leading-relaxed text-white/45">
            {site.address.line1}
            <br />
            {site.address.line2}
          </p>
          <Link
            to="/contact"
            className="mt-2 inline-flex h-12 w-full items-center justify-center rounded-[5px] bg-white text-[13px] font-medium text-navy"
          >
            Book a consultation
          </Link>
        </div>
      </div>
      )}
    </header>
  );
}
