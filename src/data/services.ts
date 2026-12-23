export type Service = {
  slug: string;
  title: string;
  icon: "compass" | "building" | "growth" | "users" | "coins";
  short: string;
  tagline: string;
  intro: string;
  does: string[];
  deliverables: string[];
  forWho: string[];
  model: { title: string; body: string }[];
  faqs: { q: string; a: string }[];
  metric: { value: string; label: string };
};

export const services: Service[] = [
  {
    slug: "management-consulting",
    title: "Management Consulting",
    icon: "compass",
    short: "Operating model, organisation design and performance programmes for leadership teams.",
    tagline: "Clear decisions, faster execution.",
    intro:
      "When a business outgrows its structure, decisions slow down and good people start to leave. We help leadership teams redesign how the company is run, then stay long enough to make the change stick.",
    does: [
      "Operating model and organisation design",
      "Cost and productivity programmes",
      "Governance, board reporting and decision rights",
      "Post-merger integration and carve-outs",
      "Performance management and KPI architecture",
      "Transformation office set-up and delivery",
    ],
    deliverables: [
      "A diagnostic report with a ranked list of opportunities",
      "Target operating model and role charters",
      "A 12-month roadmap with owners, milestones and savings",
      "A weekly dashboard the leadership team actually reads",
    ],
    forWho: [
      "Founder-led companies scaling past their first leadership layer",
      "Business heads facing margin pressure",
      "Groups integrating an acquisition",
    ],
    model: [
      { title: "Diagnose", body: "Four weeks of interviews, data and process walk-throughs." },
      { title: "Design", body: "Options, trade-offs and a recommended model, agreed with the leadership team." },
      { title: "Deliver", body: "A small embedded team runs the programme alongside yours." },
    ],
    faqs: [
      { q: "Will you embed with our team?", a: "Yes. Most programmes have one consultant on site for the first quarter, then step back to a monthly review." },
      { q: "How do you measure success?", a: "We agree two or three hard measures, such as margin, cycle time or attrition, before work begins and report against them weekly." },
    ],
    metric: { value: "18%", label: "average overhead reduction in year one" },
  },
  {
    slug: "real-estate-advisory",
    title: "Real Estate Advisory",
    icon: "building",
    short: "Occupier, landlord and transaction advice across office, retail, industrial and mixed-use estate.",
    tagline: "The right space, on the right terms.",
    intro:
      "Property is usually a company's second-largest cost and its least managed one. We advise occupiers, landlords and investors on strategy, transactions and portfolio performance across commercial estate.",
    does: [
      "Occupier strategy and portfolio rationalisation",
      "Site selection, lease negotiation and renewals",
      "Landlord advisory: repositioning, leasing strategy and tenant mix",
      "Acquisition and disposal advisory",
      "Workplace strategy and campus planning",
      "Due diligence and valuation review",
    ],
    deliverables: [
      "A portfolio baseline: space, cost, utilisation and lease events",
      "Shortlist, term sheets and a negotiation playbook",
      "Transaction management through to completion",
      "A five-year estate plan tied to headcount and growth",
    ],
    forWho: [
      "Corporates planning a new campus, hub or relocation",
      "Landlords with vacancy or an ageing asset",
      "Funds underwriting a commercial acquisition",
    ],
    model: [
      { title: "Baseline", body: "We map every lease, sqft and rupee of your estate." },
      { title: "Strategy", body: "Scenarios for growth, consolidation or exit, each with a cost curve." },
      { title: "Transact", body: "We run the process, negotiate terms and close." },
    ],
    faqs: [
      { q: "Do you act as a broker?", a: "We are advisers first. Where a transaction fee applies, we disclose it up front and never take it from both sides." },
      { q: "Which asset classes do you cover?", a: "Grade A office, business parks, high-street and mall retail, warehousing and light industrial, and select mixed-use." },
    ],
    metric: { value: "11%", label: "average rent saved on negotiated renewals" },
  },
  {
    slug: "growth-consulting",
    title: "Growth Consulting",
    icon: "growth",
    short: "Market entry, commercial strategy and revenue engines for companies ready to scale.",
    tagline: "Growth you can forecast.",
    intro:
      "Growth is a system, not a campaign. We help companies choose where to play, build the commercial engine to win there, and put numbers around the plan so the board can back it.",
    does: [
      "Market sizing and new-city or new-segment entry",
      "Pricing, packaging and channel strategy",
      "Sales organisation design and pipeline discipline",
      "Partnerships and distribution strategy",
      "Unit economics and growth modelling",
      "Go-to-market launches for new products and locations",
    ],
    deliverables: [
      "A market-entry thesis with sized opportunity",
      "A revenue model your finance team can audit",
      "Sales playbooks, scorecards and dashboards",
      "A 90-day launch plan with accountable owners",
    ],
    forWho: [
      "Companies entering a new geography",
      "Leaders whose growth has plateaued",
      "Businesses preparing for a funding round",
    ],
    model: [
      { title: "Size", body: "Where is the money, and how much of it can you realistically win?" },
      { title: "Shape", body: "Offer, price, channel and team, tested with real customers." },
      { title: "Scale", body: "Launch, measure weekly and adjust until the model holds." },
    ],
    faqs: [
      { q: "Do you run campaigns?", a: "No. We build the strategy, the commercial engine and the metrics; your team or agencies execute campaigns." },
      { q: "Can you support a funding round?", a: "We prepare the growth case and financial model investors will ask for, and join diligence sessions on request." },
    ],
    metric: { value: "2.4x", label: "median pipeline growth within two quarters" },
  },
  {
    slug: "training-and-coaching",
    title: "Training & Coaching",
    icon: "users",
    short: "Management programmes and one-to-one coaching for emerging and senior leaders.",
    tagline: "Leaders who build leaders.",
    intro:
      "Promoting your best performer into management is the easiest way to lose a great specialist and gain a struggling manager. Our programmes prepare people for the job they are actually about to do.",
    does: [
      "First-time manager programmes",
      "Senior leadership and executive presence",
      "One-to-one executive coaching",
      "Team effectiveness and offsite facilitation",
      "Financial acumen for non-finance leaders",
      "Negotiation and stakeholder management",
    ],
    deliverables: [
      "A programme designed around your business cases",
      "Cohort workshops with live practice and feedback",
      "360-degree baselines and follow-up pulse checks",
      "Coaching plans with measurable development goals",
    ],
    forWho: [
      "HR and L&D heads building a leadership pipeline",
      "Founders growing into a CEO role",
      "Newly promoted managers and directors",
    ],
    model: [
      { title: "Assess", body: "360 feedback and manager interviews set the baseline." },
      { title: "Learn", body: "Small cohorts, real case work and practice with feedback." },
      { title: "Embed", body: "Coaching and pulse checks over the following two quarters." },
    ],
    faqs: [
      { q: "Can programmes be delivered in-house?", a: "Yes, at your offices or at our Bengaluru studio. We also run open-enrolment cohorts each quarter." },
      { q: "How big are the cohorts?", a: "Twelve to sixteen people, so everyone gets airtime and individual feedback." },
    ],
    metric: { value: "4.8/5", label: "average participant rating across cohorts" },
  },
  {
    slug: "investment-consulting",
    title: "Investment Consulting",
    icon: "coins",
    short: "Underwriting, structuring and portfolio advice for family offices, funds and corporate investors.",
    tagline: "Capital placed with conviction.",
    intro:
      "Good deals are found, structured and monitored with equal care. We help investors build a commercial real estate and corporate investment strategy, underwrite opportunities and manage the portfolio over time.",
    does: [
      "Investment thesis and asset allocation",
      "Deal sourcing, underwriting and diligence",
      "Joint-venture and fund structuring support",
      "Portfolio monitoring and asset management",
      "Exit planning and capital recycling",
      "Cross-border investment coordination",
    ],
    deliverables: [
      "An investment memo with base, upside and downside cases",
      "A transparent underwriting model with sensitivities",
      "A diligence checklist and issues log",
      "Quarterly portfolio reviews with action lists",
    ],
    forWho: [
      "Family offices building a property allocation",
      "Funds and HNIs evaluating commercial assets",
      "Corporates deploying surplus capital",
    ],
    model: [
      { title: "Frame", body: "Define return targets, risk limits and time horizon." },
      { title: "Underwrite", body: "Source, model and stress-test the opportunities." },
      { title: "Steward", body: "Monitor performance and plan the exit from day one." },
    ],
    faqs: [
      { q: "Do you manage money?", a: "No. We advise; you retain full control of decisions and assets. We are not a fund manager." },
      { q: "Is this regulated advice?", a: "We provide consulting and analysis. Where a regulated activity is involved we work with licensed partners and tell you clearly." },
    ],
    metric: { value: "₹4,200 Cr+", label: "of transactions advised since 2014" },
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
