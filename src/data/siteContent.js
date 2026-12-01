/**
 * ============================================================================
 * ModelsIndia — Centralized Content & Imagery Configuration
 * ============================================================================
 * Replace placeholder copy, Unsplash image URLs, client SVG logos, or contact
 * details below. Components import directly from this file so updates never
 * require hunting through JSX markup.
 */

export const SITE_META = {
  brandName: 'ModelsIndia',
  tagline: 'Precision Architectural Scale Models & Experience Centers',
  location: 'Hyderabad, India',
  copyright: `© ${new Date().getFullYear()} ModelsIndia Studio Pvt. Ltd. All rights reserved.`,
};

export const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const HERO_CONTENT = {
  eyebrow: 'Hyderabad · Architectural & Industrial Modelmakers',
  headline: 'We build the future in miniature.',
  subtext:
    'From raw CAD drawings and master plans to museum-grade physical models and immersive experience centers.',
  primaryCta: { label: 'Start a Project', href: '#contact' },
  secondaryCta: { label: 'View Our Work', href: '#work' },
  // Swap with a hero photograph of a flagship architectural model or studio table
  image: {
    src: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=85',
    alt: 'Contemporary architectural glass towers illuminated at dusk, representing precision urban scale modeling',
  },
};

export const TRUST_STATS = [
  { value: 18, suffix: '+', label: 'Years of Craft' },
  { value: 420, suffix: '+', label: 'Scale Models Delivered' },
  { value: 14, suffix: '', label: 'Countries Served' },
  { value: 35, suffix: '+', label: 'Experience Centers Built' },
];

/**
 * Placeholder grayscale client wordmarks.
 * To replace with real client logos, swap the `svg` or render an <img> tag in TrustStrip.jsx.
 */
export const CLIENT_LOGOS = [
  { id: 'prestige', name: 'Deccan Urban', subtitle: 'Real Estate' },
  { id: 'gmr', name: 'Aeropolis', subtitle: 'Aviation' },
  { id: 'lnt', name: 'Vanguard EPC', subtitle: 'Engineering' },
  { id: 'tata', name: 'Indus Power', subtitle: 'Industrial' },
  { id: 'hmrl', name: 'Metro Rail', subtitle: 'Transit' },
  { id: 'meil', name: 'Narmada Infra', subtitle: 'Smart Cities' },
];

export const SERVICES_HEADER = {
  eyebrow: 'Capabilities',
  title: 'Engineered fidelity across every scale.',
  description:
    'We partner with developers, lead architects, EPC contractors, and civic authorities to turn complex digital blueprints into tactile persuasion.',
};

export const SERVICES = [
  {
    id: 'real-estate',
    number: '01',
    title: 'Real Estate Models',
    scaleTag: '1:50 – 1:250',
    description:
      'High-rise residential towers, luxury villas, commercial campuses, and integrated townships crafted with micro-etched facades, landscaped podiums, and warm interior lighting.',
    image:
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1000&q=80',
    alt: 'Modern residential high-rise facade detail',
  },
  {
    id: 'industrial',
    number: '02',
    title: 'Industrial & Plant Models',
    scaleTag: '1:100 – 1:500',
    description:
      'Color-coded process piping, turbine halls, pharmaceutical campuses, solar parks, and port terminals built directly from PDMS/Navisworks and engineering P&IDs.',
    image:
      'https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1000&q=80',
    alt: 'Precision industrial process piping and mechanical assemblies',
  },
  {
    id: 'infrastructure',
    number: '03',
    title: 'Infrastructure & Smart City Models',
    scaleTag: '1:500 – 1:2500',
    description:
      'International airport terminals, metro corridors, multi-modal transit hubs, and smart-city master plans designed for ministerial reviews and global investor summits.',
    image:
      'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1000&q=80',
    alt: 'Aerial urban district and smart city master plan layout',
  },
  {
    id: 'experience-centers',
    number: '04',
    title: 'Experience Centers',
    scaleTag: 'Turnkey Interiors',
    description:
      'End-to-end architectural sales galleries combining hero scale models, spatial storytelling, acoustic zoning, hospitality lounges, and architectural millwork.',
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80',
    alt: 'Minimalist architectural gallery and client lounge interior',
  },
  {
    id: 'interactive-ar',
    number: '05',
    title: 'Interactive & AR Displays',
    scaleTag: 'Synchronized Tech',
    description:
      'iPad-controlled DMX zone illumination, projection-mapped terrain tables, motorized tower lifts, and augmented-reality overlays linking physical models to live floor plans.',
    image:
      'https://images.unsplash.com/photo-1496568816309-51d7c20e3b21?auto=format&fit=crop&w=1000&q=80',
    alt: 'Illuminated urban skyline grid with warm architectural lighting',
  },
  {
    id: 'display-cases',
    number: '06',
    title: 'Custom Display Cases',
    scaleTag: 'Museum Grade',
    description:
      'Low-iron optically clear glass or cast acrylic enclosures, brushed brass and anodized aluminum plinths, and climate-sealed flight cases built for international shipping.',
    image:
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=80',
    alt: 'Architectural drafting table and structural craftsmanship',
  },
];

export const PORTFOLIO_CATEGORIES = ['All', 'Real Estate', 'Industrial', 'Infrastructure'];

export const PROJECTS = [
  {
    id: 'neopolis-skyline',
    title: 'Neopolis Financial District Towers',
    category: 'Real Estate',
    location: 'Kokapet, Hyderabad',
    scale: '1:150',
    dimensions: '3.2m × 2.4m',
    year: '2026',
    client: 'Deccan Urban Developments',
    summary:
      'A 48-storey twin-tower commercial and luxury residential centerpiece featuring etched anodized brass fins, multi-tier podium landscaping, and 120-channel programmable apartment lighting.',
    deliverables: ['Master Plan Table', 'DMX iPad Lighting Control', 'Low-Iron Glass Plinth'],
    image:
      'https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=1400&q=80',
    alt: 'Twin modern glass towers representing the Neopolis Financial District scale model',
  },
  {
    id: 'shamshabad-terminal',
    title: 'Deccan International Terminal Expansion',
    category: 'Infrastructure',
    location: 'Shamshabad, Telangana',
    scale: '1:400',
    dimensions: '4.5m × 2.8m',
    year: '2025',
    client: 'Aeropolis Infra Consortium',
    summary:
      'An expansive aviation master-plan model capturing airside aprons, dual parallel runways, automated people-mover tracks, and translucent tensile roof canopies for stakeholder briefings.',
    deliverables: ['Runway & Airfield Lighting', 'CNC Topographic Base', 'Flight-Case Crating'],
    image:
      'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=1400&q=80',
    alt: 'Sweeping contemporary terminal roof structure',
  },
  {
    id: 'kakinada-green-hydrogen',
    title: 'Coastal Green Hydrogen & Refinery Complex',
    category: 'Industrial',
    location: 'Kakinada SEZ, Andhra Pradesh',
    scale: '1:200',
    dimensions: '3.6m × 2.0m',
    year: '2025',
    client: 'Indus Energy & Petrochem',
    summary:
      'Engineered from client 3D PDMS assemblies, featuring precision SLA-printed electrolyzer arrays, color-coded pipe racks, cryogenic storage spheres, and coastal jetty loading arms.',
    deliverables: ['CAD-to-SLA Pipework', 'Color-Coded Process Zones', 'Executive Boardroom Table'],
    image:
      'https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&w=1400&q=80',
    alt: 'Industrial petrochemical and hydrogen plant towers',
  },
  {
    id: 'jubilee-hills-pavilion',
    title: 'The Pavilion at Jubilee Crest',
    category: 'Real Estate',
    location: 'Jubilee Hills, Hyderabad',
    scale: '1:75',
    dimensions: '2.4m × 1.8m',
    year: '2026',
    client: 'Solstice Estates',
    summary:
      'An ultra-luxury villa enclave model and complete 6,000 sq. ft. experience gallery, pairing handcrafted natural-stone contours with warm architectural spotlights and AR tablet views.',
    deliverables: ['Turnkey Experience Center', '1:75 Villa Sectionals', 'AR Tablet Sync'],
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80',
    alt: 'Luxury modern residential pavilion architecture with warm illumination',
  },
  {
    id: 'pharma-city-masterplan',
    title: 'Telangana Smart Life-Sciences Corridor',
    category: 'Infrastructure',
    location: 'Greater Hyderabad Region',
    scale: '1:1500',
    dimensions: '5.0m × 3.2m',
    year: '2024',
    client: 'State Infrastructure Authority',
    summary:
      'A multi-sector smart city showcase integrating highway interchanges, effluent treatment infrastructure, utility corridors, and synchronized overhead projection mapping.',
    deliverables: ['Projection-Mapped Terrain', 'Modular Split Sections', 'Global Summit Installation'],
    image:
      'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1400&q=80',
    alt: 'Aerial urban development corridor and riverfront master plan',
  },
  {
    id: 'vizag-automated-port',
    title: 'Deep-Water Container Terminal & Rail Hub',
    category: 'Industrial',
    location: 'Visakhapatnam, India',
    scale: '1:300',
    dimensions: '3.8m × 2.1m',
    year: '2024',
    client: 'Vanguard Maritime Logistics',
    summary:
      'Detailed marine logistics model depicting ship-to-shore gantry cranes, automated stacking yards, intermodal freight sidings, and simulated water bathymetry.',
    deliverables: ['CNC Acrylic Bathymetry', 'Custom Crane Miniatures', 'Protective Acrylic Hood'],
    image:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1400&q=80',
    alt: 'Container terminal and port logistics infrastructure',
  },
];

export const PROCESS_HEADER = {
  eyebrow: 'Methodology',
  title: 'Five disciplined stages from blueprint to unveiling.',
  description:
    'Every commission follows a transparent engineering workflow with digital sign-offs before fabrication begins.',
};

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Brief',
    duration: 'Days 1–3',
    description:
      'We align on project objectives, viewing angles, target scale, lighting interactivity, shipping destination, and launch deadlines.',
  },
  {
    step: '02',
    title: 'Design Study',
    duration: 'Week 1–2',
    description:
      'Our architects clean and translate your AutoCAD, Revit, or Navisworks files into printable 3D assemblies, palette samples, and lighting schematics.',
  },
  {
    step: '03',
    title: 'Fabrication',
    duration: 'Week 2–4',
    description:
      '5-axis CNC routing, industrial SLA/SLS 3D printing, and precision laser-etching shape every facade, contour, and structural truss to sub-millimeter tolerances.',
  },
  {
    step: '04',
    title: 'Detailing',
    duration: 'Week 4–6',
    description:
      'Master artisans hand-finish miniature foliage, water bodies, automotive-grade paint coats, custom micro-LED circuits, and brushed brass plinths.',
  },
  {
    step: '05',
    title: 'Installation',
    duration: 'Final Week',
    description:
      'Shock-isolated flight crating, white-glove delivery across India or overseas, on-site assembly, lighting calibration, and handover training.',
  },
];

export const ABOUT_CONTENT = {
  eyebrow: 'The Studio',
  title: 'Crafted in Hyderabad. Trusted across continents.',
  story:
    'Founded in Hyderabad in 2008, ModelsIndia brings together architects, industrial engineers, mechatronics specialists, and master modelmakers under one 18,000 sq. ft. studio roof.',
  subStory:
    'In an era saturated by fleeting screen renders, nothing commands a room—or closes conviction among investors, buyers, and civic leaders—like a physical model built with museum-level restraint.',
  image: {
    src: 'https://images.unsplash.com/photo-1531973576160-7125cd663d86?auto=format&fit=crop&w=1200&q=80',
    alt: 'ModelsIndia architectural design studio floor with workstations and natural daylight',
  },
  differentiators: [
    {
      title: 'Direct CAD / BIM Translation',
      detail:
        'Native ingestion of Revit, AutoCAD, SketchUp, Rhino, and PDMS engineering files—preserving architectural proportions without guesswork.',
    },
    {
      title: 'In-House Mechatronics & DMX',
      detail:
        'Custom-engineered micro-LED matrices, touch-screen unit selectors, motorized cutaway lifts, and synchronized AV integration.',
    },
    {
      title: 'Experience Center Turnkey',
      detail:
        'Beyond the table: spatial design, acoustic walls, bespoke joinery, and architectural lighting for complete developer sales galleries.',
    },
    {
      title: 'Global Crating & White-Glove Setup',
      detail:
        'Modular aluminum-framed flight cases engineered for air freight across the Middle East, Europe, Southeast Asia, and North America.',
    },
  ],
};

export const TESTIMONIALS = [
  {
    quote:
      'ModelsIndia translated 1,400 acres of master-plan CAD data into an extraordinary centerpiece for our ministerial presentation. Their lighting choreography turned complex phasing into an intuitive story.',
    author: 'Raghavendra Rao',
    role: 'Director of Master Planning, Aeropolis Infra',
    project: '1:400 International Terminal Model',
  },
  {
    quote:
      'Our Jubilee Hills experience center doubled buyer walk-in conversion within the first quarter. The precision of the 1:75 villa sectionals and the calm materiality of the gallery exceeded every expectation.',
    author: 'Ananya Deshmukh',
    role: 'VP Design & Marketing, Solstice Estates',
    project: 'The Pavilion Experience Center',
  },
  {
    quote:
      'Few studios understand industrial P&IDs well enough to build an accurate 1:200 hydrogen facility. Their engineering rigor, color-coding discipline, and on-time air-freighted installation in Dubai were exemplary.',
    author: 'Vikramaditya Nair',
    role: 'Head of Capital Projects, Indus Energy',
    project: '1:200 Green Hydrogen Complex',
  },
];

export const CONTACT_CONTENT = {
  eyebrow: 'Start a Commission',
  title: 'Tell us about your project.',
  description:
    'Share your project scope, target scale, or launch timeline. Our lead studio architect responds within one business day with feasibility notes and an indicative schedule.',
  projectTypes: [
    'Real Estate Scale Model',
    'Industrial / Plant Model',
    'Infrastructure / Smart City Model',
    'Turnkey Experience Center',
    'Interactive / AR Display Integration',
    'Custom Museum Display Case',
  ],
  studioDetails: {
    addressLine1: 'Plot 42, Road No. 12, Banjara Hills',
    addressLine2: 'Hyderabad, Telangana 500034, India',
    email: 'studio@modelsindia.in',
    phone: '+91 40 2335 8490',
    phoneHref: 'tel:+914023358490',
    hours: 'Mon – Sat · 09:30 to 19:00 IST',
  },
};

export const FOOTER_CONTENT = {
  summary:
    'Architectural scale-model studio and experience-center builder in Hyderabad, serving developers, architects, governments, and industry worldwide.',
  socials: [
    { label: 'LinkedIn', href: 'https://linkedin.com', icon: 'linkedin' },
    { label: 'Instagram', href: 'https://instagram.com', icon: 'instagram' },
    { label: 'YouTube', href: 'https://youtube.com', icon: 'youtube' },
  ],
};
