import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import type { PageRoute } from '../data/campaigns';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onOpenInquiry: (defaultDiscipline?: string) => void;
  mobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
}

export function Navbar({
  currentPage,
  onNavigate,
  onOpenInquiry,
  mobileMenuOpen,
  onToggleMobileMenu,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isSolid = scrolled || currentPage === 'design' || mobileMenuOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
        isSolid
          ? 'bg-[#294A63]/95 backdrop-blur-md border-b border-white/15'
          : 'bg-gradient-to-b from-[#172D3F]/75 via-[#172D3F]/30 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-6 md:h-20 md:px-10 lg:px-14">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
          className="font-serif text-xl font-medium tracking-[0.18em] text-white whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-80 md:text-2xl"
        >
          CULTRE BOAT
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-[13px] font-medium tracking-[0.06em] text-white/80"
        >
          <a
            href="/"
            aria-current={currentPage === 'home' ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
            className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-white ${
              currentPage === 'home' ? 'text-white' : ''
            }`}
          >
            Home
            {currentPage === 'home' && (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-0.5 h-px bg-white"
              />
            )}
          </a>
          <a
            href="/design"
            aria-current={currentPage === 'design' ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('design');
            }}
            className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-white ${
              currentPage === 'design' ? 'text-white' : ''
            }`}
          >
            Design
            {currentPage === 'design' && (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-0.5 h-px bg-white"
              />
            )}
          </a>
          <a
            href="/#disciplines"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home', 'disciplines');
            }}
            className="py-1 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-white"
          >
            PR &amp; Social
          </a>
          <a
            href="/#studio"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home', 'studio');
            }}
            className="py-1 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-white"
          >
            Studio
          </a>
        </nav>

        {/* Zone 3: Primary action + mobile menu toggle */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => onOpenInquiry(currentPage === 'design' ? 'Design' : 'Integrated')}
            className="hidden md:inline-flex items-center gap-2 border border-white/35 px-5 py-2 text-[13px] font-medium tracking-[0.04em] text-white whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-white hover:bg-white hover:text-[#1E384D]"
          >
            <span>Inquire</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onToggleMobileMenu}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-dialog"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center text-white transition-opacity duration-200 hover:opacity-75 md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" strokeWidth={1.35} aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" strokeWidth={1.35} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
