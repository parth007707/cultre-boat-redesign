import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import type { CampaignProject } from '../data/campaigns';
import { EditorialImage } from './EditorialImage';
import { useFocusTrap } from '../hooks/useFocusTrap';

interface ProjectDetailModalProps {
  project: CampaignProject | null;
  allProjects: CampaignProject[];
  onClose: () => void;
  onSelectProject: (project: CampaignProject) => void;
  onOpenInquiry: (defaultDiscipline?: string) => void;
}

export function ProjectDetailModal({
  project,
  allProjects,
  onClose,
  onSelectProject,
  onOpenInquiry,
}: ProjectDetailModalProps) {
  const [activeFrameIndex, setActiveFrameIndex] = useState(0);
  const dialogRef = useRef<HTMLDivElement | null>(null);

  useFocusTrap(dialogRef, project !== null, onClose);

  useEffect(() => {
    setActiveFrameIndex(0);
    dialogRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        setActiveFrameIndex((prev) => (prev + 1) % project.gallery.length);
      } else if (event.key === 'ArrowLeft') {
        setActiveFrameIndex((prev) => (prev - 1 + project.gallery.length) % project.gallery.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project]);

  const currentIdx = project ? allProjects.findIndex((item) => item.id === project.id) : -1;
  const prevProject =
    currentIdx >= 0 ? allProjects[(currentIdx - 1 + allProjects.length) % allProjects.length] : null;
  const nextProject =
    currentIdx >= 0 ? allProjects[(currentIdx + 1) % allProjects.length] : null;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          ref={dialogRef}
          tabIndex={-1}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 overflow-y-auto bg-[#1B3346]/96 backdrop-blur-md text-white focus:outline-none"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          {/* Sticky modal header */}
          <div className="sticky top-0 z-10 border-b border-white/15 bg-[#1B3346]/95 backdrop-blur-md">
            <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-6 px-6 md:px-10 lg:px-14">
              <div className="flex items-center gap-3 text-xs text-[#BDD0DF] min-w-0">
                <span className="tabular-nums">{project.index}</span>
                <span aria-hidden="true">/</span>
                <span className="truncate text-white font-medium">{project.client}</span>
                <span aria-hidden="true" className="hidden sm:inline">
                  ·
                </span>
                <span className="hidden sm:inline whitespace-nowrap">{project.category}</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close campaign detail"
                className="inline-flex h-10 items-center gap-2 border border-white/25 px-4 text-xs font-medium tracking-[0.06em] text-white whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-white hover:bg-white hover:text-[#1B3346]"
              >
                <span>Close</span>
                <X className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Modal editorial body */}
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto max-w-[1440px] px-6 py-10 md:px-10 md:py-14 lg:px-14"
          >
            {/* Title & metadata row */}
            <div className="mb-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8 space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#BDD0DF]">
                  <span>{project.client}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.location}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{project.year}</span>
                </div>
                <h2
                  id="project-modal-title"
                  className="font-serif text-4xl font-light tracking-[-0.02em] text-white sm:text-5xl lg:text-6xl"
                >
                  {project.title}
                </h2>
              </div>

              <div className="lg:col-span-4 lg:text-right">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenInquiry('Design');
                  }}
                  className="inline-flex items-center gap-2 border-b border-white/45 pb-1 text-sm font-medium text-white transition-opacity hover:opacity-75"
                >
                  <span>Commission a similar campaign</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Interactive full-resolution gallery stage */}
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-8 space-y-4">
                <div className="relative overflow-hidden border border-white/15 bg-[#152938]">
                  <div className="aspect-[4/3] sm:aspect-[16/10] w-full">
                    <EditorialImage
                      src={project.gallery[activeFrameIndex].src}
                      alt={project.gallery[activeFrameIndex].alt}
                      fallbackTitle={`${project.client} — ${project.title}`}
                      className="h-full w-full"
                      imgClassName={project.gallery[activeFrameIndex].cropPosition ?? 'object-center'}
                      priority
                    />
                  </div>

                  {/* Gallery prev/next controls */}
                  <div className="flex flex-col gap-3 border-t border-white/15 bg-[#1E384D] px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                    <p className="text-xs leading-relaxed text-[#EBF0F4]">
                      <span className="mr-3 font-medium tabular-nums text-[#BDD0DF]">
                        {project.gallery[activeFrameIndex].plateNumber}
                      </span>
                      {project.gallery[activeFrameIndex].caption}
                    </p>

                    <div className="flex items-center justify-end gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          setActiveFrameIndex(
                            (prev) => (prev - 1 + project.gallery.length) % project.gallery.length
                          )
                        }
                        aria-label="Previous campaign plate"
                        className="inline-flex h-10 w-10 items-center justify-center border border-white/25 text-white transition-colors hover:border-white hover:bg-white hover:text-[#1E384D]"
                      >
                        <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveFrameIndex((prev) => (prev + 1) % project.gallery.length)
                        }
                        aria-label="Next campaign plate"
                        className="inline-flex h-10 w-10 items-center justify-center border border-white/25 text-white transition-colors hover:border-white hover:bg-white hover:text-[#1E384D]"
                      >
                        <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Thumbnail selector strip */}
                <div className="grid grid-cols-3 gap-3" role="group" aria-label="Campaign plates">
                  {project.gallery.map((frame, index) => {
                    const isActive = index === activeFrameIndex;
                    return (
                      <button
                        key={frame.id}
                        type="button"
                        aria-current={isActive ? 'true' : undefined}
                        aria-label={`View plate ${frame.plateNumber}`}
                        onClick={() => setActiveFrameIndex(index)}
                        className={`group relative overflow-hidden border text-left transition-all duration-200 ${
                          isActive
                            ? 'border-white opacity-100'
                            : 'border-white/15 opacity-60 hover:opacity-90'
                        }`}
                      >
                        <div className="aspect-[16/10] w-full">
                          <EditorialImage
                            src={frame.src}
                            alt={frame.alt}
                            className="h-full w-full"
                            imgClassName={`${frame.cropPosition ?? 'object-center'} group-hover:scale-[1.03]`}
                          />
                        </div>
                        <span className="block bg-[#1E384D] px-3 py-1.5 text-[11px] tabular-nums text-[#BDD0DF]">
                          Plate 0{index + 1}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Campaign narrative & credits column */}
              <div className="lg:col-span-4 space-y-8 border-t border-white/15 pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                <div className="space-y-3">
                  <p className="text-xs font-medium tracking-[0.08em] text-[#BDD0DF]">Overview</p>
                  <p className="text-[15px] leading-relaxed text-[#EBF0F4]">{project.summary}</p>
                </div>

                <div className="space-y-3 border-t border-white/15 pt-6">
                  <p className="text-xs font-medium tracking-[0.08em] text-[#BDD0DF]">The Brief</p>
                  <p className="text-sm leading-relaxed text-[#BDD0DF]">{project.challenge}</p>
                </div>

                <div className="space-y-3 border-t border-white/15 pt-6">
                  <p className="text-xs font-medium tracking-[0.08em] text-[#BDD0DF]">
                    Creative Direction
                  </p>
                  <p className="text-sm leading-relaxed text-[#BDD0DF]">{project.direction}</p>
                </div>

                <div className="space-y-3 border-t border-white/15 pt-6">
                  <p className="text-xs font-medium tracking-[0.08em] text-[#BDD0DF]">
                    Measured Outcome
                  </p>
                  <p className="font-serif text-2xl font-light leading-snug text-white">
                    {project.outcome}
                  </p>
                </div>

                <div className="space-y-3 border-t border-white/15 pt-6">
                  <p className="text-xs font-medium tracking-[0.08em] text-[#BDD0DF]">
                    Deliverables
                  </p>
                  <ul className="space-y-1.5 text-sm text-[#EBF0F4]">
                    {project.deliverables.map((item) => (
                      <li key={item} className="flex items-center gap-2.5">
                        <span aria-hidden="true" className="text-white/40">
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3 border-t border-white/15 pt-6">
                  <p className="text-xs font-medium tracking-[0.08em] text-[#BDD0DF]">
                    Editorial Palette
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    {project.palette.map((swatch) => (
                      <div key={swatch.hex} className="flex items-center gap-3">
                        <span
                          className="h-7 w-7 shrink-0 border border-white/25"
                          style={{ backgroundColor: swatch.hex }}
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <p className="truncate text-xs text-white">{swatch.name}</p>
                          <p className="text-[11px] tabular-nums text-[#BDD0DF]">{swatch.hex}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-3 border-t border-white/15 pt-6">
                  <p className="text-xs font-medium tracking-[0.08em] text-[#BDD0DF]">Credits</p>
                  <dl className="space-y-2 text-xs">
                    {project.credits.map((credit) => (
                      <div key={credit.role} className="flex items-baseline justify-between gap-4">
                        <dt className="text-[#BDD0DF]">{credit.role}</dt>
                        <dd className="text-right text-white">{credit.name}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>

            {/* Bottom prev / next campaign navigation */}
            {prevProject && nextProject && (
              <div className="mt-14 grid grid-cols-1 gap-4 border-t border-white/15 pt-8 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => onSelectProject(prevProject)}
                  className="group flex items-center justify-between border border-white/15 p-5 text-left transition-colors duration-200 hover:border-white/45 hover:bg-white/[0.04]"
                >
                  <div>
                    <span className="block text-xs text-[#BDD0DF]">Previous Campaign</span>
                    <span className="mt-1 block font-serif text-2xl font-light text-white">
                      {prevProject.client} — {prevProject.title}
                    </span>
                  </div>
                  <ArrowLeft
                    className="h-5 w-5 shrink-0 text-white/70 transition-transform duration-200 group-hover:-translate-x-1"
                    strokeWidth={1.35}
                    aria-hidden="true"
                  />
                </button>

                <button
                  type="button"
                  onClick={() => onSelectProject(nextProject)}
                  className="group flex items-center justify-between border border-white/15 p-5 text-left transition-colors duration-200 hover:border-white/45 hover:bg-white/[0.04]"
                >
                  <div>
                    <span className="block text-xs text-[#BDD0DF]">Next Campaign</span>
                    <span className="mt-1 block font-serif text-2xl font-light text-white">
                      {nextProject.client} — {nextProject.title}
                    </span>
                  </div>
                  <ArrowRight
                    className="h-5 w-5 shrink-0 text-white/70 transition-transform duration-200 group-hover:translate-x-1"
                    strokeWidth={1.35}
                    aria-hidden="true"
                  />
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
