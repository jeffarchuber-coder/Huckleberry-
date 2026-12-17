/**
 * Fort Myers Field Guide: source-led editorial data for research-based reviews.
 * Never convert these summaries into personal testing claims, scores, or ratings.
 */

export type ReviewCategory = "medical-alerts" | "fall-prevention" | "home-safety";

export const reviewCategories: Record<ReviewCategory, { label: string; hub: string; hubLabel: string }> = {
  "medical-alerts": { label: "Medical-alert briefs", hub: "/reviews/medical-alerts", hubLabel: "Medical-alert research" },
  "fall-prevention": { label: "Fall-prevention briefs", hub: "/reviews/fall-prevention", hubLabel: "Fall-prevention research" },
  "home-safety": { label: "Home-safety briefs", hub: "/reviews", hubLabel: "Review desk" }
};

export type ReviewSource = { label: string; url: string };

export type Review = {
  category: ReviewCategory;
  slug: string;
  product: string;
  brand: string;
  format: string;
  buyerQuestion: string;
  summary: string;
  verified: string[];
  cautions: string[];
  /** Things the published sources disagree on or do not settle yet. */
  openQuestions?: string[];
  officialUrl: string;
  supportUrl?: string;
  termsUrl?: string;
  privacyUrl?: string;
  /** When present, replaces the default terms/privacy source list. */
  sources?: ReviewSource[];
  /** Plain description of which materials were read, e.g. "manufacturer and retailer materials". */
  sourceBasis?: string;
  reviewedOn: string;
};

export const reviewPath = (review: Review) => `/reviews/${review.category}/${review.slug}`;

export const reviews: Review[] = [
  {
    category: "medical-alerts",
    slug: "medical-guardian-mg-mini-lite",
    product: "MG Mini Lite",
    brand: "Medical Guardian",
    format: "Mobile wearable",
    buyerQuestion: "Does a parent need a mobile help button they can wear beyond the house?",
    summary: "A compact mobile alert device for people who want two-way voice and location assistance without carrying a phone for the alert itself.",
    verified: [
      "The manufacturer lists 4G LTE, two-way voice communication, and Wi-Fi location assistance.",
      "The product materials describe daily charging and a stated battery life of up to 36 hours.",
      "Optional fall detection, reminders, and app/portal features are listed as available features."
    ],
    cautions: [
      "The manufacturer states that fall detection is not 100% accurate. A wearer who can press the help button should do so.",
      "Cellular and Wi-Fi availability can affect connection and location support.",
      "Charging only works when it becomes part of a daily habit."
    ],
    officialUrl: "https://www.medicalguardian.com/medical-alert-systems/mini-lite",
    supportUrl: "https://www.medicalguardian.com/support/mgminilite/",
    termsUrl: "https://www.medicalguardian.com/legal/terms",
    privacyUrl: "https://www.medicalguardian.com/legal/privacy",
    reviewedOn: "September 4, 2026"
  },
  {
    category: "medical-alerts",
    slug: "bay-alarm-medical-sos-home",
    product: "SOS Home",
    brand: "Bay Alarm Medical",
    format: "In-home base system",
    buyerQuestion: "Would a base station and simple wearable button be a better fit than a mobile device?",
    summary: "An at-home alert system built around a speaker base station and a wearable help button, with landline or cellular connection options listed by the manufacturer.",
    verified: [
      "The manufacturer lists 4G LTE and landline connection options, plus a two-way speaker base station.",
      "Product materials describe a 32-hour backup battery in the base station and a wearable help button.",
      "Optional fall detection and additional wall buttons are listed."
    ],
    cautions: [
      "The stated button range is a maximum and can vary in a real home.",
      "A backup battery is temporary outage support, not a replacement for an outage plan.",
      "Fall detection is optional and is not intended to detect every fall."
    ],
    officialUrl: "https://www.bayalarmmedical.com/medical-alert-system/in-home/",
    supportUrl: "https://www.bayalarmmedical.com/wp-content/uploads/2025_BAM_In_Home_Cellular__Landline-1.pdf",
    termsUrl: "https://www.bayalarmmedical.com/cancellations/",
    privacyUrl: "https://www.bayalarmmedical.com/privacy-policy/",
    reviewedOn: "September 4, 2026"
  },
  {
    category: "medical-alerts",
    slug: "mobilehelp-micro",
    product: "Micro",
    brand: "MobileHelp",
    format: "All-in-one mobile device",
    buyerQuestion: "Can one small device cover errands, walks, and time away from home?",
    summary: "A mobile GPS alert option for someone who wants a dedicated help device without an in-home base station.",
    verified: [
      "The manufacturer lists the Micro as a mobile GPS device with two-way voice and monitoring service.",
      "Its comparison page lists nationwide cellular use, no landline requirement, and optional fall detection.",
      "User guides and separate terms, return, and privacy materials are published by the manufacturer."
    ],
    cautions: [
      "It depends on cellular connection and regular charging.",
      "The manufacturer notes fall detection can miss a fall or generate a false alert.",
      "Service commitments and return conditions need review before ordering."
    ],
    officialUrl: "https://www.mobilehelp.com/products/mobilehelp-micro",
    supportUrl: "https://www.mobilehelp.com/pages/download-user-guides-and-forms",
    termsUrl: "https://www.mobilehelp.com/pages/terms-and-conditions",
    privacyUrl: "https://www.mobilehelp.com/pages/privacy-policy",
    reviewedOn: "September 4, 2026"
  },
  {
    category: "medical-alerts",
    slug: "aloe-care-health-essentials",
    product: "Essentials",
    brand: "Aloe Care Health",
    format: "Connected in-home hub",
    buyerQuestion: "Would a simple home hub and a family app help a caregiver stay more connected?",
    summary: "An in-home system built around a Smart Hub, wearable Care Button, two-way calling, and caregiver-oriented updates.",
    verified: [
      "The manufacturer lists a 4G Smart Hub, wearable Care Button, two-way calling, and a family app.",
      "Its product page describes built-in motion, temperature, and air-quality sensors.",
      "The published setup materials state that Wi-Fi is not required for operation."
    ],
    cautions: [
      "The Care Button is intended for a limited in-home range from the hub.",
      "Hub placement, a power outlet, and cellular reliability matter.",
      "Families should read the privacy materials before connecting caregiver accounts."
    ],
    officialUrl: "https://www.aloecare.com/products/essentials",
    supportUrl: "https://support.aloecare.com/hc/en-us/articles/1500000102062-Smart-Hub-Overview",
    termsUrl: "https://www.aloecare.com/legal/terms-of-service",
    privacyUrl: "https://www.aloecare.com/legal/privacy-policy",
    reviewedOn: "September 4, 2026"
  },
  {
    category: "medical-alerts",
    slug: "lively-mobile2",
    product: "Lively Mobile2",
    brand: "Lively from Best Buy Health",
    format: "Mobile alert device",
    buyerQuestion: "Is a dedicated mobile device a reasonable fit for someone who dislikes a home base station?",
    summary: "A portable alert device with built-in two-way communication and location features, sold with an associated Lively service plan.",
    verified: [
      "The manufacturer lists two-way communication, enhanced GPS location tracking, a charging cradle, and included lanyard and clip options.",
      "The product page describes IPX7 water resistance and a stated battery life of up to 40 hours.",
      "It requires a Lively service plan at activation; fall detection is presented as an optional service."
    ],
    cautions: [
      "The product materials say fall detection requires the eligible service and use of the supplied lanyard.",
      "The manufacturer notes that fall detection may not detect every fall.",
      "Service-plan terms, coverage, fees, and return conditions should be checked before purchase."
    ],
    officialUrl: "https://shop.lively.com/products/lively-mobile2-all-in-one-medical-alert",
    supportUrl: "https://shop.lively.com/blogs/help-center/lively-mobile2",
    termsUrl: "https://www.livelydirect.com/mobile2/pers-plans/",
    privacyUrl: "https://shop.lively.com/blogs/legal-pages/privacy-policy",
    reviewedOn: "September 4, 2026"
  },
  {
    category: "medical-alerts",
    slug: "kanega-watch",
    product: "Kanega Watch",
    brand: "UnaliWear",
    format: "Standalone alert watch",
    buyerQuestion: "Is a watch-style alert realistic for someone willing to maintain a battery routine?",
    summary: "A standalone watch-style medical alert option with button, voice, and fall-detection help modes listed by the manufacturer.",
    verified: [
      "The manufacturer lists button, voice, and fall-detection activation options, along with Wi-Fi and Verizon cellular connectivity.",
      "Published materials describe a battery system designed for regular swaps rather than removing the watch to charge.",
      "Medication reminders and a 30-day money-back period are listed in the manufacturer materials."
    ],
    cautions: [
      "Battery swaps need to become a reliable daily habit.",
      "The manufacturer says not to submerge the watch in a pool or bathtub.",
      "A wearer needs to be comfortable with the controls, voice prompts, and the connectivity requirements."
    ],
    officialUrl: "https://www.unaliwear.com/product/kanega-watch/",
    supportUrl: "https://www.unaliwear.com/support/",
    termsUrl: "https://www.unaliwear.com/consumer-terms-n-conditions/",
    privacyUrl: "https://www.unaliwear.com/privacy-policy/",
    reviewedOn: "September 4, 2026"
  },
  {
    category: "medical-alerts",
    slug: "apple-watch-fall-detection",
    product: "Apple Watch Fall Detection",
    brand: "Apple",
    format: "Smartwatch feature · no monitoring service",
    buyerQuestion: "Can a watch a parent already wears call for help after a hard fall, without a monitored alert plan?",
    summary: "A built-in Apple Watch feature that can alert, then call emergency services and notify emergency contacts if the wearer does not respond after a hard fall.",
    verified: [
      "Apple Support says that after a hard fall the watch taps the wrist, sounds an alarm, and shows an alert to call emergency services or dismiss.",
      "If the wearer does not respond and is motionless for about one minute, Apple says a 30-second countdown starts, then the watch calls emergency services, plays a message with the location, and messages emergency contacts. Medical ID is shared if it is set up.",
      "Apple says the call needs cellular, satellite, or Wi-Fi Calling through the watch or a nearby iPhone, and Wrist Detection must be on.",
      "Apple says fall detection turns on automatically when the age entered is 55 or older. For ages 18 to 55 on newer setups it is on during workouts only by default. It is available to adults 18 and older."
    ],
    cautions: [
      "Apple states the watch cannot detect all falls, and high-impact activity can be mistaken for a fall.",
      "This is not a monitored medical-alert service. Calls go to emergency services and the contacts set up on the phone, not to a monitoring center.",
      "The watch must be worn, charged, and connected for the call to go through."
    ],
    openQuestions: [
      "Apple’s pages describe the 55 age cutoff slightly differently. Check the Emergency SOS settings in the Watch app on the paired iPhone to see whether fall detection is on.",
      "Compare with the monitored medical-alert briefs on this site if a response center matters to your family."
    ],
    officialUrl: "https://support.apple.com/HT208944",
    supportUrl: "https://support.apple.com/guide/watch/apd34c409704",
    sources: [
      { label: "Apple Support: Use fall detection with Apple Watch", url: "https://support.apple.com/HT208944" },
      { label: "Apple Watch User Guide: fall detection", url: "https://support.apple.com/guide/watch/apd34c409704" }
    ],
    sourceBasis: "Apple’s support materials",
    reviewedOn: "December 13, 2026"
  },
  {
    category: "fall-prevention",
    slug: "moen-securemount-grab-bar",
    product: "Home Care Grab Bar with SecureMount",
    brand: "Moen",
    format: "Wall-mounted bathroom grab bar",
    buyerQuestion: "Can a grab bar be anchored securely where there is no wall stud?",
    summary: "A wall-mounted bathroom grab bar that can use Moen’s SecureMount anchors to attach where a wall stud is not available.",
    verified: [
      "Moen’s brochure says SecureMount grab bars are tested to withstand a 500 lb pull when installed according to the instructions.",
      "Retailer listings for the SecureMount anchor rate the anchor itself at 300 lb, lower than the bar claim.",
      "Moen says the bar must sit over a wood stud unless SecureMount anchors are used. Horizontal bars often cannot reach two studs, so an anchor covers the off-stud end.",
      "Moen says diagonal mounting is only for bars 24 inches or longer, and points to ADA guidelines for placement."
    ],
    cautions: [
      "Every strength figure depends on installation that follows the instructions. A bar is only as strong as its attachment and the wall behind it.",
      "Use the lower 300 lb anchor figure as the conservative number until the exact product’s paperwork says otherwise.",
      "A suction-cup bar is a different product and is not a substitute for an anchored bar."
    ],
    openQuestions: [
      "The 500 lb figure (Moen, for the bar) and the 300 lb figure (retailers, for the anchor) describe different parts. Confirm both on the paperwork for the exact model.",
      "Read the current instruction sheet for the exact model number before installing."
    ],
    officialUrl: "https://assets.moen.com/moencom/documents/literature-center/BA0721.pdf",
    supportUrl: "https://assets.moen.com/shared/docs/instruction-sheets/ins12305.pdf",
    sources: [
      { label: "Moen brochure BA0721", url: "https://assets.moen.com/moencom/documents/literature-center/BA0721.pdf" },
      { label: "Moen SecureMount specification sheet", url: "https://assets.moen.com/shared/docs/product-specifications/sma1002chsp.pdf" },
      { label: "Moen instruction sheet", url: "https://assets.moen.com/shared/docs/instruction-sheets/ins12305.pdf" },
      { label: "Retailer listing: Moen 300 lb mounting anchor", url: "https://www.doitbest.com/product/403311/moen-home-care-300-lb-stainless-steel-grab-bar-mounting-anchor-403311/" }
    ],
    sourceBasis: "manufacturer and retailer materials",
    reviewedOn: "December 13, 2026"
  },
  {
    category: "fall-prevention",
    slug: "stander-security-pole-curve-grab-bar",
    product: "Security Pole & Curve Grab Bar",
    brand: "Stander",
    format: "Floor-to-ceiling support pole",
    buyerQuestion: "Is there a sturdy handhold for getting up from a couch or bed without drilling into the wall?",
    summary: "A tension-mounted floor-to-ceiling pole with a curved grab bar, meant to give a handhold for standing and sitting.",
    verified: [
      "Three retailers (Lowe’s, Vitality Medical, CME Corp) list a 300 lb weight capacity.",
      "It is held in place by tension between floor and ceiling, with no drilling.",
      "Vitality Medical lists the grab bar’s gripping range at roughly 32.5 to 52 inches above the floor.",
      "Listings put the product weight at about 20 to 22 lb."
    ],
    cautions: [
      "Vitality Medical says it is not for use inside a shower or tub.",
      "Lowe’s says it is for flat ceilings only, not slanted or vaulted ceilings.",
      "A tension pole relies on correct setup. Follow Stander’s installation instructions for the exact model."
    ],
    openQuestions: [
      "Sellers list different ceiling-height ranges: 7 to 9 ft (CME, 10 ft with an extension), 7 ft to 9 ft 6 in (Lowe’s), and 7 to 10 ft (Vitality Medical). Confirm the range in Stander’s own manual."
    ],
    officialUrl: "https://www.vitalitymedical.com/stander-security-pole-and-curve-grab-bar.html",
    sources: [
      { label: "Lowe’s product listing", url: "https://www.lowes.com/pd/Stander-Security-Pole-and-Curve-Grab-Bar-White/1003166852" },
      { label: "Vitality Medical product listing", url: "https://www.vitalitymedical.com/stander-security-pole-and-curve-grab-bar.html" },
      { label: "CME Corp product listing", url: "https://www.cmecorp.com/catalog/product/view/id/5196" }
    ],
    sourceBasis: "retailer listings",
    reviewedOn: "December 13, 2026"
  },
  {
    category: "fall-prevention",
    slug: "stander-bed-rail-advantage",
    product: "Bed Rail Advantage (Model 5000)",
    brand: "Stander",
    format: "Adult portable bed rail",
    buyerQuestion: "Would a bed handle make getting in and out of bed safer, and what has to be checked first?",
    summary: "A portable bed rail that gives a handhold for getting in and out of bed. Stander’s own manual warns of an entrapment risk with all bed rails.",
    verified: [
      "Retailer and brochure listings give a rail 17 in wide by 22 in high, a 21 by 17 in base, about 8 lb, and support up to 400 lb.",
      "It adjusts for mattress thickness, works on either side of the bed, and a safety strap secures the base to the bed frame.",
      "Stander’s manual states that a risk of entrapment exists with all bed rails. Its guidelines, citing the FDA and the Hospital Bed Safety Workgroup, keep gaps under 4¾ inches.",
      "The FDA recognizes the ASTM F3186-17 standard for adult portable bed rails and warns that soft mattresses raise entrapment risk."
    ],
    cautions: [
      "Entrapment is a known risk with adult portable bed rails. Read the FDA’s consumer page and do the gap check in Stander’s guidelines before use.",
      "Fit depends on the bed frame, mattress, and the person using it. Ask an appropriate qualified professional when there is any doubt.",
      "Use the safety strap as described in the instructions."
    ],
    openQuestions: [
      "An ASTM F3186-17 certification claim appears on a retailer page for a different version (Traveler). It is not confirmed for this model on an FDA or independent page.",
      "Retailer and brochure listings disagree on whether assembly is needed. Check the manual.",
      "We found no Stander-specific FDA recall in our search. Check the FDA recall database before buying."
    ],
    officialUrl: "https://www.vitalitymedical.com/standers-bed-rail-advantage.html",
    supportUrl: "https://cdn.shopify.com/s/files/1/0476/1488/6056/files/stander-entrapment-prevention_1.pdf",
    sources: [
      { label: "Vitality Medical product listing", url: "https://www.vitalitymedical.com/standers-bed-rail-advantage.html" },
      { label: "Stander entrapment-prevention guidelines (PDF)", url: "https://cdn.shopify.com/s/files/1/0476/1488/6056/files/stander-entrapment-prevention_1.pdf" },
      { label: "FDA: Bed rail safety", url: "https://www.fda.gov/bedsafety" },
      { label: "FDA: Recommendations for consumers and caregivers about adult portable bed rails", url: "https://www.fda.gov/medical-devices/adult-portable-bed-rail-safety/recommendations-consumers-and-caregivers-about-adult-portable-bed-rails" }
    ],
    sourceBasis: "manufacturer, retailer, and FDA materials",
    reviewedOn: "December 13, 2026"
  },
  {
    category: "fall-prevention",
    slug: "drive-transfer-tub-bench",
    product: "Transfer Tub Bench (12011KD-1)",
    brand: "Drive Medical",
    format: "Bathtub transfer bench",
    buyerQuestion: "Would sitting down first, then sliding over the tub wall, be safer than stepping over it?",
    summary: "A bench that straddles the tub wall so a person can sit outside the tub, then slide across instead of stepping over.",
    verified: [
      "Drive Medical’s spec sheet lists a 400 lb weight capacity.",
      "The spec sheet lists a 26 in by 18.5 to 19.5 in seat, with height adjustable from 17.5 to 22.5 inches.",
      "The listed shipping weight is 13.6 lb.",
      "The spec sheet lists HCPCS code E0247, which can come up in insurance questions."
    ],
    cautions: [
      "Measure the tub, the bathroom floor space, and the shower curtain or door before ordering.",
      "Follow Drive Medical’s instructions for setting the leg height.",
      "Insurance coverage is not implied by the HCPCS code. Check with the plan."
    ],
    openQuestions: [
      "One Lowe’s listing says 500 lb, but Drive Medical’s own sheet says 400 lb. Use 400 lb."
    ],
    officialUrl: "https://shop.drivemedical.com/ca/en/products/bath-safety/transfer-benches/transfer-tub-bench/p/12011KD-1/downloadPdf",
    sources: [
      { label: "Drive Medical spec sheet (PDF)", url: "https://shop.drivemedical.com/ca/en/products/bath-safety/transfer-benches/transfer-tub-bench/p/12011KD-1/downloadPdf" },
      { label: "Vitality Medical product listing", url: "https://www.vitalitymedical.com/drive-12011kd-1-transfer-tub-bench-grey-400-lbs-capacity.html" },
      { label: "Discount Ramps product listing", url: "https://www.discountramps.com/drive-medical-plastic-transfer-bench-with-adjustable-backrest/p/12011KD-1" }
    ],
    sourceBasis: "manufacturer and retailer materials",
    reviewedOn: "December 13, 2026"
  },
  {
    category: "fall-prevention",
    slug: "drive-raised-toilet-seat-arms",
    product: "Elevated Raised Toilet Seat with Removable Padded Arms (RTL12027RA)",
    brand: "Drive Medical",
    format: "Raised toilet seat",
    buyerQuestion: "Would a higher seat with arms make sitting down and standing up from the toilet easier?",
    summary: "A raised toilet seat with removable padded arms that adds height and gives something to push from when standing.",
    verified: [
      "Global Industrial lists a 300 lb capacity, 18 inches between the arms, a 16.5 in depth, and a limited lifetime warranty.",
      "A Walmart listing says it adds about 5 inches of height.",
      "Related Drive models (12402, 12403) are also listed at 300 lb."
    ],
    cautions: [
      "Some Carex-branded seats from the same company are rated 250 lb. Check the label on the exact seat.",
      "Follow the instructions for attaching the seat to the toilet."
    ],
    openQuestions: [
      "Confirm fit with a round or elongated toilet bowl for the exact model number."
    ],
    officialUrl: "https://www.globalindustrial.com/p/elevated-raised-toilet-seat-with-removable-padded-arms",
    sources: [
      { label: "Global Industrial product listing", url: "https://www.globalindustrial.com/p/elevated-raised-toilet-seat-with-removable-padded-arms" },
      { label: "Walmart product listing", url: "https://www.walmart.com/ip/17351489" },
      { label: "McKesson listing: Drive Medical 12403", url: "https://mms.mckesson.com/product/688939/Drive-Medical-12403" },
      { label: "Carewell listing: Drive raised toilet seat with arms", url: "https://www.carewell.com/product/drive-raised-toilet-seat-with-arms/?sku=12402-EA1" }
    ],
    sourceBasis: "retailer listings",
    reviewedOn: "December 13, 2026"
  },
  {
    category: "fall-prevention",
    slug: "hurrycane-freedom-edition",
    product: "HurryCane Freedom Edition",
    brand: "Drive Medical",
    format: "Folding, free-standing cane",
    buyerQuestion: "Would a cane that stands on its own save bending to the floor to pick it up?",
    summary: "A folding cane with a free-standing base and adjustable height.",
    verified: [
      "Drive Medical says it is tested to 350 lb.",
      "Drive Medical lists 8 height settings, with the handle at 30.5 to 37.5 inches.",
      "It folds to about 13.75 inches and has a free-standing base.",
      "A retailer listing shows a limited lifetime warranty."
    ],
    cautions: [
      "Drive Medical notes it is a walking aid only and is not intended to absorb full body weight.",
      "Use the height settings described in Drive Medical’s instructions."
    ],
    openQuestions: [
      "The product weight (about 1 lb) comes from a single retailer listing. Confirm with Drive Medical."
    ],
    officialUrl: "https://drivemedicalathome.com/products/hurrycane-freedom-edition",
    supportUrl: "https://shop.drivemedical.com/us/en/p/HCANE-PB-C2",
    sources: [
      { label: "Drive Medical at Home product page", url: "https://drivemedicalathome.com/products/hurrycane-freedom-edition" },
      { label: "Drive Medical product page", url: "https://shop.drivemedical.com/us/en/p/HCANE-PB-C2" },
      { label: "Vitality Medical product listing", url: "https://www.vitalitymedical.com/hurrycane-freedom-edition-all-terrain-folding-free-standing-walking-cane.html" }
    ],
    sourceBasis: "manufacturer and retailer materials",
    reviewedOn: "December 13, 2026"
  },
  {
    category: "fall-prevention",
    slug: "drive-nitro-rollator",
    product: "Nitro Euro Style Rollator (RTL10266)",
    brand: "Drive Medical",
    format: "Four-wheel rollator",
    buyerQuestion: "Would a rollator with a seat to rest on be a better fit than a standard walker?",
    summary: "A four-wheel aluminum rollator with a built-in seat and hand brakes.",
    verified: [
      "Retailer listings give the standard model a 300 lb capacity, an aluminum frame, and a push-button handle height of 33.5 to 38.25 inches.",
      "Listings give 10 by 3 inch front wheels, 8 inch casters, and a weight of about 17.5 lb.",
      "A heavy-duty version (10266HD) is listed at 450 lb with a 20.5 inch seat-to-floor height."
    ],
    cautions: [
      "The brakes must be locked before sitting on the seat.",
      "Specs differ across the standard, Tall, DLX, and HD versions. Match the model number to the person’s height and weight."
    ],
    openQuestions: [
      "McKesson lists seat heights of 20.5 and 23.5 inches, likely standard and tall versions. Confirm for the exact model."
    ],
    officialUrl: "https://mms.mckesson.com/product/873746/Drive-Medical-RTL10266",
    sources: [
      { label: "McKesson product listing", url: "https://mms.mckesson.com/product/873746/Drive-Medical-RTL10266" },
      { label: "Global Industrial product listing", url: "https://www.globalindustrial.com/p/4-wheel-nitro-rollator-rtl10266-euro-style-aluminum-red" },
      { label: "Vitality Medical listing: heavy-duty Nitro (10266HD)", url: "https://www.vitalitymedical.com/heavy-duty-nitro-euro-style-walker-rollator-by-drive-medical-10266hd-black.html" }
    ],
    sourceBasis: "retailer listings",
    reviewedOn: "December 13, 2026"
  },
  {
    category: "fall-prevention",
    slug: "motion-sensor-night-lights",
    product: "Motion-Sensor Night Lights",
    brand: "Product category · no brand selected",
    format: "Nighttime lighting",
    buyerQuestion: "Would better light on the walk from bed to bathroom at night help?",
    summary: "A category brief on motion-activated night lights for the nighttime route from bed to bathroom. No specific brand has been chosen.",
    verified: [
      "A 2021 peer-reviewed study found that each 10-fold increase in room lighting was associated with 35% fewer falls in that area of the home.",
      "A study of a motion-activated guiding light from bed to bathroom found promising results for nighttime fear of falling and sleep. Its effect on the number of falls was not yet proven."
    ],
    cautions: [
      "These studies describe lighting in general, not any one product.",
      "The second study did not show fewer falls. Treat better lighting as one part of a home-safety plan."
    ],
    openQuestions: [
      "Choose a specific product by its maker’s specs: plug-in or battery, brightness, motion range, and auto-off timer."
    ],
    officialUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7949218",
    sources: [
      { label: "Peer-reviewed study on home lighting and falls (2021)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7949218" },
      { label: "Peer-reviewed study on a motion-activated guiding light", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9520131" },
      { label: "University of Nevada, Reno Extension publication", url: "https://extension.unr.edu/4h/pub.aspx?PubID=4656" }
    ],
    sourceBasis: "published research",
    reviewedOn: "December 13, 2026"
  },
  {
    category: "home-safety",
    slug: "fireavert-stove-shutoff",
    product: "Automatic Stove Shut-Off",
    brand: "FireAvert",
    format: "Kitchen fire-safety device",
    buyerQuestion: "What can cut power to the stove if a pan is forgotten on a burner?",
    summary: "A device that listens for a smoke alarm and shuts off the stove’s power or gas supply when the alarm sounds.",
    verified: [
      "FireAvert says the device triggers on the sound of a smoke alarm and then cuts the stove’s power source.",
      "FireAvert sells electric and gas versions. It is reset by turning the stove’s breaker off and on.",
      "FireAvert’s spec sheets reference UL 498A, CSA 22.2, and FCC."
    ],
    cautions: [
      "It depends on a working smoke alarm within range. It does not replace a smoke alarm or an escape plan.",
      "Installation differs between electric and gas stoves. Follow the instructions for the exact version."
    ],
    openQuestions: [
      "Confirm the alarm range and which smoke alarms it works with on FireAvert’s spec sheet."
    ],
    officialUrl: "https://www.fireavert.com/products",
    supportUrl: "https://cdn.shopify.com/s/files/1/0722/1755/9291/files/FireAvert_3.0_110VUnit_SpecSheet_V2_compressed.pdf",
    sources: [
      { label: "FireAvert products", url: "https://www.fireavert.com/products" },
      { label: "FireAvert gas version", url: "https://fireavert.com/products/auto-stove-shutoff-gas" },
      { label: "FireAvert 3.0 spec sheet (PDF)", url: "https://cdn.shopify.com/s/files/1/0722/1755/9291/files/FireAvert_3.0_110VUnit_SpecSheet_V2_compressed.pdf" }
    ],
    sourceBasis: "manufacturer materials",
    reviewedOn: "December 13, 2026"
  }
];

export const guides = [
  {
    slug: "medical-alerts-home-or-away",
    label: "Medical alerts",
    title: "Home only, away from home, or both?",
    deck: "A plain way to sort out what coverage a parent actually needs before comparing devices.",
    sections: [
      ["Start with the ordinary week", "List where help is needed most: the bedroom, bathroom, porch, car, grocery store, or a second home. A home-base system and a mobile device solve different problems."],
      ["Ask about the connection", "A medical alert device may use landline, cellular, Wi-Fi, or more than one connection. Check the maker’s coverage and setup rules for the actual home and the places the wearer goes."],
      ["Do not treat fall detection as a guarantee", "Makers warn that automatic fall detection may miss falls or create false alerts. A clear plan for pressing the help button, checking in, and calling local emergency services still matters."],
      ["Read the service terms before the box arrives", "Before ordering, read the service commitment, cancellation path, activation charges, return window, and any extra cost for optional features."]
    ]
  },
  {
    slug: "bathroom-fall-prevention-basics",
    label: "Bathroom safety",
    title: "Bathroom safety starts with the wall, not the catalog.",
    deck: "A buyer’s guide to deciding what needs professional installation and what should be checked before adding equipment.",
    sections: [
      ["Look at the transfer first", "Watch how someone gets through the doorway, turns, sits, stands, and steps into a tub. The difficult movement is more useful than a shopping list."],
      ["Separate a grip from a safety rail", "A handle that feels useful is not automatically a properly installed support rail. Check the product’s installation guidance, the wall structure, and the stated load guidance."],
      ["Measure the actual space", "Tub benches, shower chairs, and raised seats can affect clearances, doors, and the ability to turn safely. Measure before ordering and review the maker’s fit and assembly information."],
      ["Bring in qualified help when needed", "Installation, mobility, and transfer concerns can call for guidance from an appropriate qualified professional. A product page cannot assess a particular bathroom or a person’s needs."]
    ]
  },
  {
    slug: "transfer-aid-shopping-checklist",
    label: "Transfers and mobility",
    title: "Buy for the transfer, not the product category.",
    deck: "The practical checks to make before considering a bed handle, transfer bench, walker, or other support item.",
    sections: [
      ["Name the move", "Getting out of bed, standing from a chair, crossing a tub wall, and walking outside are not the same task. Write down the movement the product must support."],
      ["Check the fit", "A product must fit the bed frame, mattress, bathroom, vehicle, or walking pattern it will actually meet. Manufacturer compatibility details belong on the short list."],
      ["Make the setup repeatable", "If a product requires daily folding, braking, charging, securing, or adjustment, the person using it needs a simple way to do that safely every time."],
      ["Watch for warnings", "Use the manufacturer’s warnings and assembly instructions. Some products have fit, entrapment, weight, or surface-related limits that matter more than a feature list."]
    ]
  },
  {
    slug: "home-safety-tech-without-the-hype",
    label: "Connected home safety",
    title: "Helpful home safety tech without another full-time job.",
    deck: "A calm way to judge whether a connected device makes life easier or just adds another account and charger.",
    sections: [
      ["Solve one problem first", "Start with one job: reaching help, sharing a check-in, hearing an alert, or remembering a task. Do not buy a stack of devices before one is working well."],
      ["Map the dependencies", "Connected gear can depend on power, internet, cellular service, an app account, notifications, and family members who know how to respond. List the dependencies in plain language."],
      ["Read the privacy policy", "If a device tracks location, movement, audio, or household conditions, everyone involved should know what data is collected, who can see it, and how an account is closed."],
      ["Plan for an outage", "A connected device can be useful, but it does not replace an emergency plan. Decide in advance what happens when power, Wi-Fi, or cell service is unavailable."]
    ]
  }
];

export const FALL_PREVENTION_SOURCE = "https://www.cdc.gov/steadi/index.html";
export const MEDICAL_ALERT_CONTEXT_SOURCE = "https://www.ncoa.org/product-resources/medical-alert-systems/";
