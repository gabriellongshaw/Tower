export const SUM_STATS = ['coins', 'runs', 'perfects'];
export const MAX_STATS = ['score'];
export const CAP = 10000000;

export const DAILY_COUNT = 4;
export const WEEKLY_COUNT = 3;
export const coinsFor = score => score * 2;

export const DAILY_REWARDS = [25, 45, 75, 110];

export const DAILY_POOL = [
  { key: 'coins', stat: 'coins', text: n => `Stack ${n} blocks`, tiers: [25, 60, 110, 170] },
  { key: 'score', stat: 'score', text: n => `Build ${n} blocks high in one run`, tiers: [8, 16, 26, 38] },
  { key: 'runs', stat: 'runs', text: n => `Play ${n} runs`, tiers: [3, 5, 8, 12] },
  { key: 'perfects', stat: 'perfects', text: n => `Land ${n} perfect drops`, tiers: [6, 14, 24, 36] }
];

export const WEEKLY_POOL = [
  { key: 'coins', stat: 'coins', text: n => `Stack ${n} blocks`, target: 400, reward: 70 },
  { key: 'runs', stat: 'runs', text: n => `Play ${n} runs`, target: 30, reward: 60 },
  { key: 'perfects', stat: 'perfects', text: n => `Land ${n} perfect drops`, target: 120, reward: 60 },
  { key: 'score', stat: 'score', text: n => `Build ${n} blocks high in one run`, target: 50, reward: 100 }
];

export const runStats = run => ({
  sum: { coins: run.score, runs: 1, perfects: run.perfects },
  max: { score: run.score }
});