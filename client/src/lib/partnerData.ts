/**
 * Partner program content. Single source of truth for the /partners pages.
 *
 * RULES FOR EDITING (trust-first brand):
 * - Every market statistic must carry a primary-source link.
 * - Audience metrics stay `null` until they are real and current. A `null`
 *   metric renders as "Shared in the media kit on request" — never a guess.
 * - Do not add testimonials, partner logos, or "as seen in" badges unless the
 *   partner has given written permission.
 */

export const PARTNER_EMAIL = "jeffarchuber@gmail.com";
export const PARTNER_SUBJECT = "Partnership inquiry — My Huckleberry Life";
export const RESPONSE_TIME = "five business days";

export const IMG = {
  heroWalk:
    "https://files.manuscdn.com/user_upload_by_module/session_file/310519663816397374/rsdIEdnyHLMsEAWb.jpg",
  grabBar:
    "https://files.manuscdn.com/user_upload_by_module/session_file/310519663816397374/NTtzGvxxwEPrBqmb.jpg",
  heroWide640:
    "https://files.manuscdn.com/user_upload_by_module/session_file/310519663816397374/epozuWjcAYSjgkWq.webp",
  heroWide960:
    "https://files.manuscdn.com/user_upload_by_module/session_file/310519663816397374/UDjBGNiKiQuKJPwO.webp",
  heroWide1440:
    "https://files.manuscdn.com/user_upload_by_module/session_file/310519663816397374/XjEyXmzpuIBJhEcy.webp",
};

/** Verified market facts. Each one links to the page the number comes from. */
export type MarketFact = { value: string; label: string; source: string; url: string };

export const marketFacts: MarketFact[] = [
  {
    value: "55.8 million",
    label: "Americans age 65 and older in the 2020 Census — up 38.6% from 2010, the fastest decade of growth since 1880–1890.",
    source: "U.S. Census Bureau",
    url: "https://www.census.gov/library/stories/2023/05/2020-census-united-states-older-population-grew.html",
  },
  {
    value: "75%",
    label: "of adults 50 and older want to stay in their current homes as they age (2024 survey).",
    source: "AARP Home and Community Preferences, 2024",
    url: "https://www.aarp.org/pri/topics/livable-communities/housing/2024-home-community-preferences/",
  },
  {
    value: "1 in 4+",
    label: "older adults falls each year — and less than half tell their doctor.",
    source: "CDC, Facts About Older Adult Falls",
    url: "https://www.cdc.gov/falls/data-research/facts-stats/index.html",
  },
  {
    value: "4.5 million",
    label: "emergency department visits for older adult falls in 2024.",
    source: "CDC, About Older Adult Fall Prevention",
    url: "https://www.cdc.gov/falls/about/index.html",
  },
  {
    value: "43,000+",
    label: "deaths from falls among adults 65+ in 2024 — the leading cause of injury death for that group.",
    source: "CDC, About Older Adult Fall Prevention",
    url: "https://www.cdc.gov/falls/about/index.html",
  },
  {
    value: "2×",
    label: "Falling once doubles the chance of falling again.",
    source: "CDC, Facts About Older Adult Falls",
    url: "https://www.cdc.gov/falls/data-research/facts-stats/index.html",
  },
];

/**
 * Audience metrics. Replace `null` with a real, current number and an
 * `asOf` date (e.g. "Nov 2026, Google Analytics"). Leave null until then.
 */
export type Metric = { label: string; value: string | null; asOf?: string };

export const audienceMetrics: Metric[] = [
  { label: "Monthly unique readers", value: null },
  { label: "Email subscribers (double opt-in)", value: null },
  { label: "Checklist downloads", value: null },
  { label: "Average engaged time per visit", value: null },
];

/** Facts about the publication itself — all verifiable on the live site. */
export const publicationFacts = [
  { value: "6", label: "medical-alert research briefs, each with a linked source trail" },
  { value: "27", label: "point room-by-room home-safety checklist, free in HTML and PDF" },
  { value: "5", label: "published editorial standards anyone can read" },
  { value: "0", label: "paid rankings, star scores, or invented testimonials" },
];

export const audiences = [
  {
    title: "Adult children, 45–65",
    body: "Usually the researcher and often the buyer. They are trying to keep a parent safe at home without taking over that parent's life.",
  },
  {
    title: "Older adults, 65+",
    body: "Want to stay in the house they know. Need clear words, large type, honest prices, and products they will actually use every day.",
  },
  {
    title: "Spouses and family caregivers",
    body: "Making a decision after a near-miss, a fall, or a hospital discharge. They need the trade-offs, not the sales pitch.",
  },
];

export type Vertical = {
  slug: string;
  name: string;
  eyebrow: string;
  headline: string;
  deck: string;
  image: string;
  imageAlt: string;
  products: string[];
  whatReadersAsk: string[];
  whatWeNeed: string[];
  formats: { title: string; body: string }[];
};

export const verticals: Vertical[] = [
  {
    slug: "medical-alerts",
    name: "Medical alert & home monitoring",
    eyebrow: "For medical alert and monitoring brands",
    headline: "Families compare you line by line. We give them the lines.",
    deck: "Our readers are deciding between in-home and mobile, monthly fees and contracts, fall detection and battery habits. We publish source-led briefs that answer those questions — and we send buyers who already understand what they are buying.",
    image: IMG.heroWalk,
    imageAlt: "An older woman and her adult son walking through a bright Florida living room, checking the path.",
    products: [
      "In-home base station systems",
      "Mobile GPS help buttons and smartwatches",
      "Fall detection add-ons",
      "Caregiver apps and portals",
      "Passive activity and room sensors",
      "Medication reminders and dispensers",
    ],
    whatReadersAsk: [
      "What is the full monthly cost, including equipment and add-ons?",
      "What happens if we cancel in month three?",
      "How often does it need charging, and what happens if it doesn't get charged?",
      "Does fall detection catch every fall? (Your own materials say no — we say so too.)",
      "Who answers, and how fast, when the button is pressed?",
    ],
    whatWeNeed: [
      "Current pricing, equipment, and fee schedule",
      "Terms, cancellation, and return policy links",
      "Monitoring-center details you are willing to publish",
      "A review unit for hands-on testing (optional — never a condition of coverage)",
    ],
    formats: [
      { title: "Research brief", body: "One product, its verified specs, its stated limits, and a linked source trail." },
      { title: "Comparison guide", body: "Home vs. away, contract vs. no contract — organized around the buyer's real question." },
      { title: "Checklist placement", body: "Monitoring appears where it belongs in our 27-point checklist: by the bed, the tub, and the stairs." },
    ],
  },
  {
    slug: "home-modification",
    name: "Grab bars, bath & home modification",
    eyebrow: "For bath safety and home modification brands",
    headline: "The fix is usually small. We help families find it first.",
    deck: "Grab bars, shower seats, raised toilet seats, stair rails, threshold ramps, and lighting are the first purchases after a family walks the house. Our checklist puts those purchases in order — room by room.",
    image: IMG.grabBar,
    imageAlt: "A wood-finish grab bar mounted beside a bathroom doorway, with a bath bench and non-slip mat.",
    products: [
      "Grab bars and stud-mount hardware",
      "Shower chairs, transfer benches, and handheld showers",
      "Raised toilet seats and safety frames",
      "Stair rails, stairlifts, and threshold ramps",
      "Motion-sensing night lights and path lighting",
      "Non-slip flooring, treads, and mats",
    ],
    whatReadersAsk: [
      "Does this mount into a stud, or is it suction only?",
      "What is the weight rating, and who rated it?",
      "Can a family member install it, or do we need a pro?",
      "Will it fit our tub, our toilet, our stair width?",
      "What is the return policy if it doesn't fit?",
    ],
    whatWeNeed: [
      "Spec sheets, weight ratings, and installation guides",
      "Fit dimensions and compatibility notes",
      "Warranty and return terms",
      "Samples for hands-on installation notes (optional)",
    ],
    formats: [
      { title: "Room-by-room placement", body: "Your product appears next to the exact check it solves in our checklist." },
      { title: "Install walkthrough", body: "What it takes, what tools, and when to call a pro — written plainly." },
      { title: "Buyer's guide", body: "How to choose by measurement, weight rating, and the person who will use it." },
    ],
  },
  {
    slug: "aging-in-place-tech",
    name: "Aging-in-place technology",
    eyebrow: "For smart home, sensor, and caregiver tech brands",
    headline: "Technology only helps if Mom will use it. We write for Mom.",
    deck: "Video doorbells, smart locks, voice assistants, stove shut-offs, water-leak sensors, and caregiver dashboards can keep an older adult independent longer. Our readers want to know what is simple, what is private, and what will still work next year.",
    image: IMG.heroWide960,
    imageAlt: "An older woman and her adult son reviewing the walking path in a warm, well-lit living room.",
    products: [
      "Smart locks, video doorbells, and keyless entry",
      "Voice assistants and large-button phones",
      "Stove auto shut-off and smoke/CO alerts",
      "Water-leak and temperature sensors",
      "Caregiver dashboards and check-in apps",
      "Hearing and vision accessibility devices",
    ],
    whatReadersAsk: [
      "Does it need Wi-Fi, a smartphone, or a subscription?",
      "What data is collected, and who can see it?",
      "How hard is setup for someone who isn't technical?",
      "What happens when the power or internet goes out?",
      "Will it work with what we already own?",
    ],
    whatWeNeed: [
      "Setup requirements and compatibility list",
      "Privacy policy and data-handling summary",
      "Subscription and pricing details",
      "A test unit or demo account (optional)",
    ],
    formats: [
      { title: "Plain-English explainer", body: "What it does, what it needs, and who it is not for." },
      { title: "Privacy-first review", body: "We read the privacy policy so families don't have to — and we quote it." },
      { title: "Setup checklist", body: "A printable list a family can use on the day the box arrives." },
    ],
  },
  {
    slug: "networks",
    name: "Affiliate managers & networks",
    eyebrow: "For affiliate managers and network compliance teams",
    headline: "The publisher application you hope to approve.",
    deck: "If you manage a program on Impact, CJ, Awin, ShareASale, Rakuten, PartnerStack, or in-house, here is everything your compliance review asks for — in one place, in writing.",
    image: IMG.grabBar,
    imageAlt: "A properly installed bathroom grab bar in a warm, well-lit home.",
    products: [
      "Publisher type: content / editorial (SEO and email)",
      "Promotional methods: research briefs, buyer's guides, checklist, opt-in newsletter",
      "Geography: United States",
      "Verticals: medical alerts, home monitoring, bath safety, home modification, aging-in-place tech",
      "Disclosure: FTC-compliant, at the link and on a dedicated page",
      "Business: My Huckleberry Life LLC, Fort Myers, Florida",
    ],
    whatReadersAsk: [
      "No coupon or deal-aggregator pages",
      "No PPC bidding on your brand terms or trademarks",
      "No incentivized, cashback, or toolbar traffic",
      "No pop-ups, countdown timers, or fake urgency",
      "No fake reviews, star scores, or invented testimonials",
    ],
    whatWeNeed: [
      "Program terms and current commission structure",
      "Approved creative and brand guidelines",
      "Any claims we may not make (we will follow them)",
      "A named contact for corrections",
    ],
    formats: [
      { title: "Fast compliance", body: "Every term above is published on our site. Your review can link to it." },
      { title: "Clean traffic", body: "Readers arrive from editorial content they chose to read. No incentives." },
      { title: "Corrections path", body: "Flag an outdated price or spec; we check the source, fix it, and date the change." },
    ],
  },
];

export const weAccept = [
  "Standard affiliate tracking (CPA, revenue share, or hybrid)",
  "Product samples for hands-on testing — with no promised outcome",
  "Accurate spec sheets, pricing, and policy documents",
  "Reader-only offers that are real and honored at checkout",
  "Corrections when a price, policy, or spec has changed",
];

export const weDecline = [
  "Paid rankings or a guaranteed \"#1\" position",
  "Guaranteed positive coverage or review approval",
  "Hidden sponsorships or undisclosed links",
  "Scare tactics, countdown timers, or fake urgency",
  "Invented star ratings, testimonials, or \"as seen on\" claims",
];

export const partnerSteps = [
  { step: "01", title: "Apply", body: "Tell us about your company, your products, and your program. Takes about four minutes." },
  { step: "02", title: "Fit review", body: `We read your terms, pricing, and policies. You hear back within ${RESPONSE_TIME}.` },
  { step: "03", title: "Source trail", body: "We collect the primary documents a family would want: specs, fees, returns, privacy." },
  { step: "04", title: "Publish", body: "Coverage goes live with clear disclosure, linked sources, and a dated review." },
  { step: "05", title: "Keep it current", body: "We re-check sources on a schedule and correct the record when something changes." },
];

export const faqs = [
  {
    q: "Do you accept payment for placement or rankings?",
    a: "No. We earn standard affiliate commissions on purchases. Commission never buys a ranking, a score, or a positive review — and that is exactly why readers trust what we say about you.",
  },
  {
    q: "Will you publish something negative about my product?",
    a: "We publish the trade-offs your own materials state — battery routines, contract terms, fit limits. We do not publish anonymous complaints as fact. Before a brief goes live you may flag factual errors, and we correct them with a source.",
  },
  {
    q: "What commission models do you work with?",
    a: "CPA, revenue share, and hybrid structures through major networks or in-house programs. We do not run coupon pages, brand-term PPC, or incentivized traffic.",
  },
  {
    q: "Which product categories do you cover?",
    a: "Anything that helps older adults stay safe and independent at home: medical alerts and monitoring, grab bars and bath safety, stair and mobility aids, lighting, and aging-in-place technology.",
  },
  {
    q: "Do you need a free product?",
    a: "No. Samples help us add hands-on notes, but coverage never depends on them, and samples are disclosed. Research-based briefs are labeled as research-based.",
  },
  {
    q: "Where are your audience numbers?",
    a: "We share current traffic and subscriber figures directly in the media kit on request, with the date and the tool they came from. We do not publish round numbers we cannot back up.",
  },
  {
    q: "How fast do you respond?",
    a: `We reply to every partner application within ${RESPONSE_TIME}. A person reads every message — Jeff reads the inbox.`,
  },
];

export function mailtoLink(subject: string, body: string) {
  return `mailto:${PARTNER_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
