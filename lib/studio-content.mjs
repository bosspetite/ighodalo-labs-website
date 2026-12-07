/*
  Content for the Ventures, Team, Builders Network, Events and Insights pages.

  Source: Ighodalo Labs Company Profile 2026 (review draft, 5 Oct), which
  Desmond confirmed may be public in full, plus the Founders Buffet decisions
  he has signed off. Kept in one file so the pages, the sitemap and the
  structured data cannot drift apart.

  Desmond reviews every word before this goes live.
*/

export const STUDIO_DEFINITION =
  'Ighodalo Labs is an AI-native, builders-first venture studio based in Ibadan, Nigeria. It works with founders to build and strengthen real companies, bringing builders, expertise, shared infrastructure and execution around whatever a particular company needs.';

/* Stage labels come from the studio lifecycle: Prospect, Explore, Build, Scale. */
export const VENTURES = [
  {
    slug: 'cleanse-ng',
    founderPhoto: '/images/people/david-aguiyi.jpg',
    name: 'Cleanse.ng',
    founder: 'David Aguiyi',
    stage: 'Build',
    tagline: 'Life, put together.',
    summary:
      'Premium cleaning for homes, offices and events, starting in Ibadan. Every Cleanse Pro is vetted. Since joining the studio: first paying client and first revenue.',
    detail:
      'Labs restructured the business from residential only into one off, specialist and event cleaning, worked out unit economics so every job makes sense for the company and the cleaner, built the Cleanse Pro academy, and ran the campaigns that brought in cleaners and customers. First paying client and first revenue are in.'
  },
  {
    slug: 'obn-nation',
    founderPhoto: '/images/people/aghughu-destiny.jpg',
    name: 'OBN Nation',
    founder: 'Aghughu Destiny',
    stage: 'Build',
    tagline: 'Six years of resale, now going digital.',
    summary:
      'Helps Nigerians buy and sell quality used goods, from fridges to furniture. A registered business with steady sales all year, now building a trusted digital marketplace for resale.',
    detail:
      'A proven offline business with no marketplace of its own. Labs is building the digital platform around it so six years of trade can run online.'
  },
  {
    slug: 'pitchgrid',
    founderPhoto: '/images/people/bassey-emmanuel.jpg',
    name: 'PitchGrid',
    founder: 'Bassey Emmanuel',
    stage: 'Build',
    tagline: 'The digital home for African football.',
    summary:
      'One app for teams, players, fixtures, results and supporters of grassroots competitions. Bassey is a technical founder: he builds PitchGrid himself.',
    detail:
      'Mobile first, built around the organisers who run competitions and the supporters who follow them. Getting ready for its first pilot.'
  },
  {
    slug: 'ajo-bot',
    name: 'Ajo Bot',
    founder: 'Meshack Hart Kalada Belema',
    founderPhoto: '/images/people/meshack-hart-kalada-belema.jpg',
    stage: 'Build',
    tagline: 'Ajo, run properly.',
    summary:
      'Runs ajo, the Nigerian rotating savings group, automatically on WhatsApp.',
    detail:
      'Takes a savings practice people already trust and removes the bookkeeping, the chasing and the disputes that come with running it by hand.'
  },
  {
    slug: 'qualify-africa',
    name: 'Qualify Africa',
    founder: 'Shalom Sunny',
    founderPhoto: '/images/people/shalom-sunny.jpg',
    stage: 'Build',
    tagline: 'Opportunities, matched to people.',
    summary:
      'Matches people to scholarships, jobs and fellowships. Over 2,000 free listings.',
    detail:
      'Built from concept to a working site in three days with one builder and an AI assistant, then grown into a real catalogue of opportunities open to Africans.'
  },
  {
    slug: 'venture-library',
    name: 'Venture Library',
    founder: 'Christian Sada',
    founderPhoto: '/images/people/christian-sada.jpg',
    stage: 'Build',
    tagline: 'An AI memory for companies.',
    summary:
      'An AI memory for companies. Co-founded with Desmond Aghughu. Keeps what a company learns, so the next decision starts from everything the last one found.',
    detail:
      'One builder and an AI assistant built and tested a working AI memory system in three days. It is now part of how the studio itself keeps what it learns across ventures.'
  },
  {
    slug: 'briston',
    founderPhoto: '/images/people/muyiwa-ajimuse.jpg',
    name: 'Briston Educational Consultancy',
    founder: 'Dr Muyiwa Ajimuse',
    stage: 'Build',
    tagline: 'Helping institutions lead in the age of AI.',
    summary:
      'Trains ministries and institutions in leadership, governance and AI in education.',
    detail:
      'Founded by a university lecturer with a PhD in Educational Management who has trained over 300 ministry staff.'
  },
  {
    slug: 'ola-visuals',
    name: 'Ola Visuals',
    founder: 'Ola Amosu',
    founderPhoto: '/images/people/ola-amosu.jpg',
    stage: 'Build',
    tagline: 'Photography, media and film.',
    summary:
      'A working studio for photography, media and film.',
    detail:
      'Labs contributed equipment as well as people, because capability is not only a question of who is in the room.'
  },
  {
    slug: 'tickwire',
    founderPhoto: '/images/people/desmond-aghughu.jpg',
    name: 'Tickwire',
    founder: 'Desmond Aghughu',
    stage: 'Build',
    tagline: 'A managed trading API, starting with MT5.',
    summary:
      'Powers MyPropGuard and MyPropEdge, plus other builders who need MT5 integration.',
    detail:
      'Research tools to test a trading idea before money is at risk, protection that closes a rule breaking trade in under a second, and the integration layer underneath both.'
  }
];

export const CORE_TEAM = [
  {
    name: 'Desmond Aghughu',
    role: 'Studio Lead',
    initials: 'DA',
    photo: '/images/people/desmond-aghughu.jpg',
    bio: 'Leads the studio. Owns standards, coordination, shared infrastructure, governance support and the venture reviews that decide what happens next.'
  }
];

/*
  The four without a photo are the four the deck itself shows as monograms.
  Add a photo path here when one arrives and the page picks it up.
*/
export const BUILDERS = [
  { name: 'Manasseh Egbodo', role: 'Venture Architect', initials: 'ME', photo: '/images/people/manasseh-egbodo.jpg' },
  { name: 'Alex Aniboh', role: 'Operations and Events', initials: 'AA', photo: '/images/people/alex-aniboh.jpg' },
  { name: 'Shalom Sunny', role: 'People and Culture', initials: 'SS', photo: '/images/people/shalom-sunny.jpg' },
  { name: 'Progress Friday M.', role: 'Design and Logistics', initials: 'PF', photo: '/images/people/progress-friday.jpg' },
  { name: 'Alabi Esther', role: 'Software Engineer', initials: 'AE', photo: '/images/people/alabi-esther.jpg' },
  { name: 'Oluwabukunmi Odukoya', role: 'Software Engineer', initials: 'OO', photo: '/images/people/oluwabukunmi-odukoya.jpg' },
  { name: 'Bassey Emmanuel', role: 'Founder-Engineer', initials: 'BE', photo: '/images/people/bassey-emmanuel.jpg' },
  { name: 'Victor Onoja', role: 'Frontend Developer, Content Creator', initials: 'VO', photo: '/images/people/victor-onoja.jpg' },
  { name: 'Samuel Asseh', role: 'Brand Identity Designer', initials: 'SA', photo: '/images/people/samuel-asseh.jpg' },
  { name: 'Chidi Gabriel', role: 'Social Media Manager', initials: 'CG', photo: '/images/people/chidi-gabriel.jpg' },
  { name: 'Samuel Amosu', role: 'Multimedia Systems Engineer', initials: 'SAm', photo: '/images/people/samuel-amosu.jpg' }
];

/*
  How a Pod is actually shaped, from Company Profile page 10. The constraint
  decides the capabilities, which decide the goal. These two are the deck's own
  worked examples, marked illustrative there and here.
*/
export const POD_EXAMPLES = [
  {
    venture: 'OBN Nation',
    context: 'Six years of resale',
    constraint: 'No marketplace yet.',
    brings: ['Product', 'Engineering', 'Design'],
    provides: ['Software'],
    goal: 'A proven business, online.'
  },
  {
    venture: 'Cleanse.ng',
    context: 'Engineer founder',
    constraint: 'Not enough clients and cleaners.',
    brings: ['Operations', 'Sales', 'Growth'],
    provides: ['Ad budget', 'Print'],
    goal: 'Steady bookings.'
  }
];

/* The 12 capabilities a Venture Pod draws from, Company Profile page 10. */
export const POD_SKILLS = [
  'Product',
  'Engineering',
  'Design',
  'AI and data',
  'Operations',
  'Finance',
  'Sales',
  'Growth',
  'Distribution',
  'Research',
  'Legal and governance',
  'Sector expertise'
];

export const FAQS = [
  {
    category: 'Getting in',
    q: 'Who can apply?',
    a: 'Founders building or operating a company in Africa, at any starting point: an idea, a prototype, a product already in the market, or an existing business that needs to move. Builders can join the Builders Network now. Organisations can partner with the studio now.'
  },
  {
    category: 'Getting in',
    q: 'When does intake open?',
    a: 'Founder intake reopens in January 2027, at our official launch. You can register your interest now and we will be in touch when it opens. The Builders Network and partnering are open today.'
  },
  {
    category: 'Money and ownership',
    q: 'What does it cost?',
    a: 'Founders pay nothing. Ighodalo Labs earns no consulting fees. We succeed only if the companies we build succeed.'
  },
  {
    category: 'Money and ownership',
    q: 'Is this funding?',
    a: 'No. Ighodalo Labs is a venture studio, not a fund. We bring builders, expertise, shared infrastructure and execution. Capital is one pathway where the evidence supports it, not a promise to every venture.'
  },
  {
    category: 'Money and ownership',
    q: 'Do I keep my company?',
    a: 'Yes. You lead your company throughout. Ighodalo Labs takes limited equity depending on the venture stage and the level of support, agreed in writing with each venture. The studio builds capability around the founder.'
  },
  {
    category: 'Getting in',
    q: 'Do I need a product already?',
    a: 'No. We work from where the company actually is. Some ventures arrive with an idea and a conviction. Others arrive with six years of trade and no website.'
  },
  {
    category: 'How the work runs',
    q: 'How long does a review take?',
    a: 'Every active venture is reviewed at least every 90 days. A review decides one of three things: ship it to Scale, iterate with a new target, or stop active support for that thesis. Stopping applies to the thesis, not to the founder.'
  },
  {
    category: 'Money and ownership',
    q: 'What does equity for builders mean?',
    a: 'Ventures built with Ighodalo Labs are encouraged to keep a builder equity pool, much like an employee share option pool. Meaningful contribution to a venture can earn you equity in it, agreed in writing directly with that venture. It sits alongside cash stipends and paid sprint work where available, and joining the network is not employment.'
  },
  {
    category: 'Other ways in',
    q: 'How do I join as a builder?',
    a: 'Join the Builders Network. Bring hands on capability in product, engineering, design, AI, data, growth, operations, finance, legal, research or sales. When a venture needs what you bring, we may invite you into its Venture Pod. It is not an application for employment with Ighodalo Labs.'
  },
  {
    category: 'Other ways in',
    q: 'How do I partner with you?',
    a: 'Governments, foundations, companies, investors and universities can partner with the studio through funding, equipment, tools, markets or expertise. Partners gain insight into what the studio is learning and a real way to contribute capability. Partners do not receive automatic ownership, automatic investment rights, or control over venture decisions.'
  }
];

export const FOUNDERS_BUFFET = {
  name: 'The Founders Buffet',
  subtitle: 'A Demo Night in the Lions\u2019 Den',
  status: 'completed',
  editionLabel: 'First edition held Saturday 7 November 2026, Ibadan',
  lumaUrl: 'https://luma.com/ine0cvdt',
  date: 'Saturday 7 November 2026',
  dateISO: '2026-11-07',
  time: '1:30 pm to 7:30 pm (WAT)',
  city: 'Ibadan, Nigeria',
  venue: 'Grand Maridos Hotel, Ibadan',
  photoCredit: 'Alo Pictures (Ighodalo Labs Studio Founder)',
  tagline: '9 early-stage founders pitched live on stage to institutional investors and 60+ leaders in Ibadan.',
  summary:
    'The inaugural edition of The Founders Buffet convened 60+ early-stage founders, institutional investors, technical leads, and ecosystem partners at Grand Maridos Hotel in Ibadan. Nine startups delivered live pitches and working software demos in front of the Lions\u2019 Den panel, followed by an unhurried executive buffet dinner.',
  recapMetrics: [
    { value: '60+', label: 'Leaders in the room', detail: 'Founders, institutional investors, technical leads and media correspondents.' },
    { value: '9', label: 'Startups on stage', detail: 'Live pitches and working software demos evaluated on unit economics and retention.' },
    { value: '18', label: 'Coalition partners', detail: 'Venture capital funds, innovation hubs and Technext as exclusive media partner.' }
  ],
  recapHighlight:
    'Covered by Technext as Exclusive Technology Media Partner. Investor inquiries focused relentlessly on unit economics, customer acquisition payback periods, retention loops, working capital discipline and regional defensibility. Following stage presentations, the executive buffet sparked direct commitments for operational mentorship, corporate pilot agreements and follow-on syndicate discussions.',
  pitchingStartups: [
    {
      name: 'STOCKSABI',
      founder: 'Adewale Peter Tomiwa',
      sector: 'Retail Inventory & Business Intelligence',
      format: 'Slide Deck'
    },
    {
      name: 'Cleanse.ng',
      founder: 'David Aguiyi',
      sector: 'Managed Commercial Facility Hygiene',
      format: 'Live Web Demo',
      url: 'https://cleanse.ng'
    },
    {
      name: 'Plan Ariya',
      founder: 'Ayileka Samuel Boluwatife',
      sector: 'Event Planning & Vendor Marketplace',
      format: 'Live Web Demo',
      url: 'https://planariya.com'
    },
    {
      name: 'Intellinx',
      founder: 'Glory Olorunfemi Opeoluwa',
      sector: 'AI Automated Customer Support',
      format: 'Slide Deck'
    },
    {
      name: 'Sendit',
      founder: 'Alao Heritage',
      sector: 'Peer-to-Peer Intercity Logistics',
      format: 'Slide Deck'
    },
    {
      name: 'Housmata Technologies',
      founder: 'Qudus Oyedeji',
      sector: 'Verified PropTech & Rental Infrastructure',
      format: 'Slide Deck'
    },
    {
      name: 'BISH Creatives',
      founder: 'Ubaidah Bint Shaakir',
      sector: 'Brand Identity, Communications & Essentials',
      format: 'Slide Deck'
    },
    {
      name: 'Pair2mock',
      founder: 'Iyanuoluwa Temitope Akintilebo',
      sector: 'AI Technical Interview Preparation',
      format: 'Live Coding Demo'
    },
    {
      name: 'PitchGrid',
      founder: 'Emmanuel Bassey',
      sector: 'Grassroots African Football Data Infrastructure',
      format: 'Live Web Demo',
      url: 'https://pitchgrid-two.vercel.app'
    }
  ],
  partnerTiers: [
    {
      tier: 'Investment & Venture Partners',
      description: 'Capital providers, accelerators and institutional funds backing African innovation.',
      partners: [
        { name: 'VestedWorld', type: 'Venture Capital', logo: '/images/events/partners/trimmed/vestedworld.png' },
        { name: 'LAVA', type: 'Venture Network', logo: '/images/events/partners/trimmed/lava.png' },
        { name: 'Microtraction', type: 'Venture Capital', logo: '/images/events/partners/trimmed/microtraction.png' },
        { name: 'Resilience17', type: 'Venture Acceleration', logo: '/images/events/partners/trimmed/resilience17.png' },
        { name: 'Blaaiz', type: 'Cross-Border Finance', logo: '/images/events/partners/trimmed/blaaiz.png' },
        { name: 'Odu\u2019a Investment Company', type: 'Strategic Conglomerate', logo: '/images/events/partners/trimmed/odua.png' },
        { name: 'SWIT', type: 'Tech & Investment Initiative', logo: '/images/events/partners/trimmed/swit.png' }
      ]
    },
    {
      tier: 'Innovation & Global Networks',
      description: 'Global innovation bodies, platforms and enterprise leaders supporting scale.',
      partners: [
        { name: 'Nesta', type: 'Global Innovation Foundation', logo: '/images/events/partners/trimmed/nesta.png' },
        { name: 'Izili', type: 'Digital Infrastructure', logo: '/images/events/partners/trimmed/izili.png' },
        { name: 'ATC Africa', type: 'Pan-African Tech Community', logo: '/images/events/partners/trimmed/atc-africa.png' },
        { name: 'SLA (She Leads Africa)', type: 'Female Founder Community', logo: '/images/events/partners/trimmed/sla.png' },
        { name: 'PletePeers', type: 'Collaborative Venture Platform', logo: '/images/events/partners/trimmed/pletepeers.png' }
      ]
    },
    {
      tier: 'Media & Ecosystem Partners',
      description: 'Regional conveners, incubation centers and pan-African technology media amplifying regional innovation.',
      partners: [
        { name: 'Technext', type: 'Exclusive Technology Media Partner', logo: '/images/events/partners/trimmed/technext.png' },
        { name: 'Ibadan Tech Expo', type: 'Ecosystem Convener', logo: '/images/events/partners/trimmed/ibte.png' },
        { name: 'L.E.G.I.T Innovation Hub', type: 'Technology & Incubation Hub', logo: '/images/events/partners/trimmed/legit.png' },
        { name: 'StepUp Summit', type: 'Startup Platform', logo: '/images/events/partners/trimmed/stepup.png' },
        { name: 'The ISF Forum', type: 'Industry Forum', logo: '/images/events/partners/trimmed/isf.png' },
        { name: 'Oyo Talent Tribe', type: 'Tech Talent Community', logo: '/images/events/partners/trimmed/oyo.png' }
      ]
    }
  ],
  panellists: [
    {
      name: 'Overcomer Fasan',
      role: 'Investment Associate',
      organization: 'VestedWorld',
      orgLogo: '/images/events/partners/trimmed/vestedworld.png',
      photo: '/images/events/panellists/overcomer-fasan.jpg'
    },
    {
      name: 'Chinenye Nwigwe',
      role: 'Investment Associate',
      organization: 'VestedWorld',
      orgLogo: '/images/events/partners/trimmed/vestedworld.png',
      photo: '/images/events/panellists/chinenye-nwigwe.jpg'
    },
    {
      name: 'Ryan K. Uche-Tasie',
      role: 'Intelligence Analyst',
      organization: 'LAVA',
      orgLogo: '/images/events/partners/trimmed/lava.png',
      photo: '/images/events/panellists/ryan-uche-tasie.jpg'
    },
    {
      name: 'David Adeleke (DVD)',
      role: 'Founder & CEO, Zeeh Africa',
      organization: 'The ISF Forum',
      orgLogo: '/images/events/partners/trimmed/isf.png',
      photo: '/images/events/panellists/david-adeleke.jpg'
    },
    {
      name: 'Yemi Ajao',
      role: 'Group Chief Investment Officer',
      organization: 'Odu\u2019a Investment Company',
      orgLogo: '/images/events/partners/trimmed/odua.png',
      photo: '/images/events/panellists/yemi-ajao.jpg'
    },
    {
      name: 'Gbenga Oyewole',
      role: 'Founder',
      organization: 'Nesta Co-Workspace',
      orgLogo: '/images/events/partners/trimmed/nesta.png',
      photo: '/images/events/panellists/gbenga-oyewole.jpg'
    },
    {
      name: 'Adedolapo Adebayo',
      role: 'Marketing Manager',
      organization: 'Izili',
      orgLogo: '/images/events/partners/trimmed/izili.png',
      photo: '/images/events/panellists/adedolapo-adebayo.jpg'
    },
    {
      name: 'Balogun Danjuma',
      role: 'Team Lead',
      organization: 'Ibadan Tech Expo (IBTE)',
      orgLogo: '/images/events/partners/trimmed/ibte.png',
      photo: '/images/events/panellists/balogun-danjuma.jpg'
    },
    {
      name: 'Felicity Ovioisa',
      role: 'Growth Lead',
      organization: 'She Leads Africa (SLA)',
      orgLogo: '/images/events/partners/trimmed/sla.png',
      photo: '/images/events/panellists/felicity-ovioisa.jpg'
    },
    {
      name: 'Temitope James Moses',
      role: 'Co-founder',
      organization: 'ATC Africa',
      orgLogo: '/images/events/partners/trimmed/atc-africa.png',
      photo: '/images/events/panellists/temitope-james-moses.jpg'
    },
    {
      name: 'Grace Elegbeleye',
      role: 'Secretary',
      organization: 'Step-Up Summit',
      orgLogo: '/images/events/partners/trimmed/stepup.png',
      photo: '/images/events/panellists/grace-elegbeleye.jpg'
    },
    {
      name: 'Desmond Aghughu',
      role: 'Studio Lead',
      organization: 'Ighodalo Labs',
      orgLogo: '/images/events/partners/trimmed/ighodalo.png',
      photo: '/images/events/panellists/desmond-aghughu.jpg'
    }
  ],
  otherSpeakers: [
    {
      name: 'Whesu Abiodun',
      role: 'Ag. MD/CEO, SWIT',
      organization: 'SWIT, Odu\u2019a Investment Company',
      orgLogo: '/images/events/partners/trimmed/swit.png'
    },
    {
      name: 'Taiwo Lawal',
      role: 'Investment & Legal Analyst',
      organization: 'Microtraction',
      orgLogo: '/images/events/partners/trimmed/microtraction.png'
    },
    {
      name: 'John Ibirogba',
      role: 'Hub Manager',
      organization: 'L.E.G.I.T Innovation Hub',
      orgLogo: '/images/events/partners/trimmed/legit.png'
    },
    {
      name: 'Justus Oyinlola',
      role: 'Team Lead',
      organization: 'L.E.G.I.T Innovation Hub',
      orgLogo: '/images/events/partners/trimmed/legit.png'
    },
    {
      name: 'Adebayo Joseph',
      role: 'Programs Associate',
      organization: 'She Leads Africa (SLA)',
      orgLogo: '/images/events/partners/trimmed/sla.png'
    }
  ],
  schedule: [
    { time: '1:30 pm', what: 'Red carpet', detail: 'Guests arrive, check in and are seated.' },
    { time: '2:00 pm', what: 'Opening', detail: 'Welcome, format briefing and introducing the Lions panel.' },
    { time: '2:15 pm', what: 'Ten pitches & dinner', detail: 'Five minutes to pitch, seven minutes of feedback, with hot buffet meals served at the tables.' },
    { time: '4:50 pm', what: 'Open floor & live demos', detail: 'Meet founders face to face. Inspect products up close. Build relationships.' },
    { time: '7:30 pm', what: 'Close', detail: 'Closing remarks and open networking.' }
  ],
  room: [
    { count: '50', who: 'Founders', detail: 'Early-stage founders. Ten pitch. Forty more ask questions, meet partners and share ideas.' },
    { count: '10', who: 'Panellists', detail: 'Nominated by partner organisations. Their feedback is specific, practical and fair.' },
    { count: '20', who: 'Guests and team', detail: 'Up to ten guests, and up to ten of our own team and care crew.' }
  ],
  spirit: [
    'Founders pitch for feedback, not investment. It is a demo night.',
    'There is no winner and no prize.',
    'Feedback is about the business, not the person.',
    'We serve in the gaps, so every pitch has full attention.'
  ],
  /*
    Venue is deliberately absent. The brochure's own line is that venue details
    go to confirmed guests before the day, and that is a standing instruction.
    The partner commercial terms in the brochure (logo placement, panel seats,
    delegate list, partner tiers) are private and stay off the public page.
  */
  venueNote: 'We send venue details to confirmed guests before the day.'
};

export const INSIGHTS = [
  {
    slug: 'why-company-creation-is-fragmented',
    title: 'The pieces are already here. They just never meet.',
    date: '2026-10-12',
    dateLabel: '12 October 2026',
    readingTime: '4 min read',
    summary:
      'The problem is not always a shortage of ideas, talent, institutions or capital. It is that the right people and resources rarely arrive around the same company, at the same time, in the right sequence.',
    body: [
      'Ask why more companies do not get built in Africa and the answers come quickly: not enough ideas, not enough talent, not enough institutions, not enough capital.',
      'Look closely at a company that did not get built and a different picture shows up. The founder existed. The builder existed. The customer existed. So did the technology, the infrastructure, the expertise, the institution and the capital.',
      'They simply never arrived around the same company, at the same time, in the right sequence. Company creation itself is fragmented, and a fragmented process produces fewer companies than the inputs should allow.',
      'That is the gap Ighodalo Labs was built to close. Not by adding another source of ideas or another pool of capital, but by assembling the people and capabilities a particular venture needs around the work in front of it.'
    ]
  },
  {
    slug: 'evidence-decides-what-happens-next',
    title: 'Evidence decides what happens next.',
    date: '2026-10-12',
    dateLabel: '12 October 2026',
    readingTime: '3 min read',
    summary:
      'Every active venture is reviewed at least every 90 days. The review ends in one of three decisions, and one of them is to stop.',
    body: [
      'A venture studio that never stops anything is not running experiments. It is running hope on a schedule.',
      'Ighodalo Labs moves ventures through four stages. Prospect asks whether there should be a relationship here at all. Explore asks what the smallest credible experiment would be. Build assembles capability and runs toward real evidence. Scale continues with less intensive studio support.',
      'At least every 90 days, each active venture meets a review. The review ends in one of three decisions. Ship, and the venture graduates from intensive support. Iterate, and it runs another bounded experiment against a new target. Kill, and active support for that thesis stops.',
      'The third one is the one that matters. Stopping applies to the thesis, not to the founder. A founder whose first thesis does not survive contact with evidence has learned something expensive and is often better equipped for the next one.'
    ]
  },
  {
    slug: 'ai-lowers-the-cost-of-proof',
    title: 'AI lowers the cost of proof.',
    date: '2026-10-12',
    dateLabel: '12 October 2026',
    readingTime: '3 min read',
    summary:
      'Small, capable teams can now test more, learn faster and build with fewer resources. Human judgement remains accountable for what that work means.',
    body: [
      'Two examples from inside the studio. One builder and an AI assistant built and tested a working AI memory system for Venture Library in three days. Qualify Africa went from concept to a working site in three days as well.',
      'Neither number is a claim about AI replacing builders. Both are a claim about the cost of finding out whether something works.',
      'When proof is expensive, a studio can only afford a few bets, and each one carries so much sunk cost that stopping becomes politically hard. When proof is cheap, the same studio can run more experiments, stop the ones that fail sooner, and put its people where judgement actually matters.',
      'AI increases leverage across research, diagnosis, company design, product work, operations, documentation and monitoring. Human judgement and accountability stay where they were. That is the whole arrangement.'
    ]
  }
];

/*
  Social profiles.

  `live` is the only switch. A profile shows in the footer, and is listed in the
  Organization sameAs data, only when live is true and the url is filled in.
  Pointing search engines at a profile that does not exist is worse than listing
  none at all, which is why nothing renders until a real URL is here.

  To turn one on: paste the real profile URL and set live to true. Nothing else
  needs changing anywhere in the site.
*/
export const BUILDER_PODS = {
  eyebrow: 'High-Stakes Technical Execution',
  headline: 'AI-Native Builder Pods. Shipped at Studio Speed.',
  lead:
    'Autonomous engineering units deployed to solve complex technical problems, automate legacy workflows, and build production AI systems. Led by dedicated Project Leads, not uncoordinated freelancers.',
  solutions: [
    {
      number: '01',
      title: 'AI Agent Production',
      summary:
        'Enterprise-ready multi-agent workflows with rigorous audit trails, deterministic guardrails, and production reliability.'
    },
    {
      number: '02',
      title: 'Legacy Workflow Automation',
      summary:
        'Replacing manual back-office tasks, messy spreadsheets, and complex approval loops with modern LLM pipelines.'
    },
    {
      number: '03',
      title: 'High-Performance Trading Infrastructure',
      summary:
        'Core institutional plumbing, algorithmic order execution, risk engines, and exchange API integrations.'
    },
    {
      number: '04',
      title: 'Data Engineering & Modern Warehousing',
      summary:
        'Transitioning fragmented corporate data into clean, structured, AI-ready data warehouses.'
    },
    {
      number: '05',
      title: 'Rapid Prototyping for Venture Scale',
      summary:
        'Transforming specifications into working, scalable MVPs in 2 to 4 weeks.'
    }
  ],
  deliveryModel: [
    {
      step: 'Unit Composition',
      title: '1 Senior Project Lead + 2 to 4 domain builders + Studio AI tooling.',
      detail:
        'Every pod is assembled around the exact technical bottleneck, pairing experienced engineers with Ighodalo Labs internal AI execution workflows.'
    },
    {
      step: 'Single Accountability',
      title: 'One Senior Project Lead owns client communication and milestones.',
      detail:
        'You never manage a scattered pool of freelancers. One dedicated technical lead translates requirements, guards quality, and reports progress directly.'
    },
    {
      step: 'Sprint Cadence',
      title: 'Fixed-scope, milestone-based sprints in 2 to 4 weeks.',
      detail:
        'Every engagement is scoped in writing before code is written, with binary acceptance criteria and working software shipped at each milestone.'
    }
  ]
};

export const BUILDERS_TELEGRAM_URL = (process.env.NEXT_PUBLIC_BUILDERS_TELEGRAM_URL || '').trim();

export const SOCIAL = [
  {
    id: 'x',
    name: 'X',
    url: 'https://x.com/ighodalo_labs',
    live: true
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    url: '',
    live: false
  },
  {
    id: 'telegram',
    name: 'Builders Channel',
    url: BUILDERS_TELEGRAM_URL,
    live: Boolean(BUILDERS_TELEGRAM_URL)
  }
];

export const liveSocial = () => SOCIAL.filter((s) => s.live && s.url.trim());
