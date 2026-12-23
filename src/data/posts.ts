export type Block =
  | { t: "h2"; v: string }
  | { t: "p"; v: string }
  | { t: "ul"; v: string[] }
  | { t: "quote"; v: string };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: "Real Estate" | "Growth" | "Management" | "Investment" | "Leadership";
  date: string;
  mins: number;
  author: string;
  featured?: boolean;
  body: Block[];
};

export const categories = ["All", "Real Estate", "Growth", "Management", "Investment", "Leadership"] as const;

export const posts: Post[] = [
  {
    slug: "hybrid-work-office-portfolio",
    title: "The hybrid office is not smaller. It is different.",
    excerpt: "Most companies cut space after remote work. The ones that gained from it redesigned the estate around how people actually meet.",
    category: "Real Estate",
    date: "2026-11-18",
    mins: 7,
    author: "Aarav Mehra",
    featured: true,
    body: [
      { t: "p", v: "When hybrid work arrived, the first instinct in most boardrooms was to shrink the estate. Average desk utilisation looked low, rent was a visible cost, and a smaller portfolio felt like a safe answer. Three years on, the companies that benefited most did something different: they redesigned the space instead of simply reducing it." },
      { t: "h2", v: "Utilisation is the wrong headline number" },
      { t: "p", v: "A floor that is 40 percent occupied on Wednesday and nearly empty on Friday is not wasteful by itself. It is a signal that the space is built for the wrong activity. Desks are for focus work, and focus work moves home. Offices should be built for what homes cannot do: collaboration, onboarding, client time and culture." },
      { t: "h2", v: "Three questions before you cut a single sqft" },
      { t: "ul", v: ["Which teams genuinely need to be together, and on which days?", "What share of your space is built for meetings of more than six people?", "Which leases expire in the next 36 months, and what flexibility do they give you?"] },
      { t: "p", v: "The answers usually produce a portfolio that is smaller in some cities, larger in others, and very different inside. A hub-and-spoke model with one flagship campus and flexible satellite space often costs less and attracts better talent than ten medium offices." },
      { t: "quote", v: "Rent is what you pay for space. The estate is what you get for it. Most portfolios are measured on the first and judged on the second." },
      { t: "h2", v: "Where the savings really come from" },
      { t: "p", v: "In our engagements, the largest savings come from lease structure rather than square footage: renewal timing, break clauses, rent-free periods and fit-out contributions. A disciplined renewal calendar alone is typically worth 8 to 12 percent of the annual rent bill." },
    ],
  },
  {
    slug: "reading-a-commercial-lease-before-you-sign",
    title: "Seven lease clauses that decide your next five years",
    excerpt: "The headline rent gets the attention. These seven clauses decide what the space really costs and how flexible you will be.",
    category: "Real Estate",
    date: "2026-10-30",
    mins: 6,
    author: "Aarav Mehra",
    body: [
      { t: "p", v: "Commercial leases look standard until something goes wrong. We have reviewed hundreds, and the same handful of clauses appear in nearly every dispute." },
      { t: "h2", v: "The clauses worth negotiating" },
      { t: "ul", v: ["Lock-in and exit: the length of the lock-in and the penalty to leave early.", "Escalation: the rate, the frequency, and whether it compounds.", "Security deposit: the size, the interest and the refund timeline.", "Fit-out and rent-free period: who pays, and how long you are not charged while you build.", "Maintenance and common-area charges: what is included, and how increases are capped.", "Renewal rights: whether you have an option, and the pricing formula.", "Sub-letting and assignment: your freedom to share space or restructure."] },
      { t: "p", v: "If you can only negotiate three, choose lock-in, escalation and renewal. Together they define how much risk you carry and how much room you keep to change your mind." },
      { t: "h2", v: "A word on timing" },
      { t: "p", v: "Start the process twelve to eighteen months before expiry. Landlords price in your lack of alternatives, and nothing improves that position like a credible shortlist." },
    ],
  },
  {
    slug: "growth-is-a-system",
    title: "Growth is a system, not a campaign",
    excerpt: "Why companies stall at the same revenue plateau, and the five-part commercial engine that gets them moving again.",
    category: "Growth",
    date: "2026-11-05",
    mins: 6,
    author: "Ishita Rao",
    body: [
      { t: "p", v: "Most growth plateaus are not marketing problems. They are system problems: the offer, the price, the channel, the team and the metrics are each working, but not together." },
      { t: "h2", v: "The five parts of a commercial engine" },
      { t: "ul", v: ["Offer: a clear promise to a specific customer.", "Price: packaged so that buying is easy and expansion is natural.", "Channel: the shortest reliable path to that customer.", "Team: roles, incentives and rhythm that match the channel.", "Metrics: a small set of weekly numbers that predict revenue, not just report it."] },
      { t: "p", v: "When growth stalls, fix the weakest part rather than adding more activity to the strongest. A sales team with a poorly defined offer will simply discount faster." },
      { t: "quote", v: "If you cannot forecast next quarter's revenue within ten percent, you do not yet have a growth engine. You have a series of lucky months." },
      { t: "h2", v: "Start with the weekly dashboard" },
      { t: "p", v: "We usually begin by building a one-page weekly view: pipeline created, conversion by stage, average deal size and cycle time. It is humbling, and it is the fastest route to knowing what to fix." },
    ],
  },
  {
    slug: "underwriting-commercial-property",
    title: "How we underwrite a commercial property in ten steps",
    excerpt: "A practical walk-through of the questions we ask, the numbers we stress and the red flags that make us walk away.",
    category: "Investment",
    date: "2026-09-22",
    mins: 8,
    author: "Kabir Nanda",
    body: [
      { t: "p", v: "A good underwriting model is less about prediction than about understanding which assumptions matter. The goal is to know, before you buy, which three numbers can break the deal." },
      { t: "h2", v: "Start with the tenancy" },
      { t: "p", v: "Income quality drives value. We map every tenant, lease expiry, escalation and credit profile, then ask what happens to cash flow if the two largest tenants leave. If the answer is uncomfortable, the price needs to reflect it." },
      { t: "h2", v: "The numbers we always stress" },
      { t: "ul", v: ["Vacancy and re-leasing time after each expiry.", "Operating cost growth versus rental escalation.", "Interest rate and refinancing risk at the end of the loan period.", "Exit yield: what a buyer will pay when you sell, not what you paid.", "Capital expenditure needed to stay competitive."] },
      { t: "p", v: "Our base, upside and downside cases are presented side by side. If the downside case still returns capital, the deal is robust. If it does not, we price the risk or pass." },
      { t: "quote", v: "The best deals we have done were boring on paper. The worst ones had the best stories." },
    ],
  },
  {
    slug: "the-first-time-manager-gap",
    title: "The first-time manager gap, and how to close it",
    excerpt: "Promoting your best specialist often loses a star and gains a struggling manager. Here is what to do differently.",
    category: "Leadership",
    date: "2026-10-12",
    mins: 5,
    author: "Meera Iyer",
    body: [
      { t: "p", v: "The skills that earn a promotion are rarely the skills the new role demands. A brilliant analyst is rewarded with a team, and suddenly their value comes from other people's work." },
      { t: "h2", v: "What changes on day one" },
      { t: "ul", v: ["Output becomes leverage: your job is to multiply the team, not to out-produce it.", "Feedback becomes a daily practice instead of an annual event.", "Priorities need to be explained, not just assigned.", "Your calendar is now a tool for others, not just for you."] },
      { t: "p", v: "Companies that invest in the first ninety days see lower attrition and faster team performance. The investment is modest: structured onboarding, a peer cohort and access to a coach." },
      { t: "h2", v: "A simple starting point" },
      { t: "p", v: "Ask every new manager to run a weekly one-to-one with each report and to bring one piece of feedback to each. It sounds small. It is the habit that separates teams that grow from teams that merely cope." },
    ],
  },
  {
    slug: "operating-model-for-scaling-companies",
    title: "When your company outgrows its operating model",
    excerpt: "Five signs the structure that got you here will not get you there, and what to change first.",
    category: "Management",
    date: "2026-08-28",
    mins: 6,
    author: "Ishita Rao",
    body: [
      { t: "p", v: "Founder-led companies often run on goodwill and proximity. It works until the company crosses roughly two hundred people, and then the cracks begin to show." },
      { t: "h2", v: "Five warning signs" },
      { t: "ul", v: ["Decisions queue up waiting for one or two people.", "Teams duplicate work because nobody owns the outcome.", "Good people leave citing unclear roles rather than pay.", "Meetings multiply while decisions slow down.", "Reports disagree because every function measures differently."] },
      { t: "p", v: "The fix is rarely a reorganisation chart. It begins with decision rights: who decides what, with whom consulted, and by when. Write them down, test them for a quarter and adjust." },
      { t: "quote", v: "Structure is not bureaucracy. It is how a company agrees on who does what, so that people can stop asking." },
      { t: "h2", v: "Sequence matters" },
      { t: "p", v: "Clarify decision rights first, then roles, then reporting lines, then incentives. Doing it in reverse is how organisations end up with a new chart and the same problems." },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
export const formatDate = (iso: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
