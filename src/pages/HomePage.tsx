import { motion } from 'motion/react';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  CLIENT_ROSTER,
  DESIGN_PROJECTS,
  DISCIPLINES,
  IMAGES,
  type CampaignProject,
  type PageRoute,
} from '../data/campaigns';
import { EditorialImage } from '../components/EditorialImage';

interface HomePageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onSelectProject: (project: CampaignProject) => void;
  onOpenInquiry: (defaultDiscipline?: string) => void;
}

export function HomePage({ onNavigate, onSelectProject, onOpenInquiry }: HomePageProps) {
  const maisonSolis = DESIGN_PROJECTS[0];
  const atelierVera = DESIGN_PROJECTS[1];
  const nuitDePierre = DESIGN_PROJECTS[2];
  const sableAndForm = DESIGN_PROJECTS[3];
  const kurodaCouture = DESIGN_PROJECTS[4];
  const luneOptique = DESIGN_PROJECTS[5];

  const scrollToCollage = () => {
    const el = document.getElementById('editorial-collage');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-[#294A63] text-white">
      {/* 1. Full-Screen Fashion Campaign Hero */}
      <section
        aria-label="Cultre Boat featured campaign"
        className="relative flex min-h-[92svh] w-full flex-col justify-end overflow-hidden"
      >
        <div className="absolute inset-0">
          <EditorialImage
            src={IMAGES.heroCoastal}
            alt="Cultre Boat coastal luxury fashion campaign featuring sculptural ivory linen tailoring and a slate architectural trench coat overlooking a deep navy sea"
            fallbackTitle="Cultre Boat — Resort Campaign"
            className="h-full w-full"
            imgClassName="object-center scale-[1.01]"
            priority
          />
          {/* Measured scrim dissolving cleanly into the #294A63 deep navy canvas */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#294A63] via-[#1B3447]/35 to-[#142736]/45"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pt-32 pb-12 md:px-10 md:pb-16 lg:px-14 lg:pb-20">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-8 space-y-5"
            >
              <p className="text-xs font-medium tracking-[0.14em] text-[#EBF0F4]">
                Fashion &amp; Lifestyle Agency · Paris · Mumbai · London
              </p>
              <h1 className="font-serif text-[clamp(3.25rem,8vw,7rem)] font-light leading-[0.93] tracking-[-0.025em] text-white editorial-float-shadow">
                Culture crafted in silhouette, print, and motion.
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-4 flex flex-col items-start gap-6 lg:items-end lg:text-right"
            >
              <p className="max-w-sm text-[15px] leading-relaxed text-[#EBF0F4]">
                Cultre Boat partners with contemporary fashion, beauty, and object houses to shape
                enduring press presence, design systems, and social film.
              </p>

              <div className="flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => onNavigate('design')}
                  className="inline-flex items-center gap-2.5 bg-white px-6 py-3.5 text-xs font-semibold tracking-[0.06em] text-[#1E384D] whitespace-nowrap transition-opacity duration-200 hover:opacity-90"
                >
                  <span>Explore Design Portfolio</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={scrollToCollage}
                  aria-label="Scroll to editorial collage"
                  className="inline-flex h-11 w-11 items-center justify-center border border-white/40 text-white transition-colors duration-200 hover:border-white hover:bg-white hover:text-[#1E384D]"
                >
                  <ArrowDown className="h-4 w-4" strokeWidth={1.4} aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          </div>

          {/* Subtle hero campaign credit strip */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/20 pt-5 text-xs text-[#EBF0F4]/85">
            <button
              type="button"
              onClick={() => onSelectProject(maisonSolis)}
              className="inline-flex items-center gap-2 transition-opacity hover:opacity-75"
            >
              <span>Featured Campaign: Maison Solis — Coastal Resort ’26</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            </button>
            <span className="tabular-nums">PR · Design · Social</span>
          </div>
        </div>
      </section>

      {/* 2. Signature Asymmetric Editorial Collage with Oversized Floating PR, DESIGN, SOCIAL */}
      <section
        id="editorial-collage"
        aria-label="Editorial showcase collage"
        className="mx-auto max-w-[1440px] scroll-mt-20 overflow-x-clip px-6 py-20 md:scroll-mt-24 md:px-10 md:py-28 lg:px-14 lg:py-36"
      >
        {/* CHAPTER I — PR */}
        <div
          id="collage-pr"
          className="relative grid scroll-mt-24 grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-8"
        >
          {/* Vertical Editorial Portrait */}
          <div className="md:col-span-6 md:col-start-1">
            <button
              type="button"
              onClick={() => onSelectProject(atelierVera)}
              className="group block w-full text-left"
            >
              <div className="aspect-[3/4] w-full overflow-hidden border border-white/10">
                <EditorialImage
                  src={atelierVera.coverImage}
                  alt={atelierVera.coverAlt}
                  fallbackTitle={atelierVera.client}
                  className="h-full w-full"
                  imgClassName="object-top group-hover:scale-[1.04]"
                />
              </div>
              <div className="mt-4 flex items-center justify-between gap-4 text-xs text-[#BDD0DF]">
                <span>
                  {atelierVera.index} · {atelierVera.client} · {atelierVera.location}
                </span>
                <span className="inline-flex items-center gap-1 text-white transition-transform duration-200 group-hover:translate-x-0.5">
                  <span>View Study</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                </span>
              </div>
            </button>
          </div>

          {/* Oversized Floating PR Typography + Editorial Copy */}
          <div className="relative z-10 md:col-span-6 md:-ml-12 md:pl-4 lg:-ml-20 lg:pl-6 xl:-ml-28">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6"
            >
              <h2 className="font-serif text-[clamp(5rem,13vw,11.5rem)] font-light leading-[0.82] tracking-[-0.03em] text-white editorial-float-shadow select-none">
                PR
              </h2>

              <div className="max-w-md space-y-5 md:ml-14 lg:ml-24 xl:ml-32">
                <p className="text-[15px] leading-relaxed text-[#EBF0F4]">
                  Quiet influence with global editorial reach. We position fashion and lifestyle
                  houses inside the world’s most respected print publications, Paris showrooms, and
                  private cultural salons.
                </p>

                <div className="flex items-baseline gap-4 border-t border-white/15 pt-4">
                  <span className="font-serif text-3xl font-light tabular-nums text-white">
                    140+
                  </span>
                  <span className="text-xs leading-snug text-[#BDD0DF]">
                    Tier-1 editorial features &amp; VIP placements secured each year
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProject(atelierVera)}
                  className="inline-flex items-center gap-2 border-b border-white/45 pb-1 text-sm font-medium text-white transition-opacity duration-200 hover:opacity-75"
                >
                  <span>Inspect Atelier Véra Press Dossier</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* CHAPTER II — DESIGN */}
        <div
          id="collage-design"
          className="relative mt-24 grid scroll-mt-24 grid-cols-1 gap-10 md:mt-32 md:grid-cols-12 md:gap-8 lg:mt-44"
        >
          {/* Floating Monumental DESIGN Heading anchored over the asymmetric split */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-20 flex flex-col gap-5 md:col-span-12 md:-mb-10 md:flex-row md:items-end md:justify-between lg:-mb-16 xl:-mb-20"
          >
            <button
              type="button"
              onClick={() => onNavigate('design')}
              className="group text-left"
              aria-label="Open Design Portfolio page"
            >
              <span className="block font-serif text-[clamp(4.25rem,12vw,10.75rem)] font-light leading-[0.82] tracking-[-0.03em] text-white editorial-float-shadow transition-opacity duration-200 group-hover:opacity-85">
                DESIGN
              </span>
            </button>

            <div className="max-w-sm space-y-3 md:pb-4 lg:pb-6">
              <p className="text-[15px] leading-relaxed text-[#EBF0F4]">
                Identity typography, tactile monographs, seasonal art direction, and digital
                flagships crafted with collector-grade restraint.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('design')}
                className="inline-flex items-center gap-2 border-b border-white/55 pb-1 text-sm font-medium text-white transition-opacity duration-200 hover:opacity-75"
              >
                <span>Enter Design Portfolio (06 Projects)</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>
          </motion.div>

          {/* Left Masonry Frame — Tactile Still Life */}
          <div className="md:col-span-7 md:pt-6 lg:pt-8">
            <button
              type="button"
              onClick={() => onSelectProject(nuitDePierre)}
              className="group block w-full text-left"
            >
              <div className="aspect-[4/3] w-full overflow-hidden border border-white/10">
                <EditorialImage
                  src={nuitDePierre.coverImage}
                  alt={nuitDePierre.coverAlt}
                  fallbackTitle={nuitDePierre.client}
                  className="h-full w-full"
                  imgClassName="object-center group-hover:scale-[1.04]"
                />
              </div>
              <div className="mt-4 flex items-center justify-between gap-4 text-xs text-[#BDD0DF]">
                <span>
                  {nuitDePierre.index} · {nuitDePierre.client} · {nuitDePierre.category}
                </span>
                <span className="inline-flex items-center gap-1 text-white">
                  <span>View Monograph</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                </span>
              </div>
            </button>
          </div>

          {/* Right Staggered Offset Masonry Frame — Monochrome Atelier */}
          <div className="md:col-span-5 md:mt-20 lg:mt-32">
            <button
              type="button"
              onClick={() => onSelectProject(kurodaCouture)}
              className="group block w-full text-left"
            >
              <div className="aspect-[4/3] w-full overflow-hidden border border-white/10">
                <EditorialImage
                  src={kurodaCouture.coverImage}
                  alt={kurodaCouture.coverAlt}
                  fallbackTitle={kurodaCouture.client}
                  className="h-full w-full"
                  imgClassName="object-top group-hover:scale-[1.04]"
                />
              </div>
              <div className="mt-4 flex items-center justify-between gap-4 text-xs text-[#BDD0DF]">
                <span>
                  {kurodaCouture.index} · {kurodaCouture.client} · {kurodaCouture.location}
                </span>
                <span className="inline-flex items-center gap-1 text-white">
                  <span>View Archive</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                </span>
              </div>
            </button>
          </div>
        </div>

        {/* CHAPTER III — SOCIAL */}
        <div
          id="collage-social"
          className="relative mt-24 grid scroll-mt-24 grid-cols-1 items-start gap-10 md:mt-32 md:grid-cols-12 md:gap-8 lg:mt-44"
        >
          {/* Left Column: Oversized SOCIAL Headline + Copy + Secondary Offset Eyewear Portrait */}
          <div className="relative z-10 space-y-12 md:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6 md:-mr-14 lg:-mr-24 xl:-mr-32"
            >
              <h2 className="font-serif text-[clamp(4.5rem,12vw,10.5rem)] font-light leading-[0.82] tracking-[-0.03em] text-white editorial-float-shadow select-none">
                SOCIAL
              </h2>

              <div className="max-w-md space-y-5">
                <p className="text-[15px] leading-relaxed text-[#EBF0F4]">
                  Moving imagery, cultural casting, and social publishing rhythms designed like a
                  monthly magazine—never disposable feed filler.
                </p>

                <div className="flex items-baseline gap-4 border-t border-white/15 pt-4">
                  <span className="font-serif text-3xl font-light tabular-nums text-white">
                    24M+
                  </span>
                  <span className="text-xs leading-snug text-[#BDD0DF]">
                    Organic campaign impressions across fashion and lifestyle launches
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProject(sableAndForm)}
                  className="inline-flex items-center gap-2 border-b border-white/45 pb-1 text-sm font-medium text-white transition-opacity duration-200 hover:opacity-75"
                >
                  <span>Explore Sable &amp; Form Motion Series</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>
            </motion.div>

            {/* Staggered Secondary Vertical Frame */}
            <div className="max-w-sm pt-2 md:ml-4 lg:ml-10">
              <button
                type="button"
                onClick={() => onSelectProject(luneOptique)}
                className="group block w-full text-left"
              >
                <div className="aspect-[3/4] w-full overflow-hidden border border-white/10">
                  <EditorialImage
                    src={luneOptique.coverImage}
                    alt={luneOptique.coverAlt}
                    fallbackTitle={luneOptique.client}
                    className="h-full w-full"
                    imgClassName="object-top group-hover:scale-[1.04]"
                  />
                </div>
                <div className="mt-4 flex items-center justify-between gap-4 text-xs text-[#BDD0DF]">
                  <span>
                    {luneOptique.index} · {luneOptique.client} · {luneOptique.location}
                  </span>
                  <span className="inline-flex items-center gap-1 text-white">
                    <span>View Campaign</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                </div>
              </button>
            </div>
          </div>

          {/* Right Column: Tall Kinetic Fashion Movement Photograph */}
          <div className="md:col-span-6 md:mt-12 lg:mt-16">
            <button
              type="button"
              onClick={() => onSelectProject(sableAndForm)}
              className="group block w-full text-left"
            >
              <div className="aspect-[3/4] w-full overflow-hidden border border-white/10">
                <EditorialImage
                  src={sableAndForm.coverImage}
                  alt={sableAndForm.coverAlt}
                  fallbackTitle={sableAndForm.client}
                  className="h-full w-full"
                  imgClassName="object-top group-hover:scale-[1.04]"
                />
              </div>
              <div className="mt-4 flex items-center justify-between gap-4 text-xs text-[#BDD0DF]">
                <span>
                  {sableAndForm.index} · {sableAndForm.client} · {sableAndForm.location}
                </span>
                <span className="inline-flex items-center gap-1 text-white">
                  <span>View Campaign</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                </span>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* 3. Editorial Discipline Index & Agency Practice */}
      <section
        id="disciplines"
        aria-labelledby="disciplines-heading"
        className="scroll-mt-16 border-t border-white/15 bg-[#234157] md:scroll-mt-20"
      >
        <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-10 md:py-28 lg:px-14">
          <div className="mb-14 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-3">
              <p className="text-xs font-medium tracking-[0.12em] text-[#BDD0DF]">
                Agency Disciplines
              </p>
              <h2
                id="disciplines-heading"
                className="font-serif text-4xl font-light tracking-[-0.02em] text-white sm:text-5xl"
              >
                Three practices, one editorial voice.
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('design')}
              className="inline-flex items-center gap-2 border-b border-white/45 pb-1 text-sm font-medium text-white self-start lg:self-auto transition-opacity hover:opacity-75"
            >
              <span>Browse Selected Design Work</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          <div className="divide-y divide-white/15 border-y border-white/15">
            {DISCIPLINES.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-1 gap-8 py-10 lg:grid-cols-12 lg:items-start lg:py-12"
              >
                <div className="lg:col-span-4 flex items-baseline gap-5">
                  <span className="text-xs font-medium tabular-nums text-[#BDD0DF]">
                    {item.index}.
                  </span>
                  <div>
                    <h3 className="font-serif text-3xl font-light text-white sm:text-4xl">
                      {item.label}
                    </h3>
                    <p className="mt-1 text-xs text-[#BDD0DF]">{item.title}</p>
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-5">
                  <p className="text-[15px] leading-relaxed text-[#EBF0F4]">{item.statement}</p>
                  <ul className="grid grid-cols-1 gap-2 text-xs text-[#BDD0DF] sm:grid-cols-2">
                    {item.capabilities.map((cap) => (
                      <li key={cap} className="flex items-center gap-2">
                        <span aria-hidden="true" className="text-white/40">
                          —
                        </span>
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-3 flex flex-row items-baseline justify-between gap-4 border-t border-white/10 pt-5 lg:flex-col lg:items-end lg:border-t-0 lg:pt-0 lg:text-right">
                  <div>
                    <span className="block font-serif text-4xl font-light tabular-nums text-white">
                      {item.proofMetric}
                    </span>
                    <span className="mt-1 block max-w-[200px] text-xs leading-snug text-[#BDD0DF]">
                      {item.proofContext}
                    </span>
                  </div>

                  {item.id === 'design' ? (
                    <button
                      type="button"
                      onClick={() => onNavigate('design')}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-white underline decoration-white/35 underline-offset-4 hover:decoration-white"
                    >
                      <span>Open Portfolio</span>
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onOpenInquiry(item.label)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-white underline decoration-white/35 underline-offset-4 hover:decoration-white"
                    >
                      <span>Inquire for {item.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Studio Philosophy, Selected Houses & Conversion Band */}
      <section
        id="studio"
        aria-labelledby="studio-heading"
        className="mx-auto max-w-[1440px] scroll-mt-16 px-6 py-24 md:scroll-mt-20 md:px-10 md:py-28 lg:px-14"
      >
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs font-medium tracking-[0.12em] text-[#BDD0DF]">Selected Houses</p>
            <ul
              aria-label="Selected client houses"
              className="flex flex-wrap items-baseline gap-x-8 gap-y-3"
            >
              {CLIENT_ROSTER.map((house) => (
                <li
                  key={house}
                  className="font-serif text-2xl font-light text-white/90 sm:text-3xl"
                >
                  {house}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 space-y-6 border-t border-white/15 pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
            <h2
              id="studio-heading"
              className="font-serif text-3xl font-light leading-tight text-white sm:text-4xl"
            >
              Preparing your next season, lookbook, or brand world?
            </h2>
            <p className="text-sm leading-relaxed text-[#BDD0DF]">
              We work with a focused roster of independent luxury labels each quarter across Paris,
              Mumbai, and London.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenInquiry('Integrated')}
                className="inline-flex items-center gap-2 bg-white px-6 py-3.5 text-xs font-semibold tracking-[0.06em] text-[#1E384D] whitespace-nowrap transition-opacity duration-200 hover:opacity-90"
              >
                <span>Schedule Studio Introduction</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('design')}
                className="inline-flex items-center gap-2 border border-white/35 px-6 py-3.5 text-xs font-medium tracking-[0.06em] text-white whitespace-nowrap transition-colors duration-200 hover:border-white hover:bg-white/10"
              >
                <span>View Design Archive</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
