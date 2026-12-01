import { useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import type { PageRoute } from '../data/campaigns';
import { useFocusTrap } from '../hooks/useFocusTrap';

interface MobileMenuProps {
  open: boolean;
  currentPage: PageRoute;
  onClose: () => void;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onOpenInquiry: (defaultDiscipline?: string) => void;
}

export function MobileMenu({
  open,
  currentPage,
  onClose,
  onNavigate,
  onOpenInquiry,
}: MobileMenuProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  useFocusTrap(dialogRef, open, onClose);

  const handleNav = (page: PageRoute, sectionId?: string) => {
    onClose();
    onNavigate(page, sectionId);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={dialogRef}
          id="mobile-navigation-dialog"
          tabIndex={-1}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-30 flex flex-col justify-between overflow-y-auto bg-[#1E384D] px-6 pt-22 pb-10 text-white focus:outline-none md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <nav aria-label="Mobile navigation links" className="flex flex-col divide-y divide-white/15 border-y border-white/15">
            <button
              type="button"
              aria-current={currentPage === 'home' ? 'page' : undefined}
              onClick={() => handleNav('home')}
              className="flex items-baseline justify-between py-4 sm:py-5 text-left transition-opacity hover:opacity-80"
            >
              <span className="font-serif text-3xl sm:text-4xl font-light tracking-tight">Home</span>
              <span className="text-xs text-white/60 tabular-nums">
                {currentPage === 'home' ? 'Current' : '01'}
              </span>
            </button>

            <button
              type="button"
              aria-current={currentPage === 'design' ? 'page' : undefined}
              onClick={() => handleNav('design')}
              className="flex items-baseline justify-between py-4 sm:py-5 text-left transition-opacity hover:opacity-80"
            >
              <span className="font-serif text-3xl sm:text-4xl font-light tracking-tight">
                Design Portfolio
              </span>
              <span className="text-xs text-white/60 tabular-nums">
                {currentPage === 'design' ? 'Current' : '02'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleNav('home', 'collage-pr')}
              className="flex items-baseline justify-between py-4 sm:py-5 text-left transition-opacity hover:opacity-80"
            >
              <span className="font-serif text-3xl sm:text-4xl font-light tracking-tight">PR</span>
              <span className="text-xs text-white/60 tabular-nums">03</span>
            </button>

            <button
              type="button"
              onClick={() => handleNav('home', 'collage-social')}
              className="flex items-baseline justify-between py-4 sm:py-5 text-left transition-opacity hover:opacity-80"
            >
              <span className="font-serif text-3xl sm:text-4xl font-light tracking-tight">Social</span>
              <span className="text-xs text-white/60 tabular-nums">04</span>
            </button>

            <button
              type="button"
              onClick={() => handleNav('home', 'studio')}
              className="flex items-baseline justify-between py-4 sm:py-5 text-left transition-opacity hover:opacity-80"
            >
              <span className="font-serif text-3xl sm:text-4xl font-light tracking-tight">Studio</span>
              <span className="text-xs text-white/60 tabular-nums">05</span>
            </button>
          </nav>

          <div className="space-y-6 pt-8">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenInquiry('Integrated');
              }}
              className="flex w-full items-center justify-between border border-white/40 px-5 py-4 text-sm font-medium text-white transition-colors hover:bg-white hover:text-[#1E384D]"
            >
              <span>Inquire</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </button>

            <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-white/65">
              <span>Paris · Mumbai · London</span>
              <a
                href="mailto:studio@cultreboat.com"
                className="underline decoration-white/30 underline-offset-4 hover:text-white"
              >
                studio@cultreboat.com
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
