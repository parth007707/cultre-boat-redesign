import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowUpRight, LayoutGrid, List } from 'lucide-react';
import {
  DESIGN_CATEGORIES,
  DESIGN_PROJECTS,
  type CampaignProject,
  type DesignCategory,
  type PageRoute,
} from '../data/campaigns';
import { EditorialImage } from '../components/EditorialImage';

interface DesignPortfolioPageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onSelectProject: (project: CampaignProject) => void;
  onOpenInquiry: (defaultDiscipline?: string) => void;
}

export function DesignPortfolioPage({
  onNavigate,
  onSelectProject,
  onOpenInquiry,
}: DesignPortfolioPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<DesignCategory>('All Work');
  const [viewMode, setViewMode] = useState<'gallery' | 'index'>('gallery');
  const [hoveredProjectId, setHoveredProjectId] = useState<string>(DESIGN_PROJECTS[0].id);

  const filteredProjects =
    selectedCategory === 'All Work'
      ? DESIGN_PROJECTS
      : DESIGN_PROJECTS.filter((project) => project.category === selectedCategory);

  const flagshipProject =
    selectedCategory === 'All Work' && viewMode === 'gallery' ? filteredProjects[0] : null;
  const masonryProjects = flagshipProject ? filteredProjects.slice(1) : filteredProjects;

  const activePreviewProject =
    filteredProjects.find((p) => p.id === hoveredProjectId) ?? filteredProjects[0];

  return (
    <div className="min-h-screen bg-[#294A63] pt-24 text-white md:pt-28">
      {/* Portfolio Editorial Header */}
      <section className="mx-auto max-w-[1440px] px-6 pt-8 pb-12 md:px-10 md:pt-12 md:pb-16 lg:px-14">
        <div className="mb-8">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.06em] text-[#BDD0DF] transition-colors duration-200 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            <span>Back to Cultre Boat</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-8 border-b border-white/15 pb-12 lg:grid-cols-12 lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-4"
          >
            <p className="text-xs font-medium tracking-[0.12em] text-[#BDD0DF]">
              Selected Campaigns · 2025 — 2026
            </p>
            <h1 className="font-serif text-[clamp(3.75rem,9vw,7.25rem)] font-light leading-[0.88] tracking-[-0.03em] text-white">
              Design
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-4"
          >
            <p className="max-w-md text-[15px] leading-relaxed text-[#EBF0F4]">
              Campaign direction, editorial monographs, brand identities, and tactile packaging
              created for contemporary fashion and lifestyle houses.
            </p>
            <p className="text-xs tabular-nums text-[#BDD0DF]">
              Showing {String(filteredProjects.length).padStart(2, '0')} of{' '}
              {String(DESIGN_PROJECTS.length).padStart(2, '0')} archived studies · Select any
              campaign to inspect full plates &amp; credits
            </p>
          </motion.div>
        </div>

        {/* Interactive Filter & View Mode Toolbar */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="group"
            aria-label="Filter design portfolio by category"
            className="flex flex-wrap items-center gap-2"
          >
            {DESIGN_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`border px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    active
                      ? 'border-white bg-white text-[#1E384D]'
                      : 'border-white/20 bg-transparent text-white/80 hover:border-white/55 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div
            role="group"
            aria-label="Portfolio view mode"
            className="inline-flex items-center self-start border border-white/20 p-1 lg:self-auto"
          >
            <button
              type="button"
              aria-pressed={viewMode === 'gallery'}
              onClick={() => setViewMode('gallery')}
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors duration-200 ${
                viewMode === 'gallery'
                  ? 'bg-white text-[#1E384D]'
                  : 'text-white/75 hover:text-white'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              <span>Gallery</span>
            </button>
            <button
              type="button"
              aria-pressed={viewMode === 'index'}
              onClick={() => setViewMode('index')}
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors duration-200 ${
                viewMode === 'index'
                  ? 'bg-white text-[#1E384D]'
                  : 'text-white/75 hover:text-white'
              }`}
            >
              <List className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              <span>Index</span>
            </button>
          </div>
        </div>
      </section>

      {/* GALLERY MODE */}
      {viewMode === 'gallery' ? (
        <section className="mx-auto max-w-[1440px] px-6 pb-24 md:px-10 md:pb-32 lg:px-14">
          {/* Flagship Full-Width Campaign Feature (on All Work) */}
          {flagshipProject && (
            <motion.article
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mb-20 border-b border-white/15 pb-20 md:mb-28 md:pb-24"
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-12">
                <button
                  type="button"
                  onClick={() => onSelectProject(flagshipProject)}
                  className="group lg:col-span-8 block w-full overflow-hidden border border-white/15 text-left"
                >
                  <div className="aspect-[16/10] w-full lg:h-full">
                    <EditorialImage
                      src={flagshipProject.coverImage}
                      alt={flagshipProject.coverAlt}
                      fallbackTitle={flagshipProject.client}
                      className="h-full w-full"
                      imgClassName="object-center group-hover:scale-[1.03]"
                      priority
                    />
                  </div>
                </button>

                <div className="lg:col-span-4 flex flex-col justify-between space-y-8 py-1">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#BDD0DF]">
                      <span className="tabular-nums">{flagshipProject.index}</span>
                      <span aria-hidden="true">/</span>
                      <span>Flagship Study</span>
                      <span aria-hidden="true">·</span>
                      <span>{flagshipProject.location}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{flagshipProject.year}</span>
                    </div>

                    <h2 className="font-serif text-4xl font-light leading-tight text-white sm:text-5xl">
                      {flagshipProject.client} — {flagshipProject.title}
                    </h2>

                    <p className="text-[15px] leading-relaxed text-[#EBF0F4]">
                      {flagshipProject.summary}
                    </p>
                  </div>

                  <div className="space-y-6 border-t border-white/15 pt-6">
                    <div className="space-y-1">
                      <span className="block text-xs text-[#BDD0DF]">Campaign Impact</span>
                      <p className="text-sm leading-relaxed text-white">
                        {flagshipProject.outcome}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProject(flagshipProject)}
                      className="inline-flex items-center gap-2.5 bg-white px-6 py-3.5 text-xs font-semibold tracking-[0.06em] text-[#1E384D] whitespace-nowrap transition-opacity duration-200 hover:opacity-90"
                    >
                      <span>Open Campaign Gallery (03 Plates)</span>
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.article>
          )}

          {/* Asymmetric Masonry-Style Campaign Grid */}
          <div className="grid grid-cols-1 gap-y-16 md:grid-cols-12 md:gap-x-10 lg:gap-x-14 lg:gap-y-24">
            {masonryProjects.map((project, idx) => {
              // Complementary 12-column paired editorial rhythm across both All Work and filtered views
              const isPortrait = project.aspect === 'portrait';
              const isRowStart = idx % 2 === 0;
              const partner = isRowStart ? masonryProjects[idx + 1] : masonryProjects[idx - 1];
              const partnerIsPortrait = partner ? partner.aspect === 'portrait' : false;

              let colSpanClass = 'md:col-span-6';
              if (partner) {
                if (isPortrait && !partnerIsPortrait) {
                  colSpanClass = 'md:col-span-5';
                } else if (!isPortrait && partnerIsPortrait) {
                  colSpanClass = 'md:col-span-7';
                } else {
                  colSpanClass = 'md:col-span-6';
                }
              } else {
                colSpanClass = isPortrait ? 'md:col-span-5' : 'md:col-span-7';
              }

              const staggerClass = !isRowStart ? 'md:mt-20' : '';
              const aspectClass =
                project.aspect === 'portrait'
                  ? 'aspect-[3/4]'
                  : project.aspect === 'wide'
                    ? 'aspect-[16/10]'
                    : 'aspect-[4/3]';

              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className={`${colSpanClass} ${staggerClass}`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="group block w-full text-left"
                  >
                    <div className={`relative w-full overflow-hidden border border-white/10 ${aspectClass}`}>
                      <EditorialImage
                        src={project.coverImage}
                        alt={project.coverAlt}
                        fallbackTitle={project.client}
                        className="h-full w-full"
                        imgClassName={`${
                          project.aspect === 'portrait' ? 'object-top' : 'object-center'
                        } group-hover:scale-[1.04]`}
                      />

                      {/* Subtle bottom-right hover affordance */}
                      <span
                        aria-hidden="true"
                        className="absolute right-4 bottom-4 inline-flex h-10 w-10 items-center justify-center bg-[#1E384D]/85 text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100"
                      >
                        <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                      </span>
                    </div>

                    <div className="mt-5 space-y-2">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#BDD0DF]">
                        <span className="tabular-nums">{project.index}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.location}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{project.year}</span>
                      </div>

                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="font-serif text-3xl font-light text-white transition-opacity duration-200 group-hover:opacity-80">
                          {project.client} — {project.title}
                        </h3>
                      </div>

                      <p className="max-w-lg text-sm leading-relaxed text-[#EBF0F4]/85">
                        {project.summary}
                      </p>
                    </div>
                  </button>
                </motion.article>
              );
            })}

            {masonryProjects.length % 2 === 1 && (
              <div
                className={`hidden md:flex flex-col justify-end pb-12 ${
                  masonryProjects[masonryProjects.length - 1]?.aspect === 'portrait'
                    ? 'md:col-span-6 md:col-start-7'
                    : 'md:col-span-5 md:col-start-8'
                }`}
              >
                <div className="border-t border-white/20 pt-8 max-w-md space-y-4">
                  <p className="text-xs font-medium tracking-[0.1em] text-[#BDD0DF]">
                    Archival Note
                  </p>
                  <p className="font-serif text-3xl font-light leading-snug text-white">
                    Every project is built as a tactile artifact—designed to live equally in print
                    monographs, retail architecture, and moving editorial.
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenInquiry('Design')}
                    className="inline-flex items-center gap-2 border-b border-white/45 pb-1 text-xs font-medium text-white transition-opacity hover:opacity-75"
                  >
                    <span>Request full private archive PDF</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>
      ) : (
        /* EDITORIAL ARCHIVE INDEX MODE */
        <section className="mx-auto max-w-[1440px] px-6 pb-24 md:px-10 md:pb-32 lg:px-14">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 divide-y divide-white/15 border-y border-white/15">
              {filteredProjects.map((project) => {
                const isHovered = activePreviewProject?.id === project.id;
                return (
                  <button
                    key={project.id}
                    type="button"
                    onMouseEnter={() => setHoveredProjectId(project.id)}
                    onFocus={() => setHoveredProjectId(project.id)}
                    onClick={() => onSelectProject(project)}
                    className={`group flex w-full flex-col gap-3 py-6 text-left transition-colors duration-200 sm:flex-row sm:items-baseline sm:justify-between ${
                      isHovered ? 'text-white' : 'text-white/80 hover:text-white'
                    }`}
                  >
                    <div className="flex items-baseline gap-5">
                      <span className="text-xs tabular-nums text-[#BDD0DF]">{project.index}</span>
                      <div>
                        <span className="block font-serif text-3xl font-light text-white">
                          {project.client}
                        </span>
                        <span className="mt-0.5 block text-xs text-[#BDD0DF]">
                          {project.title} · {project.category}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 pl-9 sm:pl-0 text-xs text-[#BDD0DF]">
                      <span>{project.location}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{project.year}</span>
                      <ArrowUpRight
                        className="h-4 w-4 text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Sticky Editorial Plate Preview */}
            {activePreviewProject && (
              <div className="hidden lg:block lg:col-span-5">
                <div className="sticky top-28 space-y-4">
                  <button
                    type="button"
                    onClick={() => onSelectProject(activePreviewProject)}
                    className="group block w-full text-left"
                  >
                    <div className="aspect-[4/5] w-full overflow-hidden border border-white/15">
                      <EditorialImage
                        src={activePreviewProject.coverImage}
                        alt={activePreviewProject.coverAlt}
                        fallbackTitle={activePreviewProject.client}
                        className="h-full w-full"
                        imgClassName="object-top group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="mt-4 flex items-center justify-between gap-4 text-xs text-[#BDD0DF]">
                      <span>
                        {activePreviewProject.client} — {activePreviewProject.title}
                      </span>
                      <span className="text-white underline underline-offset-4">
                        Inspect Plates
                      </span>
                    </div>
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Commission CTA Band */}
      <section className="border-t border-white/15 bg-[#234157]">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-6 py-16 md:px-10 md:py-20 lg:flex-row lg:items-center lg:justify-between lg:px-14">
          <div className="space-y-2">
            <p className="text-xs font-medium tracking-[0.1em] text-[#BDD0DF]">
              Design Commissions
            </p>
            <h2 className="font-serif text-3xl font-light text-white sm:text-4xl">
              Commission a seasonal campaign, identity, or monograph.
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onOpenInquiry('Design')}
            className="inline-flex items-center gap-2.5 self-start bg-white px-6 py-3.5 text-xs font-semibold tracking-[0.06em] text-[#1E384D] whitespace-nowrap transition-opacity duration-200 hover:opacity-90 lg:self-auto"
          >
            <span>Discuss a Design Brief</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
