export type RevenueDataPoint = {
  month: string;
  revenue: number;
  users: number;
  subscriptions: number;
};

export const monthlyRevenue: RevenueDataPoint[] = [
  { month: "Jan 2025", revenue: 35200, users: 2810, subscriptions: 980 },
  { month: "Feb 2025", revenue: 36800, users: 2940, subscriptions: 1010 },
  { month: "Mar 2025", revenue: 38100, users: 3080, subscriptions: 1055 },
  { month: "Apr 2025", revenue: 39500, users: 3190, subscriptions: 1090 },
  { month: "May 2025", revenue: 40900, users: 3310, subscriptions: 1130 },
  { month: "Jun 2025", revenue: 42200, users: 3420, subscriptions: 1165 },
  { month: "Jul 2025", revenue: 43800, users: 3540, subscriptions: 1200 },
  { month: "Aug 2025", revenue: 45100, users: 3640, subscriptions: 1232 },
  { month: "Sep 2025", revenue: 46400, users: 3720, subscriptions: 1258 },
  { month: "Oct 2025", revenue: 47600, users: 3780, subscriptions: 1275 },
  { month: "Nov 2025", revenue: 49100, users: 3820, subscriptions: 1288 },
  { month: "Dec 2025", revenue: 51800, users: 3842, subscriptions: 1294 },
];
