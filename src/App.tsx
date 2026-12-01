import { useCallback, useEffect, useState } from 'react';
import { DESIGN_PROJECTS, type CampaignProject, type PageRoute } from './data/campaigns';
import { Navbar } from './components/Navbar';
import { MobileMenu } from './components/MobileMenu';
import { Footer } from './components/Footer';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { InquiryModal } from './components/InquiryModal';
import { HomePage } from './pages/HomePage';
import { DesignPortfolioPage } from './pages/DesignPortfolioPage';

function getPageFromPathname(pathname: string): PageRoute {
  return pathname.toLowerCase().startsWith('/design') ? 'design' : 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() =>
    typeof window !== 'undefined' ? getPageFromPathname(window.location.pathname) : 'home'
  );
  const [pendingSectionId, setPendingSectionId] = useState<string | null>(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      return window.location.hash.slice(1);
    }
    return null;
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<CampaignProject | null>(null);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryDiscipline, setInquiryDiscipline] = useState('Integrated');

  // Centralized body scroll lock prevents race conditions when switching between overlays
  useEffect(() => {
    const anyOverlayOpen = mobileMenuOpen || selectedProject !== null || inquiryOpen;
    document.body.style.overflow = anyOverlayOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen, selectedProject, inquiryOpen]);

  // Close mobile menu cleanly if viewport expands to desktop width
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      const nextPage = getPageFromPathname(window.location.pathname);
      setCurrentPage(nextPage);
      setMobileMenuOpen(false);
      setSelectedProject(null);
      if (window.location.hash) {
        setPendingSectionId(window.location.hash.slice(1));
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    document.title =
      currentPage === 'design'
        ? 'Design Portfolio — Cultre Boat'
        : 'Cultre Boat — Fashion & Lifestyle Creative Agency';
  }, [currentPage]);

  // Reliable section scrolling after route renders
  useEffect(() => {
    if (!pendingSectionId) return;
    let raf2 = 0;
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        const el = document.getElementById(pendingSectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        setPendingSectionId(null);
      });
    });
    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
    };
  }, [pendingSectionId, currentPage]);

  const handleNavigate = useCallback((page: PageRoute, sectionId?: string) => {
    const basePath = page === 'design' ? '/design' : '/';
    const targetUrl = sectionId ? `${basePath}#${sectionId}` : basePath;
    const currentUrl = `${window.location.pathname}${window.location.hash}`;

    if (currentUrl !== targetUrl) {
      window.history.pushState({}, '', targetUrl);
    }

    setCurrentPage(page);
    setMobileMenuOpen(false);

    if (sectionId) {
      setPendingSectionId(sectionId);
    } else {
      setPendingSectionId(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleOpenInquiry = useCallback((defaultDiscipline = 'Integrated') => {
    setInquiryDiscipline(defaultDiscipline);
    setInquiryOpen(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#294A63] text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-white focus:px-4 focus:py-2.5 focus:text-xs focus:font-semibold focus:text-[#1E384D]"
      >
        Skip to main content
      </a>

      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenInquiry={handleOpenInquiry}
        mobileMenuOpen={mobileMenuOpen}
        onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)}
      />

      <MobileMenu
        open={mobileMenuOpen}
        currentPage={currentPage}
        onClose={() => setMobileMenuOpen(false)}
        onNavigate={handleNavigate}
        onOpenInquiry={handleOpenInquiry}
      />

      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        {currentPage === 'design' ? (
          <DesignPortfolioPage
            onNavigate={handleNavigate}
            onSelectProject={setSelectedProject}
            onOpenInquiry={handleOpenInquiry}
          />
        ) : (
          <HomePage
            onNavigate={handleNavigate}
            onSelectProject={setSelectedProject}
            onOpenInquiry={handleOpenInquiry}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} onOpenInquiry={handleOpenInquiry} />

      <ProjectDetailModal
        project={selectedProject}
        allProjects={DESIGN_PROJECTS}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
        onOpenInquiry={handleOpenInquiry}
      />

      <InquiryModal
        open={inquiryOpen}
        defaultDiscipline={inquiryDiscipline}
        onClose={() => setInquiryOpen(false)}
      />
    </div>
  );
}
