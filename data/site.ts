/**
 * ALL SITE CONTENT LIVES HERE.
 * Edit text, links and images in this single file.
 *
 * IMAGES: every `img` below is an Unsplash placeholder.
 * >>> SWAP IN REAL REKHA PROJECT PHOTOS <<<
 * Put your photos in /public/images and use paths like "/images/living-room.jpg".
 * (If you use local images, you can delete `remotePatterns` in next.config.mjs.)
 */

const u = (id: string, w = 1800) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const site = {
  name: "REKHA Interiors",
  short: "REKHA",
  tagline: "Trusted Interior Design & Execution Brand",
  positioning: "Transforming spaces into stylish homes",
  url: "https://www.rekhainteriors.com", // TODO: replace with the real domain
  email: "hello@rekhainteriors.com", // TODO: replace
  phone: "+91 90000 00000", // TODO: replace
  whatsapp: "919000000000", // TODO: country code + number, no "+" or spaces
  whatsappMessage: "Hi REKHA Interiors, I'd like a free quote for my project.",
  address: "Jaipur, Rajasthan, India", // TODO: replace with the studio address
  city: "Jaipur",
  instagram: {
    handle: "@rekha_interiors",
    url: "https://www.instagram.com/rekha_interiors/",
    followers: "124K+",
  },
  social: [
    { label: "Instagram", href: "https://www.instagram.com/rekha_interiors/" },
    { label: "WhatsApp", href: "https://wa.me/919000000000" },
    { label: "Email", href: "mailto:hello@rekhainteriors.com" },
  ],
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#quote" },
];

export const hero = {
  eyebrow: "Design · Décor · Renovation",
  // Each array item is one masked line. `accent` words render in the serif italic.
  lines: [
    { text: "Transform", accent: false },
    { text: "spaces into", accent: false },
    { text: "stylish homes", accent: true },
  ],
  paragraph:
    "REKHA is a trusted interior design and execution studio. We plan, design and build calm, considered interiors, from the first sketch to the final handover.",
  cta: "Get a Free Quote",
  // >>> SWAP: hero photo (use a wide, bright interior)
  image: u("photo-1618221195710-dd6b41faaea6", 2400),
  imageAlt: "Warm, minimal living room with natural light and textured furnishings",
};

export const about = {
  heading: "At REKHA,",
  headingAccent: "we design",
  paragraph:
    "We believe a home should feel like the person who lives in it. Our team of designers and site engineers works as one, so the idea you approve on paper is exactly what gets built, on budget and on time.",
  // >>> SWAP: studio / project photo
  image: u("photo-1600210492486-724fe5c67fb0", 1600),
  imageAlt: "Bedroom interior with soft neutral tones",
  stats: [
    { value: 8, suffix: "+", label: "Years of experience" },
    { value: 25, suffix: "", label: "In-house designers" },
    { value: 450, suffix: "+", label: "Projects completed" },
    { value: 400, suffix: "+", label: "Happy clients" },
  ],
  quote:
    "Good design is quiet. It makes everyday life easier and leaves you feeling at home.",
  quoteLink: { label: "Learn more", href: "#services" },
};

export const services = [
  {
    title: "Residential Interiors",
    blurb: "Apartments, villas and farmhouses designed around how you actually live.",
    image: u("photo-1616486338812-3dadae4b4ace", 1000),
  },
  {
    title: "Commercial Interiors",
    blurb: "Offices, clinics, cafés and showrooms that work hard and look composed.",
    image: u("photo-1497366216548-37526070297c", 1000),
  },
  {
    title: "Modular Kitchen & Wardrobes",
    blurb: "Precision-built storage with durable finishes and smart internal fittings.",
    image: u("photo-1556911220-bff31c812dba", 1000),
  },
  {
    title: "Renovation",
    blurb: "Structural changes, flooring, electrical and plumbing handled end to end.",
    image: u("photo-1503387762-592deb58ef4e", 1000),
  },
  {
    title: "Décor & Styling",
    blurb: "Furniture, lighting, art and soft furnishings, curated to finish the room.",
    image: u("photo-1615529182904-14819c35db37", 1000),
  },
  {
    title: "Turnkey Execution",
    blurb: "One team, one contract. We manage vendors, quality checks and timelines.",
    image: u("photo-1581094794329-c8112a89af12", 1000),
  },
];

export const projects = [
  {
    title: "The Sand House",
    location: "Jaipur",
    type: "Residential · 4 BHK",
    image: u("photo-1600585154340-be6161a56a0c", 1600),
  },
  {
    title: "Olive Residence",
    location: "Jaipur",
    type: "Residential · Villa",
    image: u("photo-1600607687939-ce8a6c25118c", 1600),
  },
  {
    title: "Studio Kaya",
    location: "Delhi NCR",
    type: "Commercial · Office",
    image: u("photo-1524758631624-e2822e304c36", 1600),
  },
  {
    title: "Maple Kitchen",
    location: "Jaipur",
    type: "Modular Kitchen",
    image: u("photo-1600566752355-35792bedcfea", 1600),
  },
  {
    title: "Haven Apartment",
    location: "Udaipur",
    type: "Renovation · 3 BHK",
    image: u("photo-1600566753086-00f18fb6b3ea", 1600),
  },
];

export const process = [
  {
    title: "Consultation",
    text: "We visit the space, listen to your needs and budget, and agree the scope of work.",
  },
  {
    title: "Concept & 3D Design",
    text: "Layouts, mood boards and realistic 3D renders, so you see the home before it is built.",
  },
  {
    title: "Material Selection",
    text: "Samples, finishes and fixtures chosen together, with a transparent itemised quote.",
  },
  {
    title: "Execution",
    text: "Our site team and vetted craftsmen build to the drawings, with regular progress updates.",
  },
  {
    title: "Handover",
    text: "Final quality checks, styling and a clean handover, backed by our warranty.",
  },
];

export const whyUs = [
  {
    title: "Transparent pricing",
    text: "Itemised quotes with no hidden costs. What we agree is what you pay.",
  },
  {
    title: "On-time delivery",
    text: "Clear schedules and weekly updates, so your move-in date stays your move-in date.",
  },
  {
    title: "Quality materials",
    text: "Tested boards, branded hardware and finishes chosen to last.",
  },
  {
    title: "Warranty",
    text: "Written warranty on workmanship and materials, with a support team after handover.",
  },
];

// >>> SWAP: replace with real client reviews
export const testimonials = [
  {
    quote:
      "They understood our taste immediately. The 3D design matched the finished home almost exactly, and we moved in on the promised date.",
    name: "Priya & Rahul Sharma",
    meta: "3 BHK apartment, Jaipur",
  },
  {
    quote:
      "Honest pricing, tidy site and a team that actually picks up the phone. Our kitchen is the best room in the house now.",
    name: "Anita Mathur",
    meta: "Modular kitchen, Jaipur",
  },
  {
    quote:
      "REKHA handled our entire office fit-out. Clean execution, great taste, no surprises.",
    name: "Vikram Singh",
    meta: "Office, Delhi NCR",
  },
];

// >>> SWAP: use screenshots of your real Instagram posts
export const instagramGrid = [
  u("photo-1600210491892-03d54c0aaf87", 700),
  u("photo-1618219908412-a29a1bb7b86e", 700),
  u("photo-1615873968403-89e068629265", 700),
  u("photo-1600121848594-d8644e57abab", 700),
  u("photo-1616137466211-f939a420be84", 700),
  u("photo-1631679706909-1844bbd07221", 700),
];

export const quoteForm = {
  heading: "Let's design",
  headingAccent: "your space",
  text: "Tell us a little about your project. We reply within one working day with next steps and a free quote.",
  projectTypes: [
    "Full home interior",
    "Modular kitchen",
    "Wardrobes",
    "Renovation",
    "Commercial space",
    "Décor & styling",
  ],
  budgets: ["Under ₹5 lakh", "₹5 – 10 lakh", "₹10 – 25 lakh", "₹25 – 50 lakh", "₹50 lakh +"],
};

export const footerLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Process", href: "#process" },
  { label: "Get a Free Quote", href: "#quote" },
];
