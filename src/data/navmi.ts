import type {
  BudgetPreset,
  CaseStudy,
  Destination,
  FaqItem,
  FormatOption,
  GalleryPhoto,
  Glimpse,
  ServiceItem,
  Testimonial,
} from "@/types/navmi";

export const HERO_IMAGE =
  "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1800&q=85";

export interface HeroSlide {
  id: string;
  eyebrow: string;
  headlineStart: string;
  headlineAccent: string;
  headlineEnd: string;
  subtitle: string;
  locationNote: string;
  image: string;
  alt: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "sanctuary",
    eyebrow: "Retreat & Wellness · Corporate Offsites · Curated Experiences",
    headlineStart: "Gatherings that feel ",
    headlineAccent: "unhurried,",
    headlineEnd: "remembered long after Monday.",
    subtitle:
      "Navmi designs bespoke retreats, wellness escapes, and leadership offsites across India's finest estates and coastal sanctuaries — choreographed with editorial calm.",
    locationNote: "Bengaluru · Kochi · Chennai · Goa",
    image:
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1800&q=85",
    alt: "Serene luxury tropical retreat pool surrounded by lush greenery",
  },
  {
    id: "estates",
    eyebrow: "02 · Misty Hills & Estate Buyouts",
    headlineStart: "Clear thinking grows in ",
    headlineAccent: "quiet green valleys.",
    headlineEnd: "",
    subtitle:
      "Trade fluorescent conference rooms for shade-grown coffee plantations, timber verandas, and evening fireside dialogues across the Western Ghats.",
    locationNote: "Coorg · Wayanad · Chickmagalur",
    image:
      "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1800&q=85",
    alt: "Misty green coffee hills and lush landscape in Coorg",
  },
  {
    id: "wellness",
    eyebrow: "03 · Mindful Retreat & Wellness",
    headlineStart: "Slow mornings, deep breath, ",
    headlineAccent: "teams restored.",
    headlineEnd: "",
    subtitle:
      "From dawn breathwork and Ayurvedic nourishment to unhurried pacing between strategy sessions, wellness is woven into every hour we design.",
    locationNote: "Breathwork · Ayurveda · Sound & Stillness",
    image:
      "https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=1800&q=85",
    alt: "Calm sunrise wellness and yoga retreat practice",
  },
  {
    id: "coastal",
    eyebrow: "04 · Coastal & Backwater Escapes",
    headlineStart: "Golden-hour tables by the ",
    headlineAccent: "water's edge.",
    headlineEnd: "",
    subtitle:
      "Barefoot lantern galas in South Goa, silent kettuvallam strategy floats in Kumarakom, and effortless cliffside celebrations in Phuket.",
    locationNote: "South Goa · Kumarakom · Phuket",
    image:
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1800&q=85",
    alt: "Tropical infinity pool overlooking calm coastal palms at sunset",
  },
];

export const WHATSAPP_NUMBER = "919845001928";

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "You Talk, We Listen",
    subtitle: "Discovery & Intent",
    description:
      "A calm 30-minute conversation about who your people are, what quarter you just closed, and the feeling you want everyone carrying back on Monday morning.",
  },
  {
    number: "02",
    title: "We Design the Story",
    subtitle: "Curated Blueprint",
    description:
      "Within 48 hours, you receive three hand-picked property pairings, a paced itinerary that leaves room to breathe, and transparent per-head costing.",
  },
  {
    number: "03",
    title: "You Show Up",
    subtitle: "On-Ground Stewardship",
    description:
      "From airport pickups and coffee table welcome notes to AV checks and midnight bonfire transitions, our hospitality producers run every cue quietly.",
  },
];

export const STATS = [
  { value: "200+", label: "Companies Hosted" },
  { value: "20,000+", label: "Professionals Moved" },
  { value: "100%", label: "On-Time Delivery" },
  { value: "4.9★", label: "Client Satisfaction" },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "aranya-fintech-coorg",
    client: "Kaveri Pay",
    industry: "Series B Fintech",
    title: "Coffee Hills Reset for 120 Engineers & Product Leads",
    location: "Coorg, Karnataka",
    participants: "120 guests",
    duration: "3 Days · 2 Nights",
    eventType: "Domestic Corporate Offsite",
    summary:
      "After six months of hyper-growth hiring across three cities, Kaveri Pay asked for an offsite where newly remote squads could actually meet — without forced icebreakers.",
    challenge:
      "Over 45% of attendees had never met in person, and previous hotel-ballroom events had felt rigid and exhausting.",
    approach: [
      "Bought out a 28-acre estate bungalow property ringed by shade-grown Arabica plantations.",
      "Replaced slide-heavy mornings with shaded courtyard fireside rounds and quiet focus alcoves.",
      "Hosted a twilight estate harvest dinner featuring regional Kodava cuisine and acoustic folk musicians.",
    ],
    outcomes: [
      { label: "Post-Retreat eNPS", value: "94 / 100" },
      { label: "Attendance Rate", value: "98%" },
      { label: "Schedule Variance", value: "0 min" },
    ],
    quote:
      "Navmi understood that great teams don't need loud DJ nights every hour. They built silence, beauty, and warmth into the agenda.",
    quoteAuthor: "Rohan Deshmukh",
    quoteRole: "VP Engineering, Kaveri Pay",
    image:
      "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Misty green coffee hills in Coorg surrounding a serene retreat",
  },
  {
    id: "solis-saas-goa",
    client: "Veridian Cloud",
    industry: "Enterprise SaaS",
    title: "Sunlit Product Summit & Coastal Jubilee",
    location: "South Goa",
    participants: "210 guests",
    duration: "4 Days · 3 Nights",
    eventType: "MICE & Annual Conference",
    summary:
      "An annual global kickoff uniting engineering, sales, and customer success along South Goa's quieter palms — blending crisp keynote production with barefoot dinners.",
    challenge:
      "Coordinating 18 flight arrivals from Bengaluru, Mumbai, Delhi, and Singapore while running simultaneous dual-track townhalls.",
    approach: [
      "Chartered staggered airport transfers with live concierge tracking and instant digital key check-in.",
      "Engineered a warm linen-and-teak plenary stage overlooking the Arabian Sea instead of a windowless hall.",
      "Closed with a candlelit lawn gala showcasing local Goan artisans, vinyl selectors, and custom welcome trunks.",
    ],
    outcomes: [
      { label: "Transfer Accuracy", value: "100%" },
      { label: "Session Attendance", value: "96%" },
      { label: "Saved Planning Hrs", value: "140+" },
    ],
    quote:
      "Every mic cue, dietary card, and shuttle ran with the composure of a luxury wedding and the precision of an ops team.",
    quoteAuthor: "Meera Krishnan",
    quoteRole: "Chief of Staff, Veridian Cloud",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Sunlit palm-lined beach coast in South Goa",
  },
  {
    id: "meridian-leadership-kumarakom",
    client: "Saffron Capital",
    industry: "Venture & Advisory",
    title: "Private Backwater Strategy Retreat for Founders & LPs",
    location: "Kumarakom, Kerala",
    participants: "24 executives",
    duration: "3 Days · 2 Nights",
    eventType: "Leadership Retreat",
    summary:
      "An unhurried annual planning conclave on the quiet edge of Vembanad Lake, crafted for deep strategic clarity and discreet high-trust hospitality.",
    challenge:
      "Senior leaders arrived fatigued from back-to-back board seasons and needed total privacy, impeccable food, and zero logistical friction.",
    approach: [
      "Reserved a secluded wing of heritage waterfront villas with dedicated butler service and private decks.",
      "Curated a sunset kettuvallam (houseboat) strategy float paired with moderated Chatham House dialogues.",
      "Offered optional dawn Ayurveda consultations, birdwatching walks, and filter-coffee journaling mornings.",
    ],
    outcomes: [
      { label: "LP Satisfaction", value: "5.0 / 5" },
      { label: "Repeat Booking", value: "3rd Year" },
      { label: "Privacy Incidents", value: "0" },
    ],
    quote:
      "We finished a year's worth of difficult capital decisions before noon on day two. The setting quietly did half the work.",
    quoteAuthor: "Ananya Nair",
    quoteRole: "Managing Partner, Saffron Capital",
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Tranquil palm-fringed Kerala backwaters near Kumarakom",
  },
  {
    id: "nordic-design-pondicherry",
    client: "Kalpa Studio",
    industry: "Product Design Agency",
    title: "Courtyard Workation & Craft Immersion Week",
    location: "Pondicherry",
    participants: "38 guests",
    duration: "5 Days · 4 Nights",
    eventType: "Remote-First Workation",
    summary:
      "A five-day blend of deep sprint work and coastal inspiration hosted inside restored mustard-yellow French Quarter villas.",
    challenge:
      "Balancing reliable dual-line fiber internet for daily design reviews with genuine cultural immersion.",
    approach: [
      "Equipped every heritage courtyard with acoustic booths, dual ISP failover, and ergonomic seating.",
      "Scheduled pottery and block-printing studios after 4 PM to spark cross-discipline creative energy.",
      "Mapped a curated morning bicycle trail along Rock Beach and local artisanal bakeries.",
    ],
    outcomes: [
      { label: "Uptime SLA", value: "99.98%" },
      { label: "Sprint Goals Hit", value: "100%" },
      { label: "Team Rating", value: "4.95 / 5" },
    ],
    quote:
      "We shipped a full design system revamp while eating fresh croissants under bougainvillea. Unmatched balance.",
    quoteAuthor: "Kabir Malhotra",
    quoteRole: "Co-founder, Kalpa Studio",
    image:
      "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Warm heritage architecture and vibrant coastal atmosphere in Pondicherry",
  },
  {
    id: "atlas-phuket-club",
    client: "Trident Logistics",
    industry: "Supply Chain Tech",
    title: "President's Club Escape on the Andaman Coast",
    location: "Phuket, Thailand",
    participants: "85 guests",
    duration: "4 Days · 3 Nights",
    eventType: "International Offsite",
    summary:
      "A celebratory international reward trip recognizing top performers across India and Southeast Asia with effortless visa, flight, and villa choreography.",
    challenge:
      "Managing passports, group visas, multi-city departures, and elevated celebratory moments without feeling like a packaged tour.",
    approach: [
      "Built a private pre-departure concierge portal handling flight seatings, insurance, and express immigration.",
      "Booked a cliffside resort overlooking private turquoise coves with curated catamaran island hopping.",
      "Designed monogrammed leather travel folios and a barefoot fire-lit closing awards dinner.",
    ],
    outcomes: [
      { label: "Visa Clearance", value: "85 / 85" },
      { label: "Top-Rep Retention", value: "97%" },
      { label: "NPS Score", value: "96 / 100" },
    ],
    quote:
      "It felt like travelling with a deeply connected friend who happened to own a hospitality house.",
    quoteAuthor: "Vikramaditya Rao",
    quoteRole: "Chief Revenue Officer, Trident Logistics",
    image:
      "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Turquoise Andaman coastline and limestone cliffs in Phuket",
  },
];

export const GLIMPSES: Glimpse[] = [
  {
    id: "glimpse-01",
    code: "GLIMPSE 01",
    category: "Wilderness",
    title: "Misty Estate Townhall & Kodava Harvest Table",
    location: "Coorg",
    durationLabel: "01:42 reel",
    company: "Kaveri Pay · 120 guests",
    mood: "Rain-washed canopy · Acoustic strings",
    description:
      "Opening morning mist drifting across teak verandas before a candid all-hands, followed by firewood-cooked lunches under pepper vines.",
    highlights: [
      "Dawn estate trek led by a fourth-generation planter",
      "Open-air wooden amphitheatre with subtle PA acoustics",
      "Candlelit Kodava long-table dinner & acoustic trio",
    ],
    image:
      "https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Lush misty evergreen forest canopy",
  },
  {
    id: "glimpse-02",
    code: "GLIMPSE 02",
    category: "Coastal",
    title: "Golden-Hour Catamaran & Barefoot Gala",
    location: "South Goa",
    durationLabel: "02:05 reel",
    company: "Veridian Cloud · 210 guests",
    mood: "Salt air · Brass lanterns · Warm jazz",
    description:
      "Two hundred colleagues gathering on lantern-lit manicured lawns as the sky turns amber over the sea — effortless energy, zero chaos.",
    highlights: [
      "Private sunset beach lounge with cold-pressed cocktails",
      "Zero-plastic artisanal bar featuring regional spirits",
      "Custom hand-loomed linen welcome totes waiting in rooms",
    ],
    image:
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Tropical infinity pool and palm trees at a coastal resort",
  },
  {
    id: "glimpse-03",
    code: "GLIMPSE 03",
    category: "Leadership",
    title: "Houseboat Dialogues on Vembanad Lake",
    location: "Kumarakom",
    durationLabel: "01:28 reel",
    company: "Saffron Capital · 24 leaders",
    mood: "Still water · Filter coffee · Discreet calm",
    description:
      "Trading fluorescence and calendar alerts for slow ripples, white-linen strategy tables, and unfiltered executive alignment.",
    highlights: [
      "Private double-deck wooden kettuvallam chartered for 6 hours",
      "Chef-crafted sadya served on warm banana leaves",
      "Dedicated scribe & strategy synthesis pack delivered Monday",
    ],
    image:
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Luxury waterfront retreat pool framed by palm trees",
  },
  {
    id: "glimpse-04",
    code: "GLIMPSE 04",
    category: "Culture",
    title: "Embers, Stories & Stargazing in the Ghats",
    location: "Wayanad",
    durationLabel: "01:54 reel",
    company: "Banyan Health · 65 guests",
    mood: "Woodsmoke · Wool throws · Unplugged guitars",
    description:
      "No PowerPoints after sundown. Just a crackling stone firepit, steaming cardamom chai, and cross-functional teams truly listening.",
    highlights: [
      "Facilitated storytelling circle designed for quiet voices too",
      "Heated terracotta chai service & wood-fired flatbreads",
      "Guided night-sky astronomy walk with portable telescopes",
    ],
    image:
      "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Warm glowing evening bonfire gathering in the hills",
  },
  {
    id: "glimpse-05",
    code: "GLIMPSE 05",
    category: "International",
    title: "Andaman Horizon & Cliffside Celebration",
    location: "Phuket",
    durationLabel: "02:18 reel",
    company: "Trident Logistics · 85 guests",
    mood: "Turquoise coves · Crisp linen · Celebratory warmth",
    description:
      "Rewarding a record-breaking year with private island coves, effortless multi-city transfers, and an awards evening framed by lantern light.",
    highlights: [
      "Fast-track group immigration & monogrammed luggage tags",
      "Half-day private catamaran charter to quiet limestone bays",
      "Bespoke cliffside tasting menu celebrating regional flavours",
    ],
    image:
      "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Scenic tropical cliffs and clear water in Thailand",
  },
  {
    id: "glimpse-06",
    code: "GLIMPSE 06",
    category: "Culture",
    title: "Sunrise Breathwork & Slow Mornings",
    location: "Pondicherry",
    durationLabel: "01:16 reel",
    company: "Kalpa Studio · 38 guests",
    mood: "Sea breeze · Incense · Unhurried craft",
    description:
      "Before laptops open, an optional sunlit courtyard practice sets a calmer cadence for product sprints and bold creative critiques.",
    highlights: [
      "Gentle restorative yoga led by local instructors",
      "Sourdough & single-origin coffee table ready post-practice",
      "Evening block-printing workshop with master artisans",
    ],
    image:
      "https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Morning wellness and yoga session in calm natural light",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "voice-01",
    indexLabel: "01 / 06",
    quote:
      "Every single person on our 140-member team walked away feeling genuinely cared for — not processed through a corporate checklist. Navmi made hospitality feel human again.",
    name: "Nandini Menon",
    role: "Head of People & Culture",
    company: "Loomis Labs",
    offsiteTitle: "Annual All-Hands · Coorg",
    location: "Coorg, Karnataka",
    groupSize: "140 guests",
    fullStory: [
      "We had tried planning two previous offsites in-house, and by the time we landed in Bengaluru our people ops team was too exhausted to enjoy a single conversation. This year, we handed the brief to Navmi six weeks out.",
      "What surprised us most wasn't just the logistics — though every shuttle, room allocation, and Jain/vegan dietary request was flawless — it was the pacing. They gently pushed back on our over-packed spreadsheet and carved out afternoon estate walks and quiet coffee windows.",
      "Our post-offsite survey came back with a 4.96/5 score, and six months later engineers still reference the dinner conversations from that first misty night.",
    ],
    takeaway: "4.96 / 5 employee rating across 140 attendees",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "voice-02",
    indexLabel: "02 / 06",
    quote:
      "Our leadership retreat needed confidentiality, calm spaces, and remarkable food. Navmi delivered all three without once intruding on the room.",
    name: "Siddharth Verma",
    role: "Co-founder & CEO",
    company: "Northstar Compute",
    offsiteTitle: "Executive Strategy Retreat",
    location: "Kumarakom, Kerala",
    groupSize: "22 leaders",
    fullStory: [
      "As a distributed executive team spanning San Francisco and Bengaluru, our twice-a-year summits carry real strategic weight. We don't need gimmicks — we need quiet architecture, strong coffee, and zero friction.",
      "Navmi scouted four properties personally and recommended a serene lakeside sanctuary we hadn't even seen online. They handled private transfers, discreet AV setup, and a sunset boat dinner where our biggest product bet of the year took shape.",
      "They remain our first call before every fiscal planning cycle.",
    ],
    takeaway: "3 consecutive leadership retreats hosted",
    image:
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "voice-03",
    indexLabel: "03 / 06",
    quote:
      "Moving 210 colleagues from four hubs to South Goa sounded intimidating until Navmi turned the entire production into a single calm WhatsApp thread.",
    name: "Priyanka Iyer",
    role: "VP Operations",
    company: "Veridian Cloud",
    offsiteTitle: "Global Product Jubilee",
    location: "South Goa",
    groupSize: "210 guests",
    fullStory: [
      "With 210 flights, three breakout tracks, and a gala dinner for investors and employees alike, margin for error was razor thin. Navmi assigned an on-ground director and six hospitality producers who seemed to anticipate problems before they existed.",
      "When a late monsoon shower threatened our lawn dinner, their team transitioned 210 place settings, string lights, and a live quartet into the colonnaded veranda in 28 minutes flat.",
      "Our board remarked it was the most cohesive company event they had ever attended in India.",
    ],
    takeaway: "Seamless rain-plan pivot executed in 28 minutes",
    image:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "voice-04",
    indexLabel: "04 / 06",
    quote:
      "Their curated Phuket trip didn't feel like a tourist package for a single second. Every restaurant, boat captain, and villa carried impeccable taste.",
    name: "Arjun Kulkarni",
    role: "Chief Revenue Officer",
    company: "Kestrel AI",
    offsiteTitle: "Sales Club International Escape",
    location: "Phuket, Thailand",
    groupSize: "68 guests",
    fullStory: [
      "When you're celebrating top-performing enterprise account executives, generic buffet hotels send the wrong message. We wanted the trip to feel bespoke and earned.",
      "Navmi orchestrated visa documentation, flight grouping from four airports, cliffside pool villas, and an unforgettable private bay cruise. Every guest received a monogrammed linen-bound itinerary on check-in.",
      "We saw a noticeable lift in Q1 morale and referrals simply from how thoughtfully Navmi represented our brand.",
    ],
    takeaway: "Zero visa delays across 68 international travelers",
    image:
      "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "voice-05",
    indexLabel: "05 / 06",
    quote:
      "Our remote-first engineers finally stopped feeling like Slack avatars. Pondicherry gave us the texture, warmth, and focus we'd been missing all year.",
    name: "Devika Sengupta",
    role: "Director of Engineering",
    company: "Fieldnote Systems",
    offsiteTitle: "Remote Squad Workation",
    location: "Pondicherry",
    groupSize: "42 guests",
    fullStory: [
      "Half our team works from tier-2 cities, so a classic weekend party didn't make sense. We needed five weekday days with rock-solid internet and evenings worth remembering.",
      "Navmi arranged dual-ISP redundancy in a gorgeous colonial courtyard, ergonomic work tables, and unforgettable evenings — from heritage walking tours to an intimate coastal seafood table.",
      "Cross-team PR velocity jumped meaningfully the month we returned.",
    ],
    takeaway: "99.98% internet uptime during a 5-day sprint",
    image:
      "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "voice-06",
    indexLabel: "06 / 06",
    quote:
      "Even their corporate gifting boxes carry the same restraint and craft — local coffee, beeswax candles, handwritten notes, zero plastic clutter.",
    name: "Farhan Siddiqui",
    role: "Head of Brand",
    company: "Solstice Ventures",
    offsiteTitle: "Founder Welcome Editions",
    location: "Pan-India Dispatch",
    groupSize: "350 bespoke kits",
    fullStory: [
      "We were tired of branded hoodies and cheap flasks ending up in drawers. Navmi partnered with small estates in Chikmagalur and ceramicists in Pondicherry to assemble founder welcome boxes we're genuinely proud to sign.",
      "Every box arrived on schedule across 14 cities with handwritten calligraphy cards and plastic-free packaging.",
      "We got more unprompted thank-you notes for these boxes than for any campaign we ran all year.",
    ],
    takeaway: "350 custom artisan kits delivered to 14 cities",
    image:
      "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1400&q=80",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "staycations-offsites",
    number: "01",
    title: "Staycations & Offsites",
    tagline: "Estate buyouts & unhurried gatherings",
    description:
      "End-to-end annual offsites and team getaways set in design-led heritage estates, forest lodges, and coastal sanctuaries across India.",
    idealFor: "20–300 guests · 2–4 nights",
    eventType: "Domestic Corporate Offsite",
    iconName: "Compass",
  },
  {
    id: "team-building",
    number: "02",
    title: "Team Building",
    tagline: "Connection without the clichés",
    description:
      "Thoughtfully facilitated workshops — from artisanal culinary challenges and acoustic jam circles to trail navigation and fireside dialogues.",
    idealFor: "15–200 guests · Half or full day",
    eventType: "Team Building & Culture",
    iconName: "Users",
  },
  {
    id: "leadership-retreat",
    number: "03",
    title: "Leadership Retreat",
    tagline: "Discreet spaces for bold thinking",
    description:
      "Private villas, curated moderation, culinary excellence, and restorative pacing designed for founders, CXOs, and board summits.",
    idealFor: "8–40 executives · 2–4 nights",
    eventType: "Leadership Retreat",
    iconName: "Crown",
  },
  {
    id: "mice-events",
    number: "04",
    title: "MICE & Events",
    tagline: "Hospitality meets stagecraft",
    description:
      "Large-scale townhalls, product launches, partner conclaves, and annual conferences produced with architectural warmth and zero AV hiccups.",
    idealFor: "100–600 guests · Multi-track",
    eventType: "MICE & Annual Conference",
    iconName: "Presentation",
  },
  {
    id: "international-offsites",
    number: "05",
    title: "International Offsites",
    tagline: "Seamless departures beyond borders",
    description:
      "President's Clubs and global team retreats across Phuket, Bali, Vietnam, and Sri Lanka — visas, group flights, yachts, and gala dinners handled.",
    idealFor: "25–200 guests · 4–6 nights",
    eventType: "International Offsite",
    iconName: "Globe",
  },
  {
    id: "corporate-gifting",
    number: "06",
    title: "Corporate Gifting",
    tagline: "Tactile objects worth keeping",
    description:
      "Small-batch Indian craft hampers, single-estate coffee sets, leather travel folios, and custom retreat welcome trunks shipped pan-India.",
    idealFor: "50–2,000 kits · Custom branding",
    eventType: "Corporate Gifting",
    iconName: "Gift",
  },
];

export const FORMAT_OPTIONS: FormatOption[] = [
  {
    id: "remote-first",
    label: "Format 01",
    title: "Remote-First Workation",
    duration: "4–7 Days",
    groupSize: "15–60 people",
    eventType: "Remote-First Workation",
    description:
      "For distributed teams craving a full week together — pairing dual-line high-speed internet and quiet focus zones with unforgettable evenings.",
    highlights: [
      "Redundant Wi-Fi & acoustic call corners",
      "All-day coffee, regional lunches & team dinners",
      "Optional evening craft, surf, or trail rituals",
    ],
    priceHint: "From ₹18,500 / person",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "domestic",
    label: "Format 02",
    title: "Domestic Offsite",
    duration: "2–4 Days",
    groupSize: "20–300 people",
    eventType: "Domestic Corporate Offsite",
    description:
      "Our signature format. Hand-picked resorts and heritage buyouts across Karnataka, Kerala, Goa, and Tamil Nadu with end-to-end stewardship.",
    highlights: [
      "Curated venue buyouts & seamless transfers",
      "Townhall staging, breakout rooms & AV",
      "Memorable closing night dinner & entertainment",
    ],
    priceHint: "From ₹14,000 / person",
    image:
      "https://images.unsplash.com/photo-1561501900-3701fa6a0864?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "international",
    label: "Format 03",
    title: "International Escape",
    duration: "4–6 Days",
    groupSize: "25–180 people",
    eventType: "International Offsite",
    description:
      "High-impact milestone retreats and President's Clubs in Phuket, Bali, Da Nang, and Colombo — choreographed like a private hospitality house.",
    highlights: [
      "Group flight coordination & visa desk",
      "Resort buyouts, island charters & experiences",
      "Dedicated bilingual Navmi producers on site",
    ],
    priceHint: "From ₹58,000 / person",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1400&q=80",
  },
];

export const DESTINATIONS: Destination[] = [
  {
    id: "coorg",
    name: "Coorg",
    region: "Karnataka · Western Ghats",
    picksCount: 4,
    tagline: "Mist-draped coffee estates, teak bungalows, and slow rains.",
    bestSeason: "Sep – May",
    driveFrom: "5.5 hrs from Bengaluru",
    image:
      "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1400&q=80",
    properties: [
      {
        id: "coorg-1",
        name: "Aranya Estate Sanctuary",
        style: "Heritage Coffee Plantation Resort",
        rooms: "56 cottages & pool villas",
        rateRange: "₹14,500 – ₹19,000 / night",
        bestFor: "Full buyouts · All-hands offsites",
        highlights: [
          "Glass-walled conference pavilion overlooking valley mist",
          "Private estate coffee-cupping & twilight trail walks",
          "Open-air Kodava hearth dining for up to 160 guests",
        ],
        image:
          "https://images.unsplash.com/photo-1544984243-ec57ea16fe25?auto=format&fit=crop&w=1400&q=80",
      },
      {
        id: "coorg-2",
        name: "Malabar Mist Bungalows",
        style: "Intimate Planter's Retreat",
        rooms: "24 restored colonial suites",
        rateRange: "₹11,000 – ₹14,500 / night",
        bestFor: "Leadership retreats & design sprints",
        highlights: [
          "Secluded wrap-around verandas with high-speed fiber",
          "Dedicated estate chef & firewood bonfire lawns",
          "Zero tourist footfall — complete executive privacy",
        ],
        image:
          "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80",
      },
      {
        id: "coorg-3",
        name: "Kaveri Ridge Forest Lodge",
        style: "Eco-Luxury Valley Resort",
        rooms: "78 terraced suites",
        rateRange: "₹9,500 – ₹13,000 / night",
        bestFor: "Large engineering & product teams",
        highlights: [
          "220-seater modular plenary hall + 4 breakout pods",
          "Heated infinity pool framed by rainforest canopy",
          "Dedicated lawn for acoustic evening galas",
        ],
        image:
          "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=80",
      },
      {
        id: "coorg-4",
        name: "The Pepper Vine Manor",
        style: "Boutique Courtyard Estate",
        rooms: "32 timber villas",
        rateRange: "₹12,000 – ₹16,000 / night",
        bestFor: "Cross-functional culture offsites",
        highlights: [
          "Shaded amphitheatre for fireside townhalls",
          "Farm-to-table kitchen with regional tasting menus",
          "Morning birdwatching & mindfulness decks",
        ],
        image:
          "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1400&q=80",
      },
    ],
  },
  {
    id: "goa",
    name: "Goa",
    region: "Konkan Coast · South & North",
    picksCount: 4,
    tagline: "Indo-Portuguese grace, quiet southern sands, and sunset lawns.",
    bestSeason: "Oct – Mar",
    driveFrom: "1 hr from GOI / GOX",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1400&q=80",
    properties: [
      {
        id: "goa-1",
        name: "Palolem Veranda Resort",
        style: "Barefoot Luxury Beachfront",
        rooms: "92 ocean & garden suites",
        rateRange: "₹13,500 – ₹18,500 / night",
        bestFor: "Company-wide summits & celebrations",
        highlights: [
          "Direct quiet beach frontage with sunset gala lawn",
          "Full-service ballroom divisible into 3 sprint halls",
          "Private catamaran charters & Konkani seafood feasts",
        ],
        image:
          "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1400&q=80",
      },
      {
        id: "goa-2",
        name: "Casa Terracotta Assagao",
        style: "Heritage Villa Collective",
        rooms: "22 private pool suites",
        rateRange: "₹15,000 – ₹21,000 / night",
        bestFor: "Founder & remote-first workations",
        highlights: [
          "Walkable to North Goa's finest cafés and studios",
          "Ergonomic long-table work verandah with fiber backup",
          "Private cocktail courtyard & chef-curated tapas",
        ],
        image:
          "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1400&q=80",
      },
      {
        id: "goa-3",
        name: "Cavelossim Dunes Spa & Retreat",
        style: "Five-Star Coastal Sanctuary",
        rooms: "140 sea-facing keys",
        rateRange: "₹12,000 – ₹16,500 / night",
        bestFor: "MICE, partner meets & 150+ pax",
        highlights: [
          "300-guest plenary space with natural daylight",
          "Multiple dining venues for staggered team dinners",
          "Dedicated wellness pavilion & lagoon pool",
        ],
        image:
          "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=1400&q=80",
      },
      {
        id: "goa-4",
        name: "Riverhouse Mandovi",
        style: "Boutique Backwater Hotel",
        rooms: "36 serene river suites",
        rateRange: "₹9,500 – ₹13,000 / night",
        bestFor: "Creative sprints & product teams",
        highlights: [
          "Unobstructed river sunset deck for team mixers",
          "Curated Old Goa heritage walks & pottery sessions",
          "Quiet atmosphere away from nightlife crowds",
        ],
        image:
          "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=80",
      },
    ],
  },
  {
    id: "wayanad",
    name: "Wayanad",
    region: "Kerala · Western Ghats",
    picksCount: 3,
    tagline: "Emerald rainforest valleys, waterfalls, and deep unplugging.",
    bestSeason: "Sep – Apr",
    driveFrom: "2.5 hrs from Calicut Airport",
    image:
      "https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?auto=format&fit=crop&w=1400&q=80",
    properties: [
      {
        id: "wayanad-1",
        name: "Cloudridge Rainforest Reserve",
        style: "Elevated Canopy Eco-Resort",
        rooms: "44 glass-and-timber villas",
        rateRange: "₹12,500 – ₹17,000 / night",
        bestFor: "Leadership resets & strategy offsites",
        highlights: [
          "Infinity pool suspended above misty spice valleys",
          "Guided dawn hikes & tribal culinary storytelling",
          "Warm timber strategy lounge with mountain views",
        ],
        image:
          "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1400&q=80",
      },
      {
        id: "wayanad-2",
        name: "Bamboo Creek Retreats",
        style: "Riverside Nature Lodge",
        rooms: "58 river cottages",
        rateRange: "₹8,500 – ₹11,800 / night",
        bestFor: "Team building & culture offsites",
        highlights: [
          "Natural outdoor lawns for collaborative challenges",
          "Evening campfire amphitheatre by flowing streams",
          "Authentic Malabar dining & live folk percussion",
        ],
        image:
          "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1400&q=80",
      },
      {
        id: "wayanad-3",
        name: "Vellarimala Tea Estate House",
        style: "Restored Plantation Manor",
        rooms: "26 heritage rooms",
        rateRange: "₹10,500 – ₹14,000 / night",
        bestFor: "Remote team retreats & hackathons",
        highlights: [
          "24/7 tea bar, fast mesh Wi-Fi & cozy library lounges",
          "Panoramic sunrise terrace for morning standups",
          "Full-estate exclusivity for teams of 25–50",
        ],
        image:
          "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1400&q=80",
      },
    ],
  },
  {
    id: "pondicherry",
    name: "Pondicherry",
    region: "Coromandel Coast · Tamil Nadu",
    picksCount: 3,
    tagline: "Bougainvillea courtyards, morning bakeries, and French Quarter calm.",
    bestSeason: "Oct – Mar",
    driveFrom: "3 hrs from Chennai",
    image:
      "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1400&q=80",
    properties: [
      {
        id: "pondi-1",
        name: "Maison Bougainvillea",
        style: "Restored White Town Heritage Hotel",
        rooms: "28 courtyard suites",
        rateRange: "₹9,800 – ₹13,500 / night",
        bestFor: "Design studios & creative workations",
        highlights: [
          "Two minutes from the sunrise promenade",
          "Sunlit internal courtyard wired for collaborative sprints",
          "Private rooftop tapas dinners under paper lanterns",
        ],
        image:
          "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1400&q=80",
      },
      {
        id: "pondi-2",
        name: "Auroville Orchard Sanctuary",
        style: "Minimalist Terracotta Retreat",
        rooms: "36 garden pavilions",
        rateRange: "₹8,200 – ₹11,500 / night",
        bestFor: "Mindful team offsites & startups",
        highlights: [
          "Shaded workshop shalas & organic orchard kitchen",
          "Guided pottery, sound healing & cycling trails",
          "Strong dual-ISP setup for hybrid working days",
        ],
        image:
          "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1400&q=80",
      },
      {
        id: "pondi-3",
        name: "Coromandel Sea Club",
        style: "Boutique Beachfront Resort",
        rooms: "64 sea-breeze rooms",
        rateRange: "₹10,500 – ₹14,500 / night",
        bestFor: "60–120 guest coastal gatherings",
        highlights: [
          "Sea-facing lawn ideal for evening townhalls",
          "Surf lesson mornings & wood-fired pizza socials",
          "Easy 3-hour coach access from Chennai hub",
        ],
        image:
          "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1400&q=80",
      },
    ],
  },
  {
    id: "kumarakom",
    name: "Kumarakom",
    region: "Kerala · Vembanad Lake",
    picksCount: 3,
    tagline: "Mirror-still backwaters, thatched villas, and timeless stillness.",
    bestSeason: "Sep – Mar",
    driveFrom: "1.5 hrs from Kochi Airport",
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1400&q=80",
    properties: [
      {
        id: "kuma-1",
        name: "Vembanad Heritage Waters",
        style: "Luxury Backwater Villa Resort",
        rooms: "48 lakeside villas",
        rateRange: "₹16,500 – ₹24,000 / night",
        bestFor: "CXO retreats & investor summits",
        highlights: [
          "Private wooden jetties & sunset kettuvallam floats",
          "Award-winning Ayurvedic wellness & thermal baths",
          "Elegant boardroom overlooking lily-filled lagoons",
        ],
        image:
          "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1400&q=80",
      },
      {
        id: "kuma-2",
        name: "Lagoon Palm Sanctuary",
        style: "Traditional Tharavadu Resort",
        rooms: "70 canal-front suites",
        rateRange: "₹11,500 – ₹15,500 / night",
        bestFor: "Mid-sized company retreats",
        highlights: [
          "Expansive meandering pool connecting every block",
          "Custom banana-leaf sadya & live classical flutes",
          "Private island venue for closing gala dinners",
        ],
        image:
          "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1400&q=80",
      },
      {
        id: "kuma-3",
        name: "Zari Backwater Collective",
        style: "Boutique Houseboat & Villa Stay",
        rooms: "20 villas + 4 luxury boats",
        rateRange: "₹13,000 – ₹18,000 / night",
        bestFor: "Unforgettable small-team rewards",
        highlights: [
          "Split days between private villas and floating decks",
          "Personal chef crafting fresh Karimeen pollichathu",
          "Unhurried bird sanctuary kayaking excursions",
        ],
        image:
          "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1400&q=80",
      },
    ],
  },
  {
    id: "phuket",
    name: "Phuket",
    region: "Thailand · Andaman Sea",
    picksCount: 4,
    tagline: "Limestone horizons, cliffside pools, and effortless celebration.",
    bestSeason: "Nov – Apr",
    driveFrom: "Direct flights from BLR / DEL / BOM",
    image:
      "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&w=1400&q=80",
    properties: [
      {
        id: "phuket-1",
        name: "Kamala Cliff Pavilion",
        style: "Ultra-Luxury Oceanfront Resort",
        rooms: "62 private pool suites",
        rateRange: "₹22,000 – ₹32,000 / night",
        bestFor: "President's Clubs & executive retreats",
        highlights: [
          "Panoramic Andaman amphitheatre for awards evenings",
          "Private yacht dock for Phi Phi & Phang Nga trips",
          "Bespoke Thai-Indian fusion catering teams",
        ],
        image:
          "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1400&q=80",
      },
      {
        id: "phuket-2",
        name: "Bang Tao Palm Retreat",
        style: "Design-Led Beach Club Resort",
        rooms: "110 lagoon & ocean rooms",
        rateRange: "₹14,500 – ₹20,000 / night",
        bestFor: "60–150 guest annual offsites",
        highlights: [
          "Quiet northern beach away from crowded tourist strips",
          "Daylit conference hall with modern stage lighting",
          "Sunset fire-lit beach BBQ & DJ lounge",
        ],
        image:
          "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=1400&q=80",
      },
      {
        id: "phuket-3",
        name: "Cape Panwa Sanctuary",
        style: "Secluded Peninsula Resort",
        rooms: "84 bay-view villas",
        rateRange: "₹16,000 – ₹23,000 / night",
        bestFor: "High-trust milestone celebrations",
        highlights: [
          "Private cove swimming & sunrise stand-up paddling",
          "Historic Sino-Portuguese dining house on property",
          "Seamless 40-min VIP transfer from Phuket airport",
        ],
        image:
          "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1400&q=80",
      },
      {
        id: "phuket-4",
        name: "Rawai Courtyard Villas",
        style: "Boutique Tropical Villa Village",
        rooms: "30 garden & plunge pool villas",
        rateRange: "₹12,500 – ₹17,500 / night",
        bestFor: "Startup workations & sales kickoffs",
        highlights: [
          "Private chef breakfasts & co-working garden deck",
          "Fast access to quieter southern island hopping",
          "Warm, intimate feel for close-knit teams",
        ],
        image:
          "https://images.unsplash.com/photo-1561501900-3701fa6a0864?auto=format&fit=crop&w=1400&q=80",
      },
    ],
  },
];

export const BUDGET_PRESETS: BudgetPreset[] = [
  {
    id: "50-offsite",
    chipLabel: "50-person offsite",
    title: "Signature Team Offsite · 50 Guests",
    eventType: "Domestic Corporate Offsite",
    groupSize: "50 guests",
    duration: "3 Days · 2 Nights",
    tier: "Premium",
    perPersonRange: "₹24,000 – ₹32,000",
    totalRange: "₹12.0L – ₹16.0L",
    inclusions: [
      "Twin-sharing boutique resort stay with all meals",
      "Private coach transfers from nearest airport/city",
      "Townhall AV setup, tea/coffee breaks & evening social",
      "1 signature curated local experience + Navmi producer",
    ],
    recommendedDestinations: ["Coorg", "Wayanad", "Pondicherry"],
    note: "Flights not included; single-occupancy upgrades available.",
  },
  {
    id: "leadership-retreat",
    chipLabel: "Leadership retreat",
    title: "Executive Strategy Retreat · 20 Leaders",
    eventType: "Leadership Retreat",
    groupSize: "20 guests",
    duration: "3 Days · 2 Nights",
    tier: "Luxury",
    perPersonRange: "₹46,000 – ₹62,000",
    totalRange: "₹9.2L – ₹12.4L",
    inclusions: [
      "Single-occupancy luxury villas & discreet butler service",
      "Chauffeur sedan transfers & private lounge access",
      "Bespoke boardroom, tasting menus & sunset yacht/boat",
      "Optional executive facilitator & custom leather folios",
    ],
    recommendedDestinations: ["Kumarakom", "Coorg", "Phuket"],
    note: "Ideal for annual planning, board reviews & founder resets.",
  },
  {
    id: "200-conference",
    chipLabel: "200-person conference",
    title: "Annual MICE & All-Hands · 200 Guests",
    eventType: "MICE & Annual Conference",
    groupSize: "200 guests",
    duration: "3 Days · 2 Nights",
    tier: "Premium",
    perPersonRange: "₹26,000 – ₹35,000",
    totalRange: "₹52.0L – ₹70.0L",
    inclusions: [
      "5-star resort block + multi-track plenary & breakout AV",
      "Stage design, LED wall, photographers & live direction",
      "Staggered airport desk, coach fleet & gala closing dinner",
      "Dedicated 6-member Navmi on-ground hospitality squad",
    ],
    recommendedDestinations: ["Goa", "Coorg", "Kumarakom"],
    note: "Includes rain-plan architecture & custom event microsite.",
  },
  {
    id: "team-workation",
    chipLabel: "Team workation",
    title: "Remote-First Workation · 35 Guests",
    eventType: "Remote-First Workation",
    groupSize: "35 guests",
    duration: "5 Days · 4 Nights",
    tier: "Standard–Premium",
    perPersonRange: "₹29,000 – ₹39,000",
    totalRange: "₹10.1L – ₹13.6L",
    inclusions: [
      "Heritage villa collective with dual-ISP Wi-Fi backup",
      "Ergonomic desks, acoustic corners & specialty coffee bar",
      "All weekday lunches, team dinners & welcome hampers",
      "2 after-work rituals (pottery, coastal cycle, bonfire)",
    ],
    recommendedDestinations: ["Pondicherry", "Goa", "Wayanad"],
    note: "Built so your team actually ships while recharging together.",
  },
];

export const TRUST_PILLARS = [
  {
    number: "01",
    title: "Radical Cost Transparency",
    description:
      "Line-by-line hotel, transfer, AV, and production sheets with direct partner rates — zero opaque markups buried in fine print.",
  },
  {
    number: "02",
    title: "Person-Checked Properties",
    description:
      "We sleep in the beds, taste the banquet menu, and speed-test the Wi-Fi before a single property enters our shortlist.",
  },
  {
    number: "03",
    title: "Single Point of Calm",
    description:
      "One senior producer owns your retreat from initial brief to post-event invoice reconciliation and GST compliance.",
  },
  {
    number: "04",
    title: "Contingency Built In",
    description:
      "Every outdoor gala has a dressed indoor backup, every remote venue has power & internet redundancy, and every flight delay is tracked live.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    number: "01",
    question: "How far in advance should we book our corporate offsite?",
    answer:
      "For domestic retreats of 20–100 guests, 6 to 10 weeks gives you the widest choice of design-led properties. Peak winter dates (November–February) in Goa, Coorg, and Phuket benefit from 12+ weeks of lead time, though we regularly pull off remarkable retreats in as little as 3 weeks.",
  },
  {
    number: "02",
    question: "What does Navmi actually handle end-to-end?",
    answer:
      "Everything: destination scouting, contract negotiation, rooming lists, dietary matrices, flights and ground transport, conference AV and stage styling, custom team experiences, welcome gifting, photographers, and on-ground hospitality directors. Your team simply boards the flight.",
  },
  {
    number: "03",
    question: "How does your pricing and fee structure work?",
    answer:
      "You receive a clean, itemized estimate separating pass-through hospitality costs (negotiated directly with our partner properties) from our transparent planning & production fee. We provide GST-compliant corporate invoicing with milestone payment schedules.",
  },
  {
    number: "04",
    question: "Can you accommodate remote teams who need strong internet?",
    answer:
      "Yes — it is one of our most requested formats. Before confirming any workation venue, our team conducts on-site upload/download checks, confirms generator backup, arranges dedicated bandwidth lines or enterprise hotspots, and sets up comfortable breakout zones.",
  },
  {
    number: "05",
    question: "We have strict dietary needs (Jain, vegan, halal, allergies). Covered?",
    answer:
      "Always. During RSVP intake we map every guest's dietary preferences and allergies, brief the executive chef a week prior, and discreetly label every spread and plated course so nobody ever has to ask twice.",
  },
  {
    number: "06",
    question: "Do you arrange visas and flights for international offsites?",
    answer:
      "Yes. For Thailand, Bali, Vietnam, Sri Lanka, and Dubai, our travel desk manages group flight blocks, multi-city departures, travel insurance, visa documentation, and express airport hospitality.",
  },
  {
    number: "07",
    question: "What is the smallest or largest group size you work with?",
    answer:
      "Our sweet spot spans intimate 10-person founder retreats all the way up to 450-guest annual company conferences. What changes is the venue architecture — never the quality of stewardship.",
  },
  {
    number: "08",
    question: "What happens if weather disrupts an outdoor session or gala?",
    answer:
      "Every single itinerary carries a documented Plan B approved during pre-production. Our on-ground producers monitor hourly radar updates and can gracefully shift lighting, florals, and seating into covered verandas or pavilions within 30 minutes.",
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "gal-1",
    caption: "Lantern-lit welcome dinner beneath banyan trees",
    location: "South Goa",
    tag: "Evening Gala",
    image:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "gal-2",
    caption: "Early morning mist settling across estate hills",
    location: "Coorg",
    tag: "Venue",
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "gal-3",
    caption: "Unplugged strategy dialogues in sunlit boardrooms",
    location: "Kumarakom",
    tag: "Leadership",
    image:
      "https://images.unsplash.com/photo-1517502884422-41eaead166d4?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "gal-4",
    caption: "High-craft regional tasting tables for closing night",
    location: "Pondicherry",
    tag: "Culinary",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "gal-5",
    caption: "Afternoon trail walks between breakout sessions",
    location: "Wayanad",
    tag: "Experiences",
    image:
      "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "gal-6",
    caption: "Keynote warmth for 200+ colleagues",
    location: "Goa",
    tag: "MICE",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "gal-7",
    caption: "Sunset toast after a milestone quarter",
    location: "Phuket",
    tag: "Celebration",
    image:
      "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "gal-8",
    caption: "Warm hospitality lounges built for quiet chats",
    location: "Coorg",
    tag: "Interiors",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=80",
  },
];

export const EVENT_TYPE_OPTIONS = [
  "Remote-First Workation",
  "Domestic Corporate Offsite",
  "International Offsite",
  "Leadership Retreat",
  "Team Building & Culture",
  "MICE & Annual Conference",
  "Corporate Gifting",
] as const;

export function formatINR(amount: number): string {
  if (amount >= 10000000) {
    return `₹${(amount / 10000000).toFixed(2)} Cr`;
  }
  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(1)}L`;
  }
  return `₹${Math.round(amount).toLocaleString("en-IN")}`;
}
