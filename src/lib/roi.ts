export type Inputs = {
  price: number; // ₹ Cr
  rent: number; // ₹ lakh per month
  escalation: number; // % per year
  vacancy: number; // %
  opex: number; // % of rent
  ltv: number; // %
  rate: number; // % per year
  loanYears: number;
  hold: number; // years
  growth: number; // % capital appreciation per year
};

export const defaults: Inputs = {
  price: 25, rent: 18, escalation: 5, vacancy: 8, opex: 12, ltv: 40, rate: 8.5, loanYears: 15, hold: 8, growth: 5,
};

const ACQ_COST = 0.07; // stamp duty, registration and brokerage
const SALE_COST = 0.01;

export type Result = {
  grossYield: number; netYield: number; dscr: number; cashOnCash: number; irr: number; multiple: number;
  equity: number; flows: number[]; exitValue: number; debtService: number;
};

function irr(flows: number[]): number {
  let lo = -0.9, hi = 1.5;
  const npv = (r: number) => flows.reduce((s, c, i) => s + c / Math.pow(1 + r, i), 0);
  if (npv(lo) * npv(hi) > 0) return NaN;
  for (let i = 0; i < 80; i++) {
    const mid = (lo + hi) / 2;
    if (npv(lo) * npv(mid) <= 0) hi = mid; else lo = mid;
  }
  return (lo + hi) / 2;
}

export function compute(i: Inputs): Result {
  const loan = i.price * (i.ltv / 100);
  const equity = i.price * (1 - i.ltv / 100) + i.price * ACQ_COST;
  const r = i.rate / 100 / 12;
  const n = i.loanYears * 12;
  const emi = loan === 0 ? 0 : r === 0 ? loan / n : (loan * r) / (1 - Math.pow(1 + r, -n));
  const debtService = emi * 12;

  const annualRent = (y: number) => (i.rent * 12 * Math.pow(1 + i.escalation / 100, y - 1)) / 100; // ₹ Cr
  const noi = (y: number) => annualRent(y) * (1 - i.vacancy / 100) - annualRent(y) * (i.opex / 100);

  const balanceAfter = (months: number) => {
    if (loan === 0) return 0;
    if (r === 0) return Math.max(0, loan - (loan / n) * months);
    return Math.max(0, loan * Math.pow(1 + r, months) - emi * ((Math.pow(1 + r, months) - 1) / r));
  };

  const flows: number[] = [-equity];
  for (let y = 1; y <= i.hold; y++) {
    const servicing = y <= i.loanYears ? debtService : 0;
    flows.push(noi(y) - servicing);
  }
  const exitValue = i.price * Math.pow(1 + i.growth / 100, i.hold);
  const netSale = exitValue * (1 - SALE_COST) - balanceAfter(Math.min(i.hold, i.loanYears) * 12);
  flows[flows.length - 1] += netSale;

  const inflow = flows.slice(1).reduce((s, c) => s + Math.max(c, 0), 0);
  return {
    grossYield: (annualRent(1) / i.price) * 100,
    netYield: (noi(1) / i.price) * 100,
    dscr: debtService === 0 ? Infinity : noi(1) / debtService,
    cashOnCash: ((noi(1) - debtService) / equity) * 100,
    irr: irr(flows) * 100,
    multiple: inflow / equity,
    equity, flows, exitValue, debtService,
  };
}

export const fmtCr = (v: number) => `₹${v.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} Cr`;
