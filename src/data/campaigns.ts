import heroCoastalImg from '../assets/images/hero_campaign_coastal_1796100202174.jpg';
import prSilhouetteImg from '../assets/images/editorial_pr_silhouette_1796100204476.jpg';
import designStillLifeImg from '../assets/images/editorial_design_stilllife_1796100205276.jpg';
import socialMovementImg from '../assets/images/editorial_social_movement_1796100205701.jpg';
import atelierMonochromeImg from '../assets/images/portfolio_atelier_monochrome_1796100206007.jpg';
import jewelrySculpturalImg from '../assets/images/portfolio_jewelry_sculptural_1796100206590.jpg';

export type PageRoute = 'home' | 'design';

export type DesignCategory =
  | 'All Work'
  | 'Campaign Direction'
  | 'Brand Identity'
  | 'Editorial & Lookbooks'
  | 'Digital & Packaging';

export interface GalleryFrame {
  id: string;
  src: string;
  alt: string;
  caption: string;
  plateNumber: string;
  cropPosition?: string;
}

export interface CampaignProject {
  id: string;
  slug: string;
  index: string;
  title: string;
  client: string;
  year: string;
  category: Exclude<DesignCategory, 'All Work'>;
  location: string;
  coverImage: string;
  coverAlt: string;
  aspect: 'wide' | 'portrait' | 'landscape';
  summary: string;
  challenge: string;
  direction: string;
  deliverables: string[];
  credits: { role: string; name: string }[];
  outcome: string;
  palette: { hex: string; name: string }[];
  gallery: GalleryFrame[];
}

export interface DisciplineItem {
  id: 'pr' | 'design' | 'social';
  index: string;
  label: string;
  title: string;
  statement: string;
  capabilities: string[];
  proofMetric: string;
  proofContext: string;
}

export const IMAGES = {
  heroCoastal: heroCoastalImg,
  prSilhouette: prSilhouetteImg,
  designStillLife: designStillLifeImg,
  socialMovement: socialMovementImg,
  atelierMonochrome: atelierMonochromeImg,
  jewelrySculptural: jewelrySculpturalImg,
} as const;

export const DESIGN_CATEGORIES: DesignCategory[] = [
  'All Work',
  'Campaign Direction',
  'Brand Identity',
  'Editorial & Lookbooks',
  'Digital & Packaging',
];

export const DISCIPLINES: DisciplineItem[] = [
  {
    id: 'pr',
    index: '01',
    label: 'PR',
    title: 'Public Relations & Press Placement',
    statement:
      'Strategic press positioning, Paris and Mumbai showroom curation, and long-horizon cultural placement across global print and digital fashion titles.',
    capabilities: [
      'Global Editorial & Magazine Placement',
      'VIP Dressing & Red Carpet Styling',
      'Showroom & Press Preview Curation',
      'Cultural Partnerships & Salon Dinners',
    ],
    proofMetric: '140+',
    proofContext: 'Tier-1 print & digital features secured annually',
  },
  {
    id: 'design',
    index: '02',
    label: 'DESIGN',
    title: 'Creative Direction & Brand Design',
    statement:
      'Complete visual worlds for emerging and heritage fashion houses—from identity typography and tactile packaging to seasonal campaign art direction.',
    capabilities: [
      'Brand Identity & Typography Systems',
      'Seasonal Campaign Art Direction',
      'Print Monographs & Lookbook Design',
      'Digital Flagships & Packaging Architecture',
    ],
    proofMetric: '38',
    proofContext: 'Fashion, beauty & lifestyle houses shaped since 2021',
  },
  {
    id: 'social',
    index: '03',
    label: 'SOCIAL',
    title: 'Social Strategy & Moving Editorial',
    statement:
      'Editorial-grade visual storytelling built for modern cultural momentum, blending short-form fashion film, creator casting, and community curation.',
    capabilities: [
      'Short-Form Campaign Film & Motion',
      'Social Grid Art Direction & Publishing',
      'Tastemaker & Cultural Casting',
      'Launch Momentum & Runway Coverage',
    ],
    proofMetric: '24M+',
    proofContext: 'Organic campaign impressions across partner launches',
  },
];

export const DESIGN_PROJECTS: CampaignProject[] = [
  {
    id: 'maison-solis',
    slug: 'maison-solis-coastal-resort',
    index: '01',
    title: 'Coastal Resort ’26',
    client: 'Maison Solis',
    year: '2026',
    category: 'Campaign Direction',
    location: 'Mallorca, Spain',
    coverImage: IMAGES.heroCoastal,
    coverAlt:
      'Two models in sculptural ivory linen tailoring and a slate-blue architectural trench overlooking a deep navy sea on a sunlit limestone terrace',
    aspect: 'wide',
    summary:
      'Global resort campaign direction, casting, and print monograph capturing architectural linen and slate tailoring against Mediterranean limestone.',
    challenge:
      'Maison Solis needed to transition from an atelier-only showroom label into a globally recognized resortwear house without losing its quiet architectural restraint.',
    direction:
      'We anchored the visual language around late-afternoon limestone shadows and deep marine horizon tones, pairing raw medium-format photography with wide negative-space typography across print and digital.',
    deliverables: [
      'Campaign Art Direction',
      'Location & Talent Casting',
      '64-Page Print Lookbook',
      'Global Retail Window System',
    ],
    credits: [
      { role: 'Creative Direction', name: 'Cultre Boat Studio' },
      { role: 'Photography', name: 'Camille Laurent' },
      { role: 'Styling', name: 'Rhea Kapoor' },
      { role: 'Set Production', name: 'Palma Atelier' },
    ],
    outcome: '+185% wholesale showroom appointments across Paris and Milan within 6 weeks of release',
    palette: [
      { hex: '#294A63', name: 'Marine Slate' },
      { hex: '#EAE5DA', name: 'Raw Linen' },
      { hex: '#496378', name: 'Harbor Coat' },
      { hex: '#C6B7A0', name: 'Limestone' },
    ],
    gallery: [
      {
        id: 'ms-1',
        src: IMAGES.heroCoastal,
        alt: 'Full coastal resort campaign hero featuring ivory linen and slate trench coats',
        caption: 'Plate 01 — Opening horizon spread photographed at Cap de Formentor, late afternoon.',
        plateNumber: '01 / 03',
        cropPosition: 'object-center',
      },
      {
        id: 'ms-2',
        src: IMAGES.socialMovement,
        alt: 'Model walking through modernist concrete colonnade in flowing sand silk coat',
        caption: 'Plate 02 — Motion study through coastal travertine arches for digital flagship.',
        plateNumber: '02 / 03',
        cropPosition: 'object-top',
      },
      {
        id: 'ms-3',
        src: IMAGES.designStillLife,
        alt: 'Embossed cotton lookbook and silk textiles resting on travertine slab',
        caption: 'Plate 03 — Tactile press kit and blind-debossed resort monograph.',
        plateNumber: '03 / 03',
        cropPosition: 'object-center',
      },
    ],
  },
  {
    id: 'atelier-vera',
    slug: 'atelier-vera-pleated-architecture',
    index: '02',
    title: 'Pleated Architecture',
    client: 'Atelier Véra',
    year: '2026',
    category: 'Editorial & Lookbooks',
    location: 'Paris, France',
    coverImage: IMAGES.prSilhouette,
    coverAlt:
      'Editorial fashion portrait of a model in a sculptural pleated off-white silk overcoat against a deep steel-blue textured plaster wall',
    aspect: 'portrait',
    summary:
      'Autumn/Winter couture lookbook, showroom press dossier, and sculptural studio portraiture celebrating hand-pleated silk volumes.',
    challenge:
      'Atelier Véra’s intricate micro-pleating often flattened under conventional studio strobes. The editorial system needed to convey weight, drape, and textile craft at a glance.',
    direction:
      'Shot exclusively with raking natural daylight across hand-troweled slate plaster walls, allowing every fold in the ivory silk to register like carved marble.',
    deliverables: [
      'Editorial Photography Direction',
      'Paris Showroom Press Dossier',
      'Limited Numbered Print Edition',
      'Invitation & Seating Typography',
    ],
    credits: [
      { role: 'Art Direction', name: 'Cultre Boat Studio' },
      { role: 'Photography', name: 'Soren Lindqvist' },
      { role: 'Editorial Design', name: 'Meera Nair' },
      { role: 'Casting', name: 'Studio Marais' },
    ],
    outcome: 'Featured across 42 international print and digital fashion titles during Paris Fashion Week',
    palette: [
      { hex: '#38576D', name: 'Atelier Plaster' },
      { hex: '#F3EFE6', name: 'Pleated Silk' },
      { hex: '#1B2D3B', name: 'Window Shadow' },
      { hex: '#B9C3C9', name: 'Brushed Silver' },
    ],
    gallery: [
      {
        id: 'av-1',
        src: IMAGES.prSilhouette,
        alt: 'Model wearing sculptural pleated ivory silk coat against textured blue wall',
        caption: 'Plate 01 — Look 04 pleated silk overcoat photographed in natural northern studio light.',
        plateNumber: '01 / 03',
        cropPosition: 'object-top',
      },
      {
        id: 'av-2',
        src: IMAGES.atelierMonochrome,
        alt: 'Monochrome silver-gelatin portrait of structured double-breasted couture jacket',
        caption: 'Plate 02 — Monochrome tailoring study included in the numbered press portfolio.',
        plateNumber: '02 / 03',
        cropPosition: 'object-top',
      },
      {
        id: 'av-3',
        src: IMAGES.designStillLife,
        alt: 'Ivory linen book and dark navy silk detail on travertine',
        caption: 'Plate 03 — Tactile monograph binding and custom showroom press folio.',
        plateNumber: '03 / 03',
        cropPosition: 'object-center',
      },
    ],
  },
  {
    id: 'nuit-de-pierre',
    slug: 'nuit-de-pierre-tactile-identity',
    index: '03',
    title: 'Tactile Identity & Monograph',
    client: 'Nuit de Pierre',
    year: '2025',
    category: 'Brand Identity',
    location: 'Grasse & London',
    coverImage: IMAGES.designStillLife,
    coverAlt:
      'Minimalist luxury still life with an embossed ivory cotton-paper monograph, frosted glass fragrance bottle, and dark navy silk scarf on travertine stone',
    aspect: 'landscape',
    summary:
      'Complete brand architecture, blind-debossed monograph packaging, and object photography for an independent botanical fragrance and silk house.',
    challenge:
      'Launch a debut luxury fragrance and home object collection with zero reliance on loud logo stamping—letting materiality carry instant brand recognition.',
    direction:
      'We paired uncoated 600gsm cotton stocks, blind botanical debossing, and acid-etched glass flacons with disciplined serif typography inspired by 1960s gallery catalogs.',
    deliverables: [
      'Visual Identity & Wordmark',
      'Flacon & Rigid Box Packaging',
      'Still-Life Campaign Photography',
      'Art-Directed E-Commerce System',
    ],
    credits: [
      { role: 'Brand & Packaging', name: 'Cultre Boat Studio' },
      { role: 'Still-Life Photography', name: 'Elena Rostova' },
      { role: 'Print Production', name: 'Ateliers du Papier' },
      { role: 'Object Styling', name: 'Julian Vance' },
    ],
    outcome: 'Debut 3,500-unit numbered fragrance edition sold out within 19 days of launch',
    palette: [
      { hex: '#16283B', name: 'Midnight Silk' },
      { hex: '#EFECE2', name: 'Cotton Stock' },
      { hex: '#CFC5B4', name: 'Travertine' },
      { hex: '#8F8A81', name: 'Brushed Pewter' },
    ],
    gallery: [
      {
        id: 'np-1',
        src: IMAGES.designStillLife,
        alt: 'Embossed cotton monograph, frosted fragrance flacon, and dark silk on stone',
        caption: 'Plate 01 — Core object family: Eau de Parfum flacon, blind-debossed monograph, and silk square.',
        plateNumber: '01 / 03',
        cropPosition: 'object-center',
      },
      {
        id: 'np-2',
        src: IMAGES.heroCoastal,
        alt: 'Coastal limestone architectural mood reference for the brand world',
        caption: 'Plate 02 — Atmospheric world-building spread for flagship retail launch.',
        plateNumber: '02 / 03',
        cropPosition: 'object-center',
      },
      {
        id: 'np-3',
        src: IMAGES.jewelrySculptural,
        alt: 'Editorial portrait in warm golden sunlight against dusty blue wall',
        caption: 'Plate 03 — Campaign portrait exploring warm golden skin tones against cool stone.',
        plateNumber: '03 / 03',
        cropPosition: 'object-top',
      },
    ],
  },
  {
    id: 'sable-and-form',
    slug: 'sable-and-form-movement-in-stone',
    index: '04',
    title: 'Movement in Stone',
    client: 'Sable & Form',
    year: '2026',
    category: 'Campaign Direction',
    location: 'Athens, Greece',
    coverImage: IMAGES.socialMovement,
    coverAlt:
      'Fashion model mid-stride in a flowing sand silk trench coat and white trousers walking past pale concrete arches in crisp Mediterranean light',
    aspect: 'portrait',
    summary:
      'Integrated campaign direction and social-first motion series highlighting fluid tailoring against brutalist coastal arches.',
    challenge:
      'Translate the tactile ease of Sable & Form’s leather goods and silk outerwear into vertical and widescreen formats built for both print billboards and social discovery.',
    direction:
      'Every frame was composed around kinetic stride and clean architectural geometry, giving the brand an unmistakable silhouette even in split-second mobile scroll.',
    deliverables: [
      'Integrated Campaign Concept',
      '16mm Motion Vignettes',
      'Social Visual Identity & Cutdowns',
      'Out-of-Home Editorial Posters',
    ],
    credits: [
      { role: 'Creative & Social Direction', name: 'Cultre Boat Studio' },
      { role: 'Director of Photography', name: 'Nikos Petridis' },
      { role: 'Fashion Styling', name: 'Ananya Sen' },
      { role: 'Color Grading', name: 'Atelier Lumière' },
    ],
    outcome: '6.8M organic video views and 3.4x increase in flagship store traffic during launch month',
    palette: [
      { hex: '#C7B299', name: 'Sand Silk' },
      { hex: '#F4F3EF', name: 'Chalk Trouser' },
      { hex: '#8A5F3D', name: 'Saddle Calf' },
      { hex: '#3D5A73', name: 'Aegean Sky' },
    ],
    gallery: [
      {
        id: 'sf-1',
        src: IMAGES.socialMovement,
        alt: 'Model striding in sand silk coat past pale concrete colonnade',
        caption: 'Plate 01 — Signature stride frame introducing the structured calfskin tote.',
        plateNumber: '01 / 03',
        cropPosition: 'object-top',
      },
      {
        id: 'sf-2',
        src: IMAGES.heroCoastal,
        alt: 'Two models on limestone terrace beside deep blue ocean',
        caption: 'Plate 02 — Wide billboard adaptation for European airport and city placements.',
        plateNumber: '02 / 03',
        cropPosition: 'object-center',
      },
      {
        id: 'sf-3',
        src: IMAGES.prSilhouette,
        alt: 'Vertical pleated silk portrait in soft directional studio shadow',
        caption: 'Plate 03 — Companion evening capsule portrait for editorial press release.',
        plateNumber: '03 / 03',
        cropPosition: 'object-top',
      },
    ],
  },
  {
    id: 'kuroda-couture',
    slug: 'kuroda-couture-shadow-study',
    index: '05',
    title: 'Shadow Study — Tailoring Monograph',
    client: 'Kuroda Couture',
    year: '2025',
    category: 'Editorial & Lookbooks',
    location: 'Tokyo & Paris',
    coverImage: IMAGES.atelierMonochrome,
    coverAlt:
      'High-contrast black-and-white fashion editorial photograph of an avant-garde double-breasted wool blazer in dramatic studio lighting',
    aspect: 'landscape',
    summary:
      'Silver-gelatin monochrome editorial series, Paris showroom invitation suite, and archival tailoring catalog.',
    challenge:
      'Honor twenty years of sculptural Japanese tailoring with an archive publication that felt urgent and contemporary rather than nostalgic.',
    direction:
      'Stripping away color altogether, we composed high-contrast chiaroscuro studies on silver-gelatin stock, pairing sharp lapel architecture with stark Swiss-editorial grids.',
    deliverables: [
      'Monochrome Campaign Photography',
      'Hardcover Archive Book (192pp)',
      'Showroom Exhibition Graphics',
      'Embossed Press Invitations',
    ],
    credits: [
      { role: 'Editorial Direction', name: 'Cultre Boat Studio' },
      { role: 'Photography', name: 'Kenji Takahashi' },
      { role: 'Book Architecture', name: 'Cultre Boat Design' },
      { role: 'Tailoring Archive', name: 'Kuroda Atelier' },
    ],
    outcome: 'Stocked in 18 international art bookshops including Palais de Tokyo and Dover Street Market',
    palette: [
      { hex: '#141618', name: 'Obsidian Wool' },
      { hex: '#4B4E52', name: 'Silver Halide' },
      { hex: '#A7AAAC', name: 'Gelatin Mist' },
      { hex: '#F2F3F4', name: 'Gallery Paper' },
    ],
    gallery: [
      {
        id: 'kc-1',
        src: IMAGES.atelierMonochrome,
        alt: 'Black-and-white couture blazer portrait with sculptural waist tailoring',
        caption: 'Plate 01 — Sculptural double-breasted wool blazer, chiaroscuro studio print.',
        plateNumber: '01 / 03',
        cropPosition: 'object-top',
      },
      {
        id: 'kc-2',
        src: IMAGES.prSilhouette,
        alt: 'Pleated silk silhouette study in dramatic natural light',
        caption: 'Plate 02 — Structural volume comparison for the exhibition wall catalog.',
        plateNumber: '02 / 03',
        cropPosition: 'object-top',
      },
      {
        id: 'kc-3',
        src: IMAGES.designStillLife,
        alt: 'Monograph book resting on travertine surface',
        caption: 'Plate 03 — Tactile print cover specification for collector edition.',
        plateNumber: '03 / 03',
        cropPosition: 'object-center',
      },
    ],
  },
  {
    id: 'lune-optique',
    slug: 'lune-optique-sculptural-sight',
    index: '06',
    title: 'Sculptural Sight',
    client: 'Lune Optique',
    year: '2026',
    category: 'Digital & Packaging',
    location: 'Milan, Italy',
    coverImage: IMAGES.jewelrySculptural,
    coverAlt:
      'Close-up fashion portrait of a model in minimalist translucent amber-and-gold architectural eyewear and cream cashmere against a slate-blue wall',
    aspect: 'portrait',
    summary:
      'Digital flagship direction, eyewear launch portraiture, and custom leather case packaging for a Milanese optical atelier.',
    challenge:
      'Elevate independent handcrafted acetate and titanium eyewear above clinical optical retail clichés into the realm of fine jewelry.',
    direction:
      'Warm golden-hour portraits staged against matte dusty slate-blue walls bring out the translucency of amber acetate and brushed gold temples, extending seamlessly into a quiet digital flagship.',
    deliverables: [
      'Digital Flagship UX & Art Direction',
      'Optical Launch Campaign',
      'Leather Case & Box Packaging',
      'Retail Display Plinths',
    ],
    credits: [
      { role: 'Digital & Brand Design', name: 'Cultre Boat Studio' },
      { role: 'Photography', name: 'Matteo Conti' },
      { role: 'Art Styling', name: 'Claire Beaumont' },
      { role: 'Packaging Engineering', name: 'Officina Milano' },
    ],
    outcome: '+142% direct-to-consumer conversion rate in the first quarter post-redesign',
    palette: [
      { hex: '#2F4D63', name: 'Milan Slate' },
      { hex: '#D8A96B', name: 'Amber Acetate' },
      { hex: '#EFE8DC', name: 'Ribbed Cashmere' },
      { hex: '#1F3342', name: 'Deep Shadow' },
    ],
    gallery: [
      {
        id: 'lo-1',
        src: IMAGES.jewelrySculptural,
        alt: 'Model wearing amber and brushed-gold architectural eyewear in sunlight',
        caption: 'Plate 01 — Frame 07 in translucent honey acetate and brushed titanium bridge.',
        plateNumber: '01 / 03',
        cropPosition: 'object-top',
      },
      {
        id: 'lo-2',
        src: IMAGES.designStillLife,
        alt: 'Minimalist luxury packaging and embossed monograph on honed stone',
        caption: 'Plate 02 — Uncoated rigid presentation box and embossed optical care booklet.',
        plateNumber: '02 / 03',
        cropPosition: 'object-center',
      },
      {
        id: 'lo-3',
        src: IMAGES.socialMovement,
        alt: 'Full-length styling look with sunglasses in Mediterranean sunlight',
        caption: 'Plate 03 — Lifestyle editorial look for digital lookbook and social launch.',
        plateNumber: '03 / 03',
        cropPosition: 'object-top',
      },
    ],
  },
];

export const CLIENT_ROSTER = [
  'Maison Solis',
  'Atelier Véra',
  'Nuit de Pierre',
  'Sable & Form',
  'Kuroda Couture',
  'Lune Optique',
  'Vespera Cashmere',
  'Onda Ceramics',
];
