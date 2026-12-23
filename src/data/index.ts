// Sample data for demonstration only. Replace with the firm's own research.
export const quarters = ["Q1 25", "Q2 25", "Q3 25", "Q4 25", "Q1 26", "Q2 26", "Q3 26", "Q4 26"];
export const cities = ["Mumbai", "Bengaluru", "Delhi NCR", "Dubai"] as const;
export type City = (typeof cities)[number];

export const metrics = {
  rent: { label: "Rent index", unit: "", note: "Grade A office rent, Q1 2025 = 100", decimals: 1, goodUp: true },
  vacancy: { label: "Vacancy", unit: "%", note: "Share of Grade A office space unlet", decimals: 1, goodUp: false },
  yield: { label: "Prime yield", unit: "%", note: "Initial yield on prime commercial assets", decimals: 1, goodUp: true },
} as const;
export type Metric = keyof typeof metrics;

export const series: Record<Metric, Record<City, number[]>> = {
  rent: {
    Mumbai: [100, 101.4, 103.1, 104.0, 105.6, 107.9, 109.1, 111.2],
    Bengaluru: [100, 102.2, 104.8, 106.9, 109.8, 112.6, 114.1, 117.3],
    "Delhi NCR": [100, 100.8, 101.9, 103.3, 104.1, 105.6, 107.0, 108.4],
    Dubai: [100, 103.5, 107.2, 110.1, 112.4, 115.8, 118.2, 121.0],
  },
  vacancy: {
    Mumbai: [14.8, 14.5, 14.1, 13.8, 13.2, 12.9, 12.4, 12.0],
    Bengaluru: [13.2, 12.6, 12.1, 11.4, 10.9, 10.1, 9.6, 9.1],
    "Delhi NCR": [17.9, 17.6, 17.2, 16.9, 16.5, 16.2, 15.7, 15.4],
    Dubai: [11.0, 10.2, 9.4, 8.8, 8.1, 7.6, 7.0, 6.5],
  },
  yield: {
    Mumbai: [7.1, 7.1, 7.2, 7.2, 7.3, 7.3, 7.4, 7.4],
    Bengaluru: [7.6, 7.6, 7.7, 7.7, 7.8, 7.8, 7.9, 7.9],
    "Delhi NCR": [7.9, 7.9, 8.0, 8.0, 8.0, 8.1, 8.1, 8.2],
    Dubai: [7.2, 7.1, 7.1, 7.0, 7.0, 6.9, 6.9, 6.8],
  },
};
