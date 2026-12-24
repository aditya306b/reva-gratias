export const site = {
  name: "Reva Gratias",
  short: "RG",
  tagline: "The corporate & commercial estate boutique",
  description:
    "Reva Gratias is a boutique advisory for corporate and commercial estate: management consulting, real estate advisory, growth strategy, executive coaching and investment consulting under one roof.",
  url: globalThis.process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.revagratias.example",
  email: "hello@revagratias.example",
  phone: "+91 22 4000 1200",
  founded: 2014,
  offices: [
    { city: "Mumbai", role: "Headquarters", address: "14th Floor, Crescent Tower, Bandra Kurla Complex, Mumbai 400051" },
    { city: "Bengaluru", role: "Growth & Training Studio", address: "9 Lavelle Road, Bengaluru 560001" },
    { city: "Dubai", role: "Investor Desk", address: "Level 22, Index Tower, DIFC, Dubai" },
  ],
  hours: "Mon to Fri, 9:30 am to 6:30 pm IST",
};

export const nav = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/insights", label: "Insights" },
  { href: "/contact", label: "Contact" },
];

export const stats = [
  { value: 140, suffix: "+", label: "Engagements delivered" },
  { value: 4200, prefix: "₹", suffix: " Cr+", label: "Transactions advised" },
  { value: 38, suffix: "", label: "Corporate campuses planned" },
  { value: 96, suffix: "%", label: "Clients who return" },
];

export const clients = [
  "Northgate Holdings",
  "Aurelian Capital",
  "Kestrel Logistics",
  "Meridian Pharma",
  "Halcyon Estates",
  "Verdant Foods",
  "Orchid Bank",
  "Brightwell Group",
];

export const pillars = [
  {
    title: "One accountable team",
    body: "Strategy, property and capital are rarely separate problems. We run them as one mandate, with one partner accountable for the outcome.",
  },
  {
    title: "Boutique by design",
    body: "We take on a limited number of mandates each year. The partner you meet in the first conversation is the partner in the room at the end.",
  },
  {
    title: "Numbers before narratives",
    body: "Every recommendation is backed by a model you can open, question and rerun. We show our assumptions and our working.",
  },
  {
    title: "Built to be handed over",
    body: "We train your people as we go, so the capability stays with you long after the engagement closes.",
  },
];

export const process = [
  { step: "01", title: "Listen", body: "A focused diagnostic: leadership interviews, data room review and a site or portfolio walk, in the first two weeks." },
  { step: "02", title: "Frame", body: "We turn what we heard into a short, honest brief: the decision at stake, the options, and the numbers behind each." },
  { step: "03", title: "Deliver", body: "Advisory sprints with fixed scope. Transactions, programmes and training run to a published plan with weekly reporting." },
  { step: "04", title: "Hand over", body: "Playbooks, models and coaching so your team owns what we built. Optional retainer for quarterly reviews." },
];

export const values = [
  { title: "Candour", body: "We would rather lose a mandate than tell you what you want to hear." },
  { title: "Craft", body: "Small teams, senior hands, and work we would put our own names on." },
  { title: "Stewardship", body: "We treat your capital, your property and your people as if they were ours." },
  { title: "Continuity", body: "Long relationships beat quick wins. Most of our clients have worked with us for years." },
];

export const timeline = [
  { year: "2014", text: "Founded in Mumbai by two partners from corporate real estate and management consulting." },
  { year: "2016", text: "Launched the Investment Consulting desk for family offices and institutional landlords." },
  { year: "2018", text: "Opened the Bengaluru studio and the Reva Leadership Programme for management teams." },
  { year: "2021", text: "Crossed ₹2,000 Cr of advised transactions across office, retail and warehousing assets." },
  { year: "2023", text: "Opened the Dubai investor desk to serve cross-border capital." },
  { year: "2025", text: "Introduced the Estate Performance Index, our annual benchmark for corporate occupiers." },
];

export const faqs = [
  {
    q: "What size of company do you work with?",
    a: "Mostly mid-market and growth-stage companies, family businesses and institutional landlords. Our smallest mandates start at a four-week diagnostic; our largest are multi-year programmes across several cities.",
  },
  {
    q: "Do you charge fixed fees or a percentage?",
    a: "Advisory and consulting work is on a fixed fee with a clear scope. Transaction mandates can combine a retainer with a success fee. We always agree the structure in writing before we begin.",
  },
  {
    q: "Can you work alongside our existing advisers?",
    a: "Yes. We regularly work with your lawyers, auditors and brokers, and we are open about where our advice ends and theirs begins.",
  },
  {
    q: "How quickly can we start?",
    a: "After an intro call and a short scoping note, most engagements begin within two weeks. Time-sensitive transactions can start sooner.",
  },
  {
    q: "Is the first conversation really free?",
    a: "Yes. A 45-minute call with a partner, no deck and no obligation. If we are not the right fit, we will say so and point you to someone who is.",
  },
];
