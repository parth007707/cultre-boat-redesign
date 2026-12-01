import { ArrowUpRight } from 'lucide-react';
import type { PageRoute } from '../data/campaigns';

interface FooterProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onOpenInquiry: (defaultDiscipline?: string) => void;
}

export function Footer({ onNavigate, onOpenInquiry }: FooterProps) {
  return (
    <footer className="border-t border-white/15 bg-[#1E384D] text-white">
      <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-10 md:py-20 lg:px-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5 space-y-5">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-block font-serif text-3xl font-normal tracking-[0.16em] text-white"
            >
              CULTRE BOAT
            </a>
            <p className="max-w-sm text-sm leading-relaxed text-[#BDD0DF]">
              Independent fashion and lifestyle creative agency shaping press narratives, visual
              identities, and cultural campaigns across Europe and Asia.
            </p>
            <button
              type="button"
              onClick={() => onOpenInquiry('Integrated')}
              className="inline-flex items-center gap-2 border-b border-white/45 pb-1 text-sm font-medium text-white transition-opacity hover:opacity-75"
            >
              <span>Request agency credentials</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <nav aria-label="Footer navigation" className="space-y-4">
              <p className="text-xs font-medium tracking-[0.08em] text-[#BDD0DF]">Navigation</p>
              <ul className="space-y-2.5 text-sm text-white/85">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('home')}
                    className="transition-opacity hover:opacity-70"
                  >
                    Homepage
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('design')}
                    className="transition-opacity hover:opacity-70"
                  >
                    Design Portfolio
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('home', 'collage-pr')}
                    className="transition-opacity hover:opacity-70"
                  >
                    Public Relations
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('home', 'collage-social')}
                    className="transition-opacity hover:opacity-70"
                  >
                    Social &amp; Editorial
                  </button>
                </li>
              </ul>
            </nav>

            <div className="space-y-4">
              <p className="text-xs font-medium tracking-[0.08em] text-[#BDD0DF]">Studios</p>
              <ul className="space-y-2.5 text-sm text-white/85">
                <li>Le Marais, Paris</li>
                <li>Kala Ghoda, Mumbai</li>
                <li>Shoreditch, London</li>
              </ul>
            </div>

            <div className="space-y-4 col-span-2 sm:col-span-1">
              <p className="text-xs font-medium tracking-[0.08em] text-[#BDD0DF]">Direct</p>
              <ul className="space-y-2.5 text-sm text-white/85">
                <li>
                  <a
                    href="mailto:studio@cultreboat.com"
                    className="transition-opacity hover:opacity-70"
                  >
                    studio@cultreboat.com
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:press@cultreboat.com"
                    className="transition-opacity hover:opacity-70"
                  >
                    press@cultreboat.com
                  </a>
                </li>
                <li className="text-[#BDD0DF]">@cultreboat</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-white/15 pt-8 text-xs text-[#BDD0DF] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Cultre Boat. All rights reserved.</p>
          <p>Fashion PR · Creative Direction · Social</p>
        </div>
      </div>
    </footer>
  );
}
