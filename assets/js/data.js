/* ==========================================================================
   FRAME & VOWS — Curated Photography & Editorial Content
   All photographs sourced from Pexels (royalty-free demo photography).
   ========================================================================== */

const px = (id, width = 1200) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}`;

export const HERO_IMAGE = {
  src: px('28120538', 1800),
  alt: 'Indian bride and groom exchanging floral garlands during an intimate outdoor varmala ceremony',
};

export const INTRO_IMAGES = {
  primary: {
    src: px('35069916', 1200),
    alt: 'Indian wedding couple embracing in traditional bridal lehenga and ivory sherwani outdoors',
  },
  secondary: {
    src: px('36354615', 900),
    alt: 'Close-up of intricate bridal mehendi henna patterns being applied before the ceremony',
  },
};

export const FEATURED_STORIES = [
  {
    id: 'story-udaipur',
    title: 'Aarav & Meera',
    location: 'Udaipur, Rajasthan',
    category: 'Weddings',
    summary: 'Three days of sunlit courtyard pheras, marigold showers, and quiet palace corridors.',
    src: px('33485963', 1200),
    fullSrc: px('33485963', 1800),
    alt: 'Grand Rajasthani palace courtyard dressed for an Indian destination wedding ceremony',
  },
  {
    id: 'story-chattarpur',
    title: 'Kabir & Ananya',
    location: 'Chattarpur, New Delhi',
    category: 'Weddings',
    summary: 'A dusk varmala under open skies followed by candlelit portraits in South Delhi.',
    src: px('30169492', 1200),
    fullSrc: px('30169492', 1800),
    alt: 'Indian wedding couple standing beneath warm evening ceremony lights during an outdoor celebration',
  },
  {
    id: 'story-jaipur',
    title: 'Rohan & Diya',
    location: 'Jaipur Heritage Estate',
    category: 'Pre-Weddings',
    summary: 'Early morning sandstone arches, unhurried silhouettes, and quiet anticipation.',
    src: px('33612145', 1200),
    fullSrc: px('33612145', 1800),
    alt: 'Indian couple in formal ethnic attire framed by historic Jaipur palace arches',
  },
  {
    id: 'story-haldi',
    title: 'Vikram & Tara',
    location: 'Gurugram, Delhi NCR',
    category: 'Weddings',
    summary: 'Turmeric, laughter, and floral petals woven into an intimate morning Haldi ritual.',
    src: px('33078527', 1200),
    fullSrc: px('33078527', 1800),
    alt: 'Joyful Indian bride and groom celebrating their vibrant morning Haldi ritual surrounded by family',
  },
];

export const HOME_SERVICES_TEASER = [
  {
    num: '01',
    title: 'Wedding Photography',
    description: 'Editorial and unscripted documentary coverage across Haldi, Mehendi, Sangeet, and the Pheras.',
    src: px('36393387', 900),
    alt: 'Traditional Indian wedding ritual showered with fresh rose petals',
    href: '/services/#wedding-photography',
  },
  {
    num: '02',
    title: 'Pre-Wedding Photography',
    description: 'Thoughtfully directed couple sessions across heritage forts, quiet gardens, and architectural spaces.',
    src: px('39625024', 900),
    alt: 'Indian couple walking hand in hand during a sunlit outdoor pre-wedding portrait session',
    href: '/services/#pre-wedding-photography',
  },
  {
    num: '03',
    title: 'Cinematic Wedding Films',
    description: 'Atmospheric, story-led wedding cinema anchored in ambient sound, vows, and human emotion.',
    src: px('20747830', 900),
    alt: 'Wide atmospheric frame of an Indian wedding ceremony glowing under evening lights',
    href: '/services/#cinematic-wedding-films',
  },
  {
    num: '04',
    title: 'Destination Weddings',
    description: 'Dedicated multi-day visual teams travelling from Delhi NCR to Udaipur, Jaipur, Goa, and beyond.',
    src: px('33485963', 900),
    alt: 'Heritage palace courtyard setting prepared for a multi-day destination wedding',
    href: '/services/#destination-weddings',
  },
];

export const STUDIO_PILLARS = [
  {
    num: '01',
    title: 'Unscripted Documentary Gaze',
    description: 'We let rituals unfold naturally, stepping back so real tears, stolen glances, and family warmth lead every frame.',
  },
  {
    num: '02',
    title: 'Editorial Direction Without Stiffness',
    description: 'During couple portraits, calm and understated guidance ensures you look composed, graceful, and entirely yourselves.',
  },
  {
    num: '03',
    title: 'Timeless Colour Grading',
    description: 'Warm ivory tones, rich crimsons, and natural skin fidelity designed to age gracefully decades from today.',
  },
  {
    num: '04',
    title: 'Discreet Multi-Ceremony Presence',
    description: 'An experienced crew attuned to North Indian wedding rhythms—moving quietly around the mandap and elders.',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'Looking through our gallery felt like reliving the quiet pauses between ceremonies—the glances our parents thought no one saw. Nothing felt staged or rushed.',
    couple: 'Meera & Aarav (Demo Story)',
    venue: 'Udaipur Destination Wedding',
  },
  {
    quote:
      'We wanted imagery that felt like an editorial magazine rather than a loud highlight reel. Frame & Vows brought calm energy into every room from Haldi to reception.',
    couple: 'Ananya & Kabir (Demo Story)',
    venue: 'Chattarpur, New Delhi',
  },
  {
    quote:
      'From our dawn pre-wedding session in Jaipur to our midnight pheras, every portrait feels deeply personal and understatedly timeless.',
    couple: 'Diya & Rohan (Demo Story)',
    venue: 'Jaipur & Delhi NCR',
  },
];

export const ABOUT_TEASER_IMAGE = {
  src: px('30657776', 1200),
  alt: 'Documentary photographer framing an authentic candid portrait in natural light',
};

export const JOURNAL_GALLERY = [
  {
    id: 'jg-1',
    title: 'Mirror Bridal Study',
    category: 'Bridal Portraits',
    location: 'New Delhi',
    src: px('28941551', 800),
    fullSrc: px('28941551', 1600),
    alt: 'Indian bride in embroidered lehenga reflected softly in a dressing mirror',
  },
  {
    id: 'jg-2',
    title: 'Floral Haldi Morning',
    category: 'Weddings',
    location: 'Gurugram',
    src: px('29496276', 800),
    fullSrc: px('29496276', 1600),
    alt: 'Marigold and floral decor framing an intimate Indian Haldi ceremony',
  },
  {
    id: 'jg-3',
    title: 'Henna & Laughter',
    category: 'Bridal Portraits',
    location: 'Vasant Kunj, New Delhi',
    src: px('19590224', 800),
    fullSrc: px('19590224', 1600),
    alt: 'Smiling Indian bride surrounded by friends displaying fresh henna designs',
  },
  {
    id: 'jg-4',
    title: 'Crimson Bridal Heirloom',
    category: 'Bridal Portraits',
    location: 'Jaipur',
    src: px('30497750', 800),
    fullSrc: px('30497750', 1600),
    alt: 'Classic editorial portrait of an Indian bride wearing traditional gold jewellery',
  },
  {
    id: 'jg-5',
    title: 'Royal Sherwani Study',
    category: 'Weddings',
    location: 'Mehrauli, New Delhi',
    src: px('7188384', 800),
    fullSrc: px('7188384', 1600),
    alt: 'Indian groom outdoors wearing an embroidered black-and-gold sherwani and turban',
  },
  {
    id: 'jg-6',
    title: 'Quiet Garden Walk',
    category: 'Engagements',
    location: 'Lodhi Gardens, New Delhi',
    src: px('32060316', 800),
    fullSrc: px('32060316', 1600),
    alt: 'Engaged Indian couple dressed in coordinated traditional attire during golden hour',
  },
];

export const PORTFOLIO_ITEMS = [
  {
    id: 'p-01',
    title: 'The Courtyard Varmala',
    category: 'Weddings',
    location: 'Chattarpur, New Delhi',
    aspect: 'landscape',
    src: px('28120538', 1100),
    fullSrc: px('28120538', 1800),
    alt: 'Indian bride and groom exchanging garlands during an outdoor varmala ceremony',
  },
  {
    id: 'p-02',
    title: 'Reflections Before the Mandap',
    category: 'Bridal Portraits',
    location: 'The Lodhi, New Delhi',
    aspect: 'portrait',
    src: px('28941551', 1000),
    fullSrc: px('28941551', 1600),
    alt: 'Indian bride in traditional red attire reflected in an ornate mirror',
  },
  {
    id: 'p-03',
    title: 'Sandstone & Silk',
    category: 'Pre-Weddings',
    location: 'Jaipur Heritage Fort',
    aspect: 'portrait',
    src: px('33612145', 1000),
    fullSrc: px('33612145', 1600),
    alt: 'Couple standing beneath historic Rajasthani arches during a pre-wedding shoot',
  },
  {
    id: 'p-04',
    title: 'Golden Hour Promise',
    category: 'Engagements',
    location: 'Sunder Nursery, New Delhi',
    aspect: 'portrait',
    src: px('39625024', 1000),
    fullSrc: px('39625024', 1600),
    alt: 'Indian engagement couple portrait outdoors in warm afternoon light',
  },
  {
    id: 'p-05',
    title: 'The Night of Sacred Fire — Film Still',
    category: 'Cinematic Films',
    location: 'Udaipur Palace',
    aspect: 'landscape',
    isFilm: true,
    filmNote: '4K Documentary Wedding Feature · Ambient Vows & Live Shehnai',
    src: px('30169492', 1100),
    fullSrc: px('30169492', 1800),
    alt: 'Atmospheric night wedding ceremony film frame with warm ambient lanterns',
  },
  {
    id: 'p-06',
    title: 'Saffron & Marigold Morning',
    category: 'Weddings',
    location: 'Gurugram, Delhi NCR',
    aspect: 'portrait',
    src: px('33078527', 1000),
    fullSrc: px('33078527', 1600),
    alt: 'Indian couple celebrating their vibrant Haldi ceremony outdoors',
  },
  {
    id: 'p-07',
    title: 'Heirloom Polki & Crimson',
    category: 'Bridal Portraits',
    location: 'South Delhi',
    aspect: 'portrait',
    src: px('40121869', 1000),
    fullSrc: px('40121869', 1600),
    alt: 'South Asian bride in rich red bridal lehenga and heritage jewellery',
  },
  {
    id: 'p-08',
    title: 'Petal Shower Ritual',
    category: 'Weddings',
    location: 'Neemrana Fort',
    aspect: 'landscape',
    src: px('36393387', 1100),
    fullSrc: px('36393387', 1800),
    alt: 'Traditional Indian wedding ritual surrounded by falling rose petals',
  },
  {
    id: 'p-09',
    title: 'Quiet Embrace at Dusk',
    category: 'Pre-Weddings',
    location: 'Mehrauli, New Delhi',
    aspect: 'portrait',
    src: px('35069916', 1000),
    fullSrc: px('35069916', 1600),
    alt: 'Indian couple embracing in traditional attire during golden hour',
  },
  {
    id: 'p-10',
    title: 'Intricate Bridal Mehendi',
    category: 'Bridal Portraits',
    location: 'Noida, Delhi NCR',
    aspect: 'portrait',
    src: px('36354615', 1000),
    fullSrc: px('36354615', 1600),
    alt: 'Detailed traditional bridal henna art applied on arms and hands',
  },
  {
    id: 'p-11',
    title: 'Evening Courtyard — Film Still',
    category: 'Cinematic Films',
    location: 'Lake Pichola, Udaipur',
    aspect: 'landscape',
    isFilm: true,
    filmNote: 'Destination Cinema Teaser · Dual-Camera Anamorphic Look',
    src: px('33485963', 1100),
    fullSrc: px('33485963', 1800),
    alt: 'Grand Indian palace courtyard lit up for a destination wedding film',
  },
  {
    id: 'p-12',
    title: 'Grace in Heritage Verandah',
    category: 'Bridal Portraits',
    location: 'Jaipur',
    aspect: 'portrait',
    src: px('38526712', 1000),
    fullSrc: px('38526712', 1600),
    alt: 'Traditional Indian bride standing in a historic heritage corridor',
  },
  {
    id: 'p-13',
    title: 'Coordinated Classic Portraits',
    category: 'Engagements',
    location: 'New Delhi',
    aspect: 'portrait',
    src: px('32060316', 1000),
    fullSrc: px('32060316', 1600),
    alt: 'Engaged South Asian couple posing serenely in classic ethnic wear',
  },
  {
    id: 'p-14',
    title: 'Sangeet & Celebration — Film Still',
    category: 'Cinematic Films',
    location: 'Aerocity, New Delhi',
    aspect: 'landscape',
    isFilm: true,
    filmNote: 'Sangeet & Baraat Highlight Film · Synchronized Multi-Track Audio',
    src: px('36883007', 1100),
    fullSrc: px('36883007', 1800),
    alt: 'Colorful traditional Indian wedding celebration in full motion',
  },
  {
    id: 'p-15',
    title: 'Garlands Beneath the Mandap',
    category: 'Weddings',
    location: 'Jaipur',
    aspect: 'landscape',
    src: px('9778787', 1100),
    fullSrc: px('9778787', 1800),
    alt: 'Bride and groom smiling during the Jaimala floral garland exchange',
  },
  {
    id: 'p-16',
    title: 'Turmeric & Sunshine Morning',
    category: 'Pre-Weddings',
    location: 'Udaipur',
    aspect: 'portrait',
    src: px('35327989', 1000),
    fullSrc: px('35327989', 1600),
    alt: 'Indian bride smiling during an intimate outdoor Haldi pre-wedding celebration',
  },
  {
    id: 'p-17',
    title: 'The Groom’s Morning Ritual',
    category: 'Weddings',
    location: 'New Delhi',
    aspect: 'portrait',
    src: px('12668928', 1000),
    fullSrc: px('12668928', 1600),
    alt: 'Indian groom in royal sherwani and turban portrait before the wedding procession',
  },
  {
    id: 'p-18',
    title: 'Roka & Family Blessings',
    category: 'Engagements',
    location: 'Punjabi Bagh, New Delhi',
    aspect: 'portrait',
    src: px('29226150', 1000),
    fullSrc: px('29226150', 1600),
    alt: 'Indian bride smiling during an intimate pre-wedding blessing ritual',
  },
];

export const SERVICES_LIST = [
  {
    id: 'wedding-photography',
    num: '01',
    title: 'Wedding Photography',
    description:
      'Complete documentary and editorial coverage of your wedding celebrations—honouring both the grandeur of the rituals and the fleeting, unscripted moments between family and friends.',
    includes: [
      'Lead and associate documentary photographers matched to guest scale',
      'Full coverage across Haldi, Mehendi, Sangeet, Baraat, Pheras, and Reception',
      'Curated bridal, groom, and family portrait direction without disrupting ceremony timelines',
      'Colour-graded high-resolution digital gallery delivered privately online',
    ],
    src: px('36393387', 1200),
    alt: 'Traditional Indian wedding ceremony moment surrounded by rose petals',
  },
  {
    id: 'pre-wedding-photography',
    num: '02',
    title: 'Pre-Wedding Photography',
    description:
      'Unhurried editorial couple sessions designed around architecture, morning light, and genuine chemistry—giving you timeless frames and complete comfort in front of the lens before the wedding week begins.',
    includes: [
      'Concept moodboarding, location guidance across Delhi NCR or heritage destinations',
      'Wardrobe colour-palette consultation tailored to architectural backdrops',
      'Relaxed half-day or full-day golden hour photography session',
      'Private high-resolution gallery ideal for wedding invitations and keepsake prints',
    ],
    src: px('33612145', 1200),
    alt: 'Couple photographed in traditional wear amidst Jaipur heritage architecture',
  },
  {
    id: 'cinematic-wedding-films',
    num: '03',
    title: 'Cinematic Wedding Films',
    description:
      'Story-driven wedding cinema crafted with restraint and emotional depth. We weave spoken blessings, laughter, music, and quiet atmosphere into films you will revisit for decades.',
    includes: [
      'Dedicated cinema unit with stabilized and natural-light prime optics',
      'Clean ambient sound recording of vows, speeches, and live ceremony music',
      'Bespoke teaser film and an editorial full-length feature documentary',
      'Licensed music curation and film-inspired colour finishing',
    ],
    src: px('30169492', 1200),
    alt: 'Atmospheric night wedding frame captured in cinematic lighting',
  },
  {
    id: 'engagement-photography',
    num: '04',
    title: 'Engagement Photography',
    description:
      'Intimate documentation of your Roka, ring ceremony, or cocktail evening—capturing the warmth of two families coming together with effortless polish and natural elegance.',
    includes: [
      'Candid storytelling of family welcomes, ring exchange, and celebrations',
      'Dedicated couple portraits styled around venue lighting and attire',
      'Fast preview selection for announcements and family sharing',
      'Curated high-resolution online gallery with print-ready files',
    ],
    src: px('39625024', 1200),
    alt: 'Engaged Indian couple sharing a candid moment outdoors',
  },
  {
    id: 'destination-weddings',
    num: '05',
    title: 'Destination Weddings',
    description:
      'Comprehensive visual teams travelling from Delhi NCR to palace venues in Udaipur, Jaipur, Jodhpur, Rishikesh, Goa, and international destinations—managing multi-day logistics seamlessly.',
    includes: [
      'Pre-event venue light scouting and ceremony schedule alignment with planners',
      'Synchronized multi-photographer and cinema crew across 2 to 4 celebration days',
      'Coverage of welcome dinners, poolside celebrations, and formal receptions',
      'Bespoke travel coordination and dedicated post-production curation',
    ],
    src: px('33485963', 1200),
    alt: 'Palace courtyard venue in Rajasthan styled for a destination wedding',
  },
  {
    id: 'wedding-albums',
    num: '06',
    title: 'Wedding Albums',
    description:
      'A wedding story deserves a physical heirloom beyond screens. Our handcrafted fine-art coffee-table albums are laid out like editorial monographs on archival cotton paper.',
    includes: [
      'Custom narrative page sequencing designed in-house with your review',
      'Archival matte museum-grade lay-flat spreads with rich tonal depth',
      'Hand-bound linen, raw silk, or leatherette cover finishes in muted tones',
      'Protective presentation keepsake box crafted for generational longevity',
    ],
    src: px('36354615', 1200),
    alt: 'Intricate bridal mehendi and traditional details preserved in fine-art wedding albums',
  },
];

export const TEAM_PROFILES = [
  {
    name: 'Raghav Malhotra',
    role: 'Creative Director & Lead Photographer',
    badge: 'Fictional Demo Profile',
    bio: 'Leads visual storytelling, natural-light portraiture, and documentary pacing across multi-day weddings in Delhi NCR and Rajasthan.',
    src: px('28802603', 900),
    alt: 'Fictional profile portrait representing lead creative director in traditional Indian attire',
  },
  {
    name: 'Nandini Verma',
    role: 'Co-Founder & Editorial Portrait Lead',
    badge: 'Fictional Demo Profile',
    bio: 'Focuses on intimate bridal portraits, family heirlooms, and sensitive coverage of pre-wedding rituals and human emotion.',
    src: px('38526712', 900),
    alt: 'Fictional profile portrait representing editorial portrait photographer in a heritage setting',
  },
  {
    name: 'Arjun Sengupta',
    role: 'Head of Wedding Cinema',
    badge: 'Fictional Demo Profile',
    bio: 'Directs narrative wedding films with a quiet eye for ambient sound, architectural framing, and unhurried editorial pacing.',
    src: px('30657776', 900),
    alt: 'Fictional profile portrait of a visual storyteller holding a camera',
  },
];
