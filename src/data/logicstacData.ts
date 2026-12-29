import { ClientBrandKey } from '../components/LogicstacMark';

export const IMAGES = {
  hero: '/src/assets/images/hero_studio_blur_1798507835705.jpg',
  portraitWoman: '/src/assets/images/portrait_cyan_woman_1798507837466.jpg',
  portraitMan: '/src/assets/images/portrait_cyan_man_1798507836946.jpg',
  portraitSilhouette: '/src/assets/images/portrait_cyan_silhouette_1798507839538.jpg',
  portraitMotion: '/src/assets/images/portrait_cyan_motion_1798507840457.jpg',
  testimonialVideo: '/src/assets/images/testimonial_interview_video_1798507841810.jpg',
} as const;

export interface ClientProofItem {
  id: string;
  industry: string;
  brandKey: ClientBrandKey;
  brandName: string;
  rating: string;
  summary: string;
  projectId: string;
}

export const CLIENT_PROOFS: ClientProofItem[] = [
  {
    id: 'kestrel',
    industry: 'Specialty Coffee',
    brandKey: 'kestrel',
    brandName: 'Kestrel',
    rating: '5.0',
    summary: 'Rebuilt online storefront and packaging identity, doubling recurring bean subscriptions in 90 days',
    projectId: 'kestrel-roasters',
  },
  {
    id: 'northway',
    industry: 'Field Logistics',
    brandKey: 'northway',
    brandName: 'northway',
    rating: '4.9',
    summary: 'Designed and shipped a driver dispatch web app cutting daily route scheduling time by 40%',
    projectId: 'northway-freight',
  },
  {
    id: 'clearpath',
    industry: 'Health Clinics',
    brandKey: 'clearpath',
    brandName: 'Clearpath',
    rating: '5.0',
    summary: 'Crafted a calm clinic brand mark and instant booking site that lifted monthly appointments by 52%',
    projectId: 'clearpath-dental',
  },
  {
    id: 'ledgerly',
    industry: 'Fintech Tools',
    brandKey: 'ledgerly',
    brandName: 'Ledgerly',
    rating: '4.9',
    summary: 'Built a cross-platform cashflow MVP app and identity ahead of a successful $320k angel round',
    projectId: 'ledgerly-app',
  },
];

export interface ServiceDiscipline {
  id: 'websites' | 'apps' | 'branding';
  label: string;
  description: string;
}

export const SERVICE_DISCIPLINES: ServiceDiscipline[] = [
  {
    id: 'websites',
    label: 'Websites',
    description:
      'Custom responsive websites engineered for speed, clear storytelling, and measurable inquiries without bloated templates.',
  },
  {
    id: 'apps',
    label: 'Apps',
    description:
      'Practical web and mobile applications built end-to-end — from clean interface flows to reliable APIs and store launch.',
  },
  {
    id: 'branding',
    label: 'Branding',
    description:
      'Distinctive logos, typographic palettes, and cohesive brand systems that make small businesses look unmistakable.',
  },
];

export interface ServiceAccordionItem {
  id: string;
  discipline: 'websites' | 'apps' | 'branding';
  title: string;
  summary: string;
  deliverables: string[];
  projects: { name: string; projectId: string }[];
}

export const SERVICE_ACCORDIONS: ServiceAccordionItem[] = [
  {
    id: 'website-design-dev',
    discipline: 'websites',
    title: 'Website design and development',
    summary:
      'From focused single-page launches to multi-page marketing sites and storefronts, built cleanly with modern React, TypeScript, and headless CMS tools.',
    deliverables: [
      'Custom UI/UX layout & responsive design',
      'Clean production frontend & CMS build',
      'Technical SEO, metadata & speed tuning',
      'Contact forms, analytics & domain launch',
    ],
    projects: [
      { name: 'Alder Architecture', projectId: 'alder-architecture' },
      { name: 'Kestrel Roasters', projectId: 'kestrel-roasters' },
      { name: 'Clearpath Dental', projectId: 'clearpath-dental' },
      { name: 'Fieldnote Audio', projectId: 'fieldnote-audio' },
    ],
  },
  {
    id: 'app-development',
    discipline: 'apps',
    title: 'App development',
    summary:
      'Cross-platform mobile apps and interactive web applications engineered in focused sprints so founders can ship real software to users quickly.',
    deliverables: [
      'Interactive wireframes & clickable prototypes',
      'iOS, Android & responsive web app development',
      'Authentication, database & third-party APIs',
      'QA testing, store submission & handoff docs',
    ],
    projects: [
      { name: 'Northway Freight', projectId: 'northway-freight' },
      { name: 'Ledgerly', projectId: 'ledgerly-app' },
      { name: 'Clearpath Dental', projectId: 'clearpath-dental' },
    ],
  },
  {
    id: 'logos-branding',
    discipline: 'branding',
    title: 'Logos and branding',
    summary:
      'Memorable marks and disciplined visual identities tailored to work effortlessly across websites, apps, social profiles, and physical packaging.',
    deliverables: [
      'Primary logo, icon mark & monochrome lockups',
      'Curated typography & color token palette',
      'Concise brand guidelines & usage rules',
      'Social kits, pitch deck & print assets',
    ],
    projects: [
      { name: 'Kestrel Roasters', projectId: 'kestrel-roasters' },
      { name: 'Alder Architecture', projectId: 'alder-architecture' },
      { name: 'Fieldnote Audio', projectId: 'fieldnote-audio' },
      { name: 'Ledgerly', projectId: 'ledgerly-app' },
    ],
  },
];

export interface PricingTier {
  id: 'launch' | 'growth' | 'scale';
  name: string;
  price: string;
  cadence: string;
  timeline: string;
  tagline: string;
  featured?: boolean;
  defaultScope: string;
  deliverables: string[];
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'launch',
    name: 'Launch',
    price: '$300',
    cadence: 'one-time',
    timeline: '5–7 business days',
    tagline: 'Focused essentials for solo founders and local businesses getting online fast.',
    defaultScope: 'Website Design & Dev',
    deliverables: [
      'Custom single-page website or starter logo mark',
      'Mobile-responsive layout & clean code',
      'Essential on-page SEO & working contact form',
      '2 rounds of direct studio revisions',
      'Full source files & deployment handoff',
    ],
  },
  {
    id: 'growth',
    name: 'Growth',
    price: '$750',
    cadence: 'one-time',
    timeline: '2–3 weeks',
    tagline: 'Complete multi-page website and cohesive brand identity built to convert.',
    featured: true,
    defaultScope: 'Logos & Branding',
    deliverables: [
      'Up to 6 custom designed & developed pages',
      'Full logo suite, typography & color guidelines',
      'Editable CMS for case studies or updates',
      'Performance optimization & analytics setup',
      '30 days of post-launch support included',
    ],
  },
  {
    id: 'scale',
    name: 'Scale',
    price: '$1,500',
    cadence: 'starting at',
    timeline: '4–6 weeks',
    tagline: 'End-to-end web or mobile app MVP paired with a scalable brand system.',
    defaultScope: 'App Development',
    deliverables: [
      'Custom web or cross-platform mobile app MVP',
      'Complete UI component library & brand system',
      'User auth, database & third-party API wiring',
      'Cross-device QA & accessibility verification',
      '60 days priority engineering & iteration support',
    ],
  },
];

export interface ProjectCaseStudy {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  metric1Value: string;
  metric1Label: string;
  metric2Value: string;
  metric2Label: string;
  screenTheme: 'alder' | 'kestrel' | 'northway' | 'ledgerly' | 'clearpath' | 'fieldnote';
  screenEyebrow: string;
  screenHeadline: string;
  screenSubcopy: string;
  screenCta: string;
  challenge: string;
  approach: string;
  deliverables: string[];
}

export const SELECTED_PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'alder-architecture',
    index: '01',
    title: 'Alder Architecture',
    subtitle: 'editorial web flagship & brand mark for a timber design practice',
    category: 'Website Design & Development',
    year: '2025',
    metric1Value: '+54%',
    metric1Label: 'qualified studio inquiries',
    metric2Value: '0.9s',
    metric2Label: 'mobile page load time',
    screenTheme: 'alder',
    screenEyebrow: 'ALDER',
    screenHeadline: 'Quiet spaces shaped by natural light',
    screenSubcopy:
      'Residential timber cabins and adaptive restorations designed for calm daily living across coastal and highland sites.',
    screenCta: 'Explore residences',
    challenge:
      'Alder’s previous portfolio hid finished photography behind slow galleries and gave prospective homeowners no clear way to start a consultation.',
    approach:
      'We crafted a restrained architectural wordmark, restructured case studies around daylight and materials, and built an ultra-fast static frontend with a guided brief form.',
    deliverables: ['Logo & Brand System', 'Website Design', 'Frontend Development', 'CMS Setup'],
  },
  {
    id: 'kestrel-roasters',
    index: '02',
    title: 'Kestrel Roasters',
    subtitle: 'direct-to-consumer coffee storefront & packaging identity',
    category: 'Logos, Branding & Web',
    year: '2025',
    metric1Value: '2.1x',
    metric1Label: 'monthly subscription growth',
    metric2Value: '+37%',
    metric2Label: 'mobile checkout completion',
    screenTheme: 'kestrel',
    screenEyebrow: 'KESTREL ROASTERS',
    screenHeadline: 'Single-origin lots roasted every Tuesday',
    screenSubcopy:
      'Traceable washed and honey-process coffees shipped within 24 hours of roasting, tailored to your brew method.',
    screenCta: 'Start subscription',
    challenge:
      'Customers loved Kestrel in local cafes but dropped off on mobile when trying to pick grind size and delivery cadence.',
    approach:
      'We paired a crisp geometric bird-wing monogram and tactile bag labels with a three-step mobile subscription flow.',
    deliverables: ['Brand Identity', 'Packaging Direction', 'E-commerce UX', 'Web Development'],
  },
  {
    id: 'northway-freight',
    index: '03',
    title: 'Northway Freight',
    subtitle: 'regional dispatch web app & driver check-in portal',
    category: 'App Development',
    year: '2024',
    metric1Value: '-40%',
    metric1Label: 'daily scheduling overhead',
    metric2Value: '99.8%',
    metric2Label: 'driver check-in reliability',
    screenTheme: 'northway',
    screenEyebrow: 'NORTHWAY',
    screenHeadline: 'Every regional route in one clear view',
    screenSubcopy:
      'Live manifest assignment, offline-ready proof of delivery, and instant customer ETA updates for mid-size fleets.',
    screenCta: 'View dispatch board',
    challenge:
      'Coordinators juggled spreadsheets and WhatsApp threads for 35 daily vehicles, leading to missed dock windows.',
    approach:
      'Logicstac Studio built a fast React web console and lightweight mobile driver view with one-tap status updates and photo receipts.',
    deliverables: ['Product UX', 'Web App Development', 'Mobile Driver Portal', 'API Integration'],
  },
  {
    id: 'ledgerly-app',
    index: '04',
    title: 'Ledgerly',
    subtitle: 'cross-platform cashflow app for independent contractors',
    category: 'App Development & Branding',
    year: '2025',
    metric1Value: '4.9★',
    metric1Label: 'early beta user rating',
    metric2Value: '14k',
    metric2Label: 'invoices tracked in Q1',
    screenTheme: 'ledgerly',
    screenEyebrow: 'LEDGERLY',
    screenHeadline: 'Know what you keep after every invoice',
    screenSubcopy:
      'Automatic tax set-asides, plain-English cashflow forecasts, and 15-second client reminders built for solo studios.',
    screenCta: 'Try Ledgerly',
    challenge:
      'Freelancers found enterprise accounting tools overwhelming and only wanted a clear weekly answer to what was safe to spend.',
    approach:
      'We designed a clean geometric identity and shipped a cross-platform mobile MVP with bank sync and instant invoice tracking.',
    deliverables: ['Logo & Visual Identity', 'Mobile App MVP', 'Design System', 'Launch Website'],
  },
  {
    id: 'clearpath-dental',
    index: '05',
    title: 'Clearpath Dental',
    subtitle: 'modern clinic rebrand & instant appointment booking site',
    category: 'Website Design & Branding',
    year: '2024',
    metric1Value: '+52%',
    metric1Label: 'online booking volume',
    metric2Value: '28s',
    metric2Label: 'average booking completion',
    screenTheme: 'clearpath',
    screenEyebrow: 'CLEARPATH',
    screenHeadline: 'Unrushed dental care built around clarity',
    screenSubcopy:
      'Transparent treatment pricing, evening clinic hours, and real-time online scheduling without phone hold times.',
    screenCta: 'Book appointment',
    challenge:
      'New patients hesitated to call during work hours and struggled to find clear pricing on the clinic’s outdated website.',
    approach:
      'We introduced a warm, reassuring visual identity and built an accessible website with upfront service fees and live calendar slots.',
    deliverables: ['Logo Redesign', 'Brand Guidelines', 'Website Development', 'Booking Integration'],
  },
  {
    id: 'fieldnote-audio',
    index: '06',
    title: 'Fieldnote Audio',
    subtitle: 'brand identity & product storefront for compact microphones',
    category: 'Logos, Branding & Web',
    year: '2025',
    metric1Value: '100%',
    metric1Label: 'first-batch inventory sold',
    metric2Value: '4.9',
    metric2Label: 'verified buyer rating',
    screenTheme: 'fieldnote',
    screenEyebrow: 'FIELDNOTE',
    screenHeadline: 'Pocket-sized acoustics for honest sound',
    screenSubcopy:
      'Machined aluminum USB-C condenser microphones tuned for podcasters, field recordists, and remote creators.',
    screenCta: 'Shop Model 01',
    challenge:
      'Launching a hardware startup on a lean budget while competing visually against legacy audio manufacturers.',
    approach:
      'We delivered a sharp industrial monogram, packaging templates, and a stripped-back product site with live sound samples.',
    deliverables: ['Logo & Packaging', 'Product Art Direction', 'Storefront Development'],
  },
];

export interface TestimonialItem {
  id: string;
  index: string;
  author: string;
  role: string;
  company: string;
  brandKey: ClientBrandKey;
  quote: string;
  videoDuration: string;
  videoHighlights: string[];
  thumbnail: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'daniel',
    index: '01',
    author: 'Daniel Okafor',
    role: 'Co-founder at northway',
    company: 'northway',
    brandKey: 'northway',
    quote:
      'Logicstac Studio gave us exactly what a growing operations team needs: clear fixed pricing, zero fluff, and engineers who actually listened to our dispatchers. They shipped our web console and driver portal in five weeks and cut our daily route planning almost in half.',
    videoDuration: '01:58',
    videoHighlights: [
      '00:14 — Why Northway chose a lean studio over a bloated enterprise agency',
      '00:48 — Prototyping the driver check-in app directly with fleet leads',
      '01:26 — Measured impact: 40% less daily dispatch coordination time',
    ],
    thumbnail: IMAGES.testimonialVideo,
  },
  {
    id: 'hannah',
    index: '02',
    author: 'Hannah Lind',
    role: 'Founder at Kestrel Roasters',
    company: 'Kestrel',
    brandKey: 'kestrel',
    quote:
      'We came to Logicstac Studio for a Growth package covering our logo refresh and new storefront. Within ninety days of launching, our recurring coffee subscriptions more than doubled and wholesale cafes started referencing our packaging design.',
    videoDuration: '01:44',
    videoHighlights: [
      '00:12 — Aligning our bag labels and mobile storefront under one identity',
      '00:46 — Simplifying grind and cadence selection to three taps',
      '01:18 — Doubling recurring subscription orders in the first quarter',
    ],
    thumbnail: IMAGES.testimonialVideo,
  },
  {
    id: 'samuel',
    index: '03',
    author: 'Samuel Mensah',
    role: 'Director at Clearpath Dental',
    company: 'Clearpath',
    brandKey: 'clearpath',
    quote:
      'Most web freelancers hand over a generic template and disappear. Logicstac Studio redesigned our logo, wrote crystal-clear service layouts, and built an online booking flow that lifted new patient appointments by fifty-two percent.',
    videoDuration: '01:51',
    videoHighlights: [
      '00:16 — Making dental pricing and online scheduling effortless on mobile',
      '00:52 — Going from kickoff to live site in under three weeks',
      '01:24 — +52% increase in completed online bookings',
    ],
    thumbnail: IMAGES.testimonialVideo,
  },
  {
    id: 'rachel',
    index: '04',
    author: 'Rachel Vance',
    role: 'CEO at Ledgerly',
    company: 'Ledgerly',
    brandKey: 'ledgerly',
    quote:
      'On our Scale tier, David and Nadia helped us go from rough wireframes to a polished mobile app and brand identity we could put directly in front of angel investors. That build played a major role in closing our $320k round.',
    videoDuration: '02:09',
    videoHighlights: [
      '00:19 — Scoping an honest, shippable mobile MVP in six weeks',
      '01:01 — Crafting a clean geometric brand mark contractors trust',
      '01:42 — Beta feedback and closing our initial angel round',
    ],
    thumbnail: IMAGES.testimonialVideo,
  },
  {
    id: 'owen',
    index: '05',
    author: 'Owen Gallagher',
    role: 'Principal at Alder Architecture',
    company: 'Alder',
    brandKey: 'kestrel',
    quote:
      'Logicstac Studio understood restraint immediately. They let our architectural photography breathe, tuned load speeds below one second, and delivered a portfolio site that brought in a fifty-four percent rise in serious residential inquiries.',
    videoDuration: '01:36',
    videoHighlights: [
      '00:15 — Stripping away heavy templates for editorial clarity',
      '00:49 — Sub-second mobile performance with crisp image galleries',
      '01:16 — +54% rise in qualified homeowner briefs',
    ],
    thumbnail: IMAGES.testimonialVideo,
  },
  {
    id: 'priya',
    index: '06',
    author: 'Priya Nair',
    role: 'Founder at Fieldnote Audio',
    company: 'Fieldnote',
    brandKey: 'ledgerly',
    quote:
      'Every touchpoint — our monogram, box sleeves, and product launch website — felt cohesive from day one. We sold out our entire first hardware batch in eleven days without spending a dollar on paid ads.',
    videoDuration: '01:49',
    videoHighlights: [
      '00:13 — Creating a hardware-grade visual mark on a startup budget',
      '00:54 — Embedding live raw audio demos directly on the launch page',
      '01:22 — Selling out 100% of our first production run',
    ],
    thumbnail: IMAGES.testimonialVideo,
  },
];

export type TeamDepartment = 'All Studio' | 'Design' | 'Engineering' | 'Founders';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  year: string;
  departments: TeamDepartment[];
  image: string;
  imageClass?: string;
  objectPosition?: string;
  location: string;
  bio: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'david-kato',
    name: 'David Kato',
    role: 'Co-founder & Lead Developer',
    year: '2021',
    departments: ['All Studio', 'Engineering', 'Founders'],
    image: IMAGES.portraitMan,
    imageClass: 'studio-portrait-cyan',
    objectPosition: 'center 25%',
    location: 'Kampala / Remote',
    bio: 'Leads frontend and full-stack web architecture, ensuring every Logicstac site and app launches fast, accessible, and maintainable.',
  },
  {
    id: 'nadia-bennett',
    name: 'Nadia Bennett',
    role: 'Co-founder & Brand Director',
    year: '2021',
    departments: ['All Studio', 'Design', 'Founders'],
    image: IMAGES.portraitWoman,
    imageClass: 'studio-portrait-cyan',
    objectPosition: 'center 20%',
    location: 'London / Remote',
    bio: 'Directs logo design, visual identity systems, and editorial art direction for startups and independent businesses.',
  },
  {
    id: 'toby-reyes',
    name: 'Toby Reyes',
    role: 'Product & UI Designer',
    year: '2022',
    departments: ['All Studio', 'Design'],
    image: IMAGES.portraitSilhouette,
    imageClass: 'studio-portrait-cyan',
    objectPosition: 'center 22%',
    location: 'Lisbon',
    bio: 'Designs clean responsive websites, interactive mobile prototypes, and lean component libraries.',
  },
  {
    id: 'maya-patel',
    name: 'Maya Patel',
    role: 'Full-Stack Engineer',
    year: '2023',
    departments: ['All Studio', 'Engineering'],
    image: IMAGES.portraitWoman,
    imageClass: 'studio-portrait-deep-teal -scale-x-100',
    objectPosition: 'center 18%',
    location: 'London',
    bio: 'Builds custom CMS integrations, REST & GraphQL backends, and reliable e-commerce checkout flows.',
  },
  {
    id: 'ethan-brooks',
    name: 'Ethan Brooks',
    role: 'Mobile App Engineer',
    year: '2024',
    departments: ['All Studio', 'Engineering'],
    image: IMAGES.portraitSilhouette,
    imageClass: 'studio-portrait-deep-teal -scale-x-100',
    objectPosition: 'center 26%',
    location: 'Toronto',
    bio: 'Ships cross-platform iOS and Android applications with smooth gestures, offline support, and crisp performance.',
  },
  {
    id: 'chloe-mensah',
    name: 'Chloe Mensah',
    role: 'Visual & Logo Designer',
    year: '2025',
    departments: ['All Studio', 'Design'],
    image: IMAGES.portraitMotion,
    imageClass: 'studio-portrait-motion-tint',
    objectPosition: 'center 20%',
    location: 'London',
    bio: 'Crafts geometric monograms, packaging collateral, and typography systems built to stand the test of time.',
  },
];

export const DEPARTMENT_COUNTS: { key: TeamDepartment; count: number }[] = [
  { key: 'All Studio', count: 6 },
  { key: 'Design', count: 3 },
  { key: 'Engineering', count: 3 },
  { key: 'Founders', count: 2 },
];

export const OPEN_ROLES = [
  {
    title: 'Mid-Senior Web Developer (React / TypeScript)',
    location: 'Remote (GMT ±3)',
    type: 'Contract or Full-time',
    summary: 'Build fast, responsive websites and custom web apps directly alongside our founding team.',
  },
  {
    title: 'Brand & Logo Designer',
    location: 'Remote',
    type: 'Project-based or Full-time',
    summary: 'Craft crisp logo marks, typography systems, and launch collateral for ambitious small businesses.',
  },
  {
    title: 'React Native Mobile Engineer',
    location: 'Remote',
    type: 'Contract',
    summary: 'Collaborate on focused 4–6 week mobile app MVPs with clean UI parity and reliable API wiring.',
  },
];
