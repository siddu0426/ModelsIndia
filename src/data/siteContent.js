/**
 * ============================================================================
 * MODELS INDIA — Centralized Content & Configuration
 * ============================================================================
 * Edit every piece of text, YouTube video ID, project photo, client name,
 * career role, and contact detail in this single file.
 *
 * QUICK EDIT GUIDE:
 *   1. Video ID & YouTube links  -> `YOUTUBE_CONFIG` (line ~22)
 *   2. Real Project Gallery      -> `PROJECTS` (line ~195)
 *   3. Contact, Phone, WhatsApp  -> `CONTACT_CONTENT` (line ~355)
 *   4. Social Media URLs         -> `SOCIAL_LINKS` (line ~390)
 * ============================================================================
 */

/* --------------------------------------------------------------------------
 * 1. YOUTUBE VIDEO CONFIGURATION ("See Our Work in Motion")
 *    Change `featuredVideoId` in one place (accepts a 11-char ID or full URL).
 * -------------------------------------------------------------------------- */
export const YOUTUBE_FEATURED_VIDEO_ID = 'ymiIcr43Yxc';

export const YOUTUBE_CONFIG = {
  eyebrow: 'Studio Film',
  heading: 'See Our Work in Motion',
  supportingText:
    'Step inside our scale-model workshop—from precision CNC and laser fabrication to dynamic lighting and turnkey installation.',
  channelLabel: 'Visit MODELS INDIA on YouTube',
  channelUrl: 'https://www.youtube.com/@modelsindia', // Replace with your exact YouTube channel URL
  autoAdvanceMs: 5000,
  featuredVideo: {
    id: YOUTUBE_FEATURED_VIDEO_ID,
    title: 'MODELS INDIA — Architectural Scale Models & Experience Centers',
    caption: 'Featured Studio Reel · 38+ Years of Precision Craft',
    description:
      'Precision 3D & Scaled Models for Architecture, Infrastructure, Aviation, Industrial, Engineering and Urban Development Projects.',
    points: [
      'Design Interpretation to Delivery & Installation',
      'Laser cutting and 3D printing for accurate detailing',
      'Interactive solutions with IoT, lighting and audio-visual integration',
    ],
  },
  // Optional row of 2–3 additional videos below the main player.
  // Set to [] (empty array) to hide the secondary row.
  additionalVideos: [
    // TODO: replace with copy specific to this video
    {
      id: 'q1QS0fzGEpg',
      title: 'Kingston Park Model',
      duration: '02:55',
      description:
        'Precision 3D & Scaled Models for Architecture, Infrastructure, Aviation, Industrial, Engineering and Urban Development Projects.',
      points: [
        'Design Interpretation to Delivery & Installation',
        'Laser cutting and 3D printing for accurate detailing',
        'Interactive solutions with IoT, lighting and audio-visual integration',
      ],
    },
    // TODO: replace with copy specific to this video
    {
      id: 'ymiIcr43Yxc',
      title: 'Smart City & Infrastructure Lighting Choreography',
      duration: '02:15',
      description:
        'Precision 3D & Scaled Models for Architecture, Infrastructure, Aviation, Industrial, Engineering and Urban Development Projects.',
      points: [
        'Design Interpretation to Delivery & Installation',
        'Laser cutting and 3D printing for accurate detailing',
        'Interactive solutions with IoT, lighting and audio-visual integration',
      ],
    },
    // TODO: replace with copy specific to this video
    {
      id: 'ymiIcr43Yxc',
      title: 'Industrial Process & Turbine Cutaway Engineering',
      duration: '01:48',
      description:
        'Precision 3D & Scaled Models for Architecture, Infrastructure, Aviation, Industrial, Engineering and Urban Development Projects.',
      points: [
        'Design Interpretation to Delivery & Installation',
        'Laser cutting and 3D printing for accurate detailing',
        'Interactive solutions with IoT, lighting and audio-visual integration',
      ],
    },
    // TODO: replace with copy specific to this video
    {
      id: 'ymiIcr43Yxc',
      title: 'Architectural Experience Center Walkthrough',
      duration: '03:04',
      description:
        'Precision 3D & Scaled Models for Architecture, Infrastructure, Aviation, Industrial, Engineering and Urban Development Projects.',
      points: [
        'Design Interpretation to Delivery & Installation',
        'Laser cutting and 3D printing for accurate detailing',
        'Interactive solutions with IoT, lighting and audio-visual integration',
      ],
    },
  ],
};

/* --------------------------------------------------------------------------
 * 2. BRAND & NAVIGATION
 * -------------------------------------------------------------------------- */
export const SITE_META = {
  companyName: 'MODELS INDIA',
  tagline: 'WE MAKE MODELS CLOSE TO REALITY',
  yearEstablished: '1988', // e.g. '1988'
  location: 'Hyderabad, India',
  copyright: `© ${new Date().getFullYear()} MODELS INDIA. All rights reserved.`,
};

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  // { label: 'Process', href: '#process' },
  { label: 'Careers', href: '#careers' },
  { label: 'Contact', href: '#contact' },
];

export const HERO_CONTENT = {
  eyebrow: `MODELS INDIA · EST. ${SITE_META.yearEstablished}`,
  headline: 'Transforming Vision into Immersive 3D & Scaled Experiences',
  subtext: 'ARCHITECTURAL SCALE - MODEL STUDIO',
  primaryCta: { label: 'Start a Project', href: '#contact' },
  secondaryCta: { label: 'View Our Work', href: '#work' },
  image: {
    src: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=85',
    alt: 'Contemporary architectural glass towers representing precision architectural scale modeling',
  },
};

/* --------------------------------------------------------------------------
 * 3. TRUST STRIP — KEY STATS & MARQUEE CLIENTS
 * -------------------------------------------------------------------------- */
export const TRUST_STATS = [
  { value: 38, suffix: '+', label: 'Years of Excellence' },
  { value: 100, suffix: '+', label: 'Projects Delivered' },
  { value: 13, suffix: '', label: 'Countries Served' },
];

export const CLIENTS_HEADER = 'Trusted by marquee names across India & abroad.';

export const CLIENT_NAMES = [
  'ABB India',
  'Adani Group',
  'Aditya Birla Group',
  'Al Hamad Group — Dubai',
  'Al Qudra Properties — Abu Dhabi',
  'APCRDA',
  'Aparna Housing',
  'BHEL',
  'Dubai Select',
  'Emaar Properties',
  'Essar Group',
  'ETA Properties — Dubai',
  'General Electric — USA',
  'GMR Group',
  'Godrej Properties',
  'GVK Group',
  'Hyundai Group',
  'IJM Properties',
  'India Cements',
  'Indian Oil',
  'Indu Properties',
  'ITC Group',
  'Jaypee Group',
  'Microsoft India',
  'Mindspace IT Parks',
  'My Home Constructions',
  'NTPC',
  'NEEPCO',
  'Nuclear Power Corporation',
  'Ramoji Film City',
  'Prestige Properties',
  'Mahindra Lifespaces',
  'Rolls Royce India',
  'State Electricity Boards',
  'L & T Group',
  'Tashyeed Properties — Bahrain',
  'Times of India',
  'The Miniatures — Dubai',
  'TVH Housing — Chennai',
  'Vedanta Group',
  'Vertex Homes',
  'Radhey Constructions',
  'SAS (Crown) Group',
  'Praneeth Group',
];

/* --------------------------------------------------------------------------
 * 4. SERVICES (6 Core Sectors)
 * -------------------------------------------------------------------------- */
export const SERVICES_HEADER = {
  eyebrow: 'Capabilities',
  title: 'Engineered fidelity across every scale.',
  description:
    'From architectural developments and industrial facilities to airports, smart cities and engineering systems—crafted with precision and clarity.',
};

export const SERVICES = [
  {
    id: 'smart-cities',
    number: '01',
    title: 'Smart Cities & Urban Development',
    scaleTag: '1:500 – 1:2500',
    description:
      'Expansive master plans integrating civic corridors, zoning layers, transit networks, and interactive illumination for stakeholder briefings.',
    image:
      'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1000&q=80',
    alt: 'Aerial urban district and smart city master plan layout',
  },
  {
    id: 'architectural-developments',
    number: '02',
    title: 'Architectural Developments',
    scaleTag: '1:50 – 1:250',
    description:
      'High-rise residential towers, commercial campuses, villas, and townships built with micro-etched facades and warm interior lighting.',
    image:
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1000&q=80',
    alt: 'Contemporary architectural tower elevation',
  },
  {
    id: 'industrial-facilities',
    number: '03',
    title: 'Industrial Facilities',
    scaleTag: '1:100 – 1:500',
    description:
      'Smelters, power plants, manufacturing campuses, and heavy logistics hubs translated directly from client CAD and engineering layouts.',
    image:
      'https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1000&q=80',
    alt: 'Precision industrial plant piping and mechanical structures',
  },
  {
    id: 'engineering-systems',
    number: '04',
    title: 'Engineering Systems',
    scaleTag: 'Precision Cutaways',
    description:
      'Working cutaways, turbines, defense and aerospace assemblies, and mechanical demonstration models engineered to sub-millimeter tolerances.',
    image:
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=80',
    alt: 'Technical drafting and precision mechanical engineering',
  },
  {
    id: 'process-oil',
    number: '05',
    title: 'Process & Oil',
    scaleTag: 'Color-Coded Piping',
    description:
      'Refineries, petrochemical complexes, pipelines, and offshore installations featuring accurate pipe racks, vessels, and process color coding.',
    image:
      'https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&w=1000&q=80',
    alt: 'Process and petrochemical refinery plant towers',
  },
  {
    id: 'airports-aviation',
    number: '06',
    title: 'Airports & Aviation',
    scaleTag: 'Terminal & Airside',
    description:
      'International terminal interiors, runway lighting, airside aprons, and passenger concourses built for aviation authorities and global expos.',
    image:
      'https://images.unsplash.com/photo-1496568816309-51d7c20e3b21?auto=format&fit=crop&w=1000&q=80',
    alt: 'Illuminated modern aviation and urban corridor infrastructure',
  },
];

/* --------------------------------------------------------------------------
 * 5. REAL PROJECT GALLERY
 *    Images are served from `/public/projects/<filename>` -> `/projects/<filename>`.
 *    Add, reorder, or edit projects below without touching layout components.
 * -------------------------------------------------------------------------- */
export const CATEGORIES = [
  { key: 'smart-cities', label: 'Smart Cities', fullName: 'Smart Cities & Urban Development' },
  { key: 'architecture', label: 'Architecture', fullName: 'Architectural Developments' },
  { key: 'industrial', label: 'Industrial', fullName: 'Industrial Facilities' },
  { key: 'engineering', label: 'Engineering', fullName: 'Engineering Systems' },
  { key: 'process-oil', label: 'Process & Oil', fullName: 'Process & Oil' },
  { key: 'airports', label: 'Airports', fullName: 'Airports & Aviation Infrastructure' },
];

export const PROJECTS = [
  // --- Smart Cities & Urban Development ---
  {
    id: 'amaravati',
    title: 'Amaravati',
    category: 'smart-cities',
    coverImage: '',
    images: [],
  },
  {
    id: 'quantum-valley',
    title: 'Quantum Valley',
    category: 'smart-cities',
    location: 'Amaravathi',
    year: '[Year]',
    client: '[Client]',
    scale: '1:500',
    shortDescription:
      'Master-planned innovation and commercial tower district featuring illuminated glass facades, landscaped avenues, and synchronized presentation displays.',
    coverImage: '/projects/amaravathi1.jpeg',
    images: [
      '/projects/amaravathi1.jpeg',
      '/projects/amaravathi2.jpeg',
    ],
  },

  // --- Architectural Developments ---
  {
    id: 'dsr-valar',
    title: 'DSR Valar',
    category: 'architecture',
    location: 'Hyderabad',
    year: '[Year]',
    client: 'DSR Group',
    scale: '1:100',
    shortDescription:
      'High-rise luxury residential tower scale model featuring warm architectural interior illumination, manicured podium landscapes, and arrival portal detailing.',
    coverImage: '/projects/dsrvalar1.jpeg',
    imagePosition: 'object-[50%_22%]',
    images: ['/projects/dsrvalar1.jpeg'],
  },
  {
    id: 'hotel-minsk',
    title: 'Hotel Minsk',
    category: 'architecture',
    coverImage: '',
    images: [],
  },
  {
    id: 'malabar',
    title: 'Malabar',
    category: 'architecture',
    coverImage: '',
    images: [],
  },
  {
    id: 'praneeth-ixora',
    title: 'Praneeth Ixora',
    category: 'architecture',
    coverImage: '',
    images: [],
  },
  {
    id: 'radhey',
    title: 'Radhey',
    category: 'architecture',
    coverImage: '',
    images: [],
  },

  // --- Industrial Facilities ---
  {
    id: 'jindal-power',
    title: 'Jindal Power',
    category: 'industrial',
    coverImage: '',
    images: [],
  },
  {
    id: 'jp-himachal-cement',
    title: 'JP Himachal Cement',
    category: 'industrial',
    coverImage: '',
    images: [],
  },
  {
    id: 'vedanta-aluminium',
    title: 'Vedanta Aluminium',
    category: 'industrial',
    location: 'India',
    year: '[Year]',
    client: 'Vedanta Group',
    scale: '1:250',
    shortDescription:
      'Integrated industrial plant and captive power complex replicating cooling towers, chimney stacks, switchyards, and precision process infrastructure.',
    coverImage: '/projects/vedantaaluminium2.jpeg',
    images: [
      '/projects/vedantaaluminium2.jpeg',
      '/projects/vedantaaluminium1.jpeg',
    ],
  },
  {
    id: 'amns',
    title: 'AMNS',
    category: 'industrial',
    coverImage: '',
    images: [],
  },

  // --- Engineering Systems ---
  {
    id: 'bhel-frame-9',
    title: 'BHEL Frame 9',
    category: 'engineering',
    location: 'India',
    year: '[Year]',
    client: 'BHEL',
    scale: '1:20',
    shortDescription:
      'Precision-engineered Frame 9 heavy-duty gas turbine cutaway and auxiliary engineering assembly built for technical demonstrations and exhibitions.',
    // Leave empty or add `/projects/bhel-frame9.jpeg` when ready — graceful fallback renders automatically
    coverImage: '',
    images: [],
  },
  {
    id: 'bahrain-gas-turbine',
    title: 'Bahrain Gas Turbine',
    category: 'engineering',
    location: 'Bahrain',
    coverImage: '',
    images: [],
  },

  // --- Process & Oil ---
  {
    id: 'essar-oil',
    title: 'Essar Oil',
    category: 'process-oil',
    coverImage: '',
    images: [],
  },

  // --- Airports & Aviation Infrastructure ---
  {
    id: 'hyderabad-international-airport',
    title: 'Hyderabad International Airport',
    category: 'airports',
    location: 'Hyderabad',
    year: '[Year]',
    client: '[Client]',
    scale: '1:400',
    shortDescription:
      'Detailed aviation terminal expansion model capturing sweeping roof canopies, elevated viaduct approaches, concourse interiors, and miniature passenger zones.',
    coverImage: '/projects/airport2.jpeg',
    images: [
      '/projects/airport2.jpeg',
      '/projects/airport1.jpeg',
      '/projects/airport3.jpeg',
      '/projects/airport4.jpeg',
    ],
  },
  {
    id: 'bangalore-international-airport',
    title: 'Bangalore International Airport',
    category: 'airports',
    location: 'Bangalore',
    coverImage: '',
    images: [],
  },
  {
    id: 'chennai-international-airport',
    title: 'Chennai International Airport',
    category: 'airports',
    location: 'Chennai',
    coverImage: '',
    images: [],
  },
  {
    id: 'vizag-bhogapuram-gmr-aerocity',
    title: 'Vizag–Bhogapuram GMR Aerocity',
    category: 'airports',
    location: 'Vizag–Bhogapuram',
    coverImage: '',
    images: [],
  },
];

/* --------------------------------------------------------------------------
 * 6. PROCESS STEPS (5-Stage Timeline)
 * -------------------------------------------------------------------------- */
export const PROCESS_HEADER = {
  eyebrow: 'Methodology',
  title: 'Five disciplined stages from CAD to handover.',
  description:
    'Design interpretation, model engineering, digital manufacturing, detailing, and interactive integration—executed under one roof.',
};

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Brief & Scope',
    duration: 'Stage 01',
    description:
      'Drawings, scale, intent and use-case locked in a single document.',
  },
  {
    step: '02',
    title: 'Engineering Drawings',
    duration: 'Stage 02',
    description:
      'CAD redrawn for fabrication — tolerances, materials and finishes specified.',
  },
  {
    step: '03',
    title: 'Fabrication',
    duration: 'Stage 03',
    description:
      'Laser, CNC, 3D-print and hand-build run in parallel under one roof.',
  },
  {
    step: '04',
    title: 'Assembly & Detailing',
    duration: 'Stage 04',
    description:
      'Landscape, lighting, signage and figures bring the model to life.',
  },
  {
    step: '05',
    title: 'QC & Handover',
    duration: 'Stage 05',
    description:
      'Photograph, crate, install on site or in an experience center.',
  },
];

/* Extended 8-discipline capabilities reference (displayed in About / Build Journey) */
export const WORKFLOW_CAPABILITIES = [
  {
    title: 'Design Interpretation',
    description:
      'Analysing client drawings, CAD files, layouts, master plans and engineering data to define scope, scale, functionality and presentation.',
    details: ['Drawings', 'CAD Files', 'Master Plans', 'Engineering Data'],
  },
  {
    title: 'Model Engineering',
    description:
      'Planning scale ratios, structural framework, material selection, lighting and interactive features for accurate realization.',
    details: ['Scale Ratios', 'Structural Framework', 'Materials', 'Lighting'],
  },
  {
    title: 'Digital Manufacturing',
    description:
      'Precision laser cutting and 3D printing to produce accurate model components and assemblies.',
    details: ['Laser Cutting', '3D Printing'],
  },
  {
    title: 'Fabrication & Assembly',
    description:
      'Transforming manufactured components into complete scaled models through precision assembly, structural integration and finishing.',
    details: ['Fabrication', 'Assembly', 'Structural Integration', 'Finishing'],
  },
  {
    title: 'Detailing & Finishing',
    description:
      'Surface finishing, landscaping, lighting integration, miniature components and visual enhancements for true-to-life realism.',
    details: [
      'Surface Finishing',
      'Landscaping',
      'Lighting Integration',
      'Miniature Components',
      'Visual Enhancements',
    ],
  },
  {
    title: 'Interactive Solutions',
    description:
      'IoT integration, automated lighting, sensor-based activation, audio-visual and smart experience features.',
    details: [
      'IoT Integration',
      'Automated Lighting',
      'Interactive Demos',
      'Sensor-Based Activation',
      'Audio-Visual',
      'Smart Features',
    ],
  },
  {
    title: 'Experience Centers',
    description:
      'Immersive environments to showcase projects, developments, infrastructure, industrial facilities and future visions.',
    details: [
      'Projects',
      'Developments',
      'Infrastructure',
      'Industrial Facilities',
      'Future Visions',
    ],
  },
  {
    title: 'Delivery & Installation',
    description:
      'End-to-end support for transportation, installation, testing, commissioning and final project handover.',
    details: ['Transportation', 'Installation', 'Testing', 'Commissioning', 'Handover'],
  },
];

/* --------------------------------------------------------------------------
 * 7. ABOUT / WHY US & CAREERS
 * -------------------------------------------------------------------------- */
export const ABOUT_CONTENT = {
  eyebrow: 'About MODELS INDIA',
  title: 'From design files to reality.',
  story:
    'For over 38 years, Models India has helped organizations visualize, communicate and showcase complex projects through precision-engineered 3D & scaled models and immersive experience centers.',
  subStory:
    'From architectural developments and industrial facilities to airports, smart cities and engineering systems, we transform client-provided designs into realistic physical representations that support presentations, stakeholder engagement and decision-making.',
  differentiatorLead:
    'Engineering understanding, advanced manufacturing, skilled craftsmanship and interactive technologies — combined to deliver realistic physical representations with clarity and impact.',
  image: {
    src: 'https://images.unsplash.com/photo-1531973576160-7125cd663d86?auto=format&fit=crop&w=1200&q=80',
    alt: 'MODELS INDIA architectural design studio workspace',
  },
  differentiators: [
    {
      title: 'Engineering Understanding',
      detail:
        'Analysing client drawings, CAD files, master plans, and engineering data to define exact scale ratios, structural frameworks, and functional clarity.',
    },
    {
      title: 'Advanced Manufacturing',
      detail:
        'In-house laser cutting, 5-axis CNC routing, and industrial 3D printing producing repeatable, sub-millimeter model assemblies.',
    },
    {
      title: 'Skilled Craftsmanship',
      detail:
        'True-to-life surface finishing, bespoke landscaping, miniature components, and museum-grade physical assembly.',
    },
    {
      title: 'Interactive Technologies',
      detail:
        'IoT integration, automated zone lighting, sensor-based activation, AV synchronization, and turnkey experience centers.',
    },
  ],
};

export const CAREERS_CONTENT = {
  eyebrow: 'Careers at MODELS INDIA',
  title: 'Build the Future with Models India',
  description:
    'Join a team that transforms concepts into immersive 3D & Scaled Models and interactive Experience Centers.',
  location: 'Madhapur, Hyderabad',
  roles: [
    { title: 'Architects', qualification: 'B.Arch' },
    { title: 'Civil Engineering', qualification: 'Diploma Civil, B.Tech Civil' },
    { title: 'Mechanical Engineering', qualification: 'Diploma Mechanical, B.Tech Mechanical' },
    { title: 'Electrical Engineering', qualification: 'Diploma Electrical' },
    { title: 'Skilled Technicians', qualification: 'ITI Graduates' },
    {
      title: 'Internship Opportunities',
      qualification: 'B.Arch (4th/Final Year), Diploma students, Engineering students',
    },
    { title: 'Lateral Opportunities', qualification: '1–3 years of experience' },
  ],
};

/* --------------------------------------------------------------------------
 * 8. TESTIMONIALS (Replace [QUOTE], [NAME], [ROLE / COMPANY] below)
 * -------------------------------------------------------------------------- */
export const TESTIMONIALS = [
  {
    quote:
      '[QUOTE — Add client feedback on model accuracy, presentation impact, and timely delivery.]',
    author: '[NAME]',
    role: '[ROLE / COMPANY]',
    project: 'Infrastructure & Aviation Showcase',
  },
  {
    quote:
      '[QUOTE — Add developer or architect endorsement on experience center or tower scale model.]',
    author: '[NAME]',
    role: '[ROLE / COMPANY]',
    project: 'Architectural Development Model',
  },
  {
    quote:
      '[QUOTE — Add industrial or engineering client testimonial on CAD-to-physical fidelity.]',
    author: '[NAME]',
    role: '[ROLE / COMPANY]',
    project: 'Industrial & Engineering Model',
  },
];

/* --------------------------------------------------------------------------
 * 9. CONTACT DETAILS & SOCIAL LINKS
 *    Update [ADDRESS], [PHONE], [EMAIL], [WHATSAPP], and social URLs here.
 * -------------------------------------------------------------------------- */
export const CONTACT_CONTENT = {
  eyebrow: 'Start a Project',
  title: 'Discuss your scale model or experience center.',
  description:
    'Share your CAD scope, target scale, or presentation timeline. Our engineering and studio team will respond with feasibility notes and next steps.',
  projectTypes: [
    'Smart Cities & Urban Development',
    'Architectural Developments',
    'Industrial Facilities',
    'Engineering Systems',
    'Process & Oil',
    'Airports & Aviation',
    'Experience Centers & Interactive Solutions',
    'Careers / Internship Application',
  ],
  studioDetails: {
    addressLine1: '1, Road Number 45, SBH Officers Colony, Mega Hills, Madhapur',
    addressLine2: 'Hyderabad, Telangana, India',
    email: '[EMAIL]', // e.g. info@modelsindia.com
    emailHref: 'mailto:info@modelsindia.com',
    phone: '[PHONE]', // e.g. +91 40 XXXX XXXX
    phoneHref: 'tel:+910000000000',
    whatsapp: '[WHATSAPP NUMBER]', // e.g. +91 98XXX XXXXX
    whatsappHref: 'https://wa.me/910000000000',
    hours: 'Mon – Sat · 09:30 to 18:30 IST',
  },
};

export const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://instagram.com', icon: 'instagram' },
  { label: 'LinkedIn', href: 'https://linkedin.com', icon: 'linkedin' },
  { label: 'YouTube', href: 'https://youtube.com', icon: 'youtube' },
  { label: 'Facebook', href: 'https://facebook.com', icon: 'facebook' },
];
