export type ActivityItem = {
  id: string;
  user: string;
  action: string;
  target: string;
  timestamp: string;
};

export const activityFeed: ActivityItem[] = [
  { id: "a001", user: "Sarah Chen", action: "upgraded to", target: "Pro plan", timestamp: "2025-02-18T09:14:00Z" },
  { id: "a002", user: "Marcus Rivera", action: "invited team member", target: "javier@stackpilot.com", timestamp: "2025-02-18T08:47:00Z" },
  { id: "a003", user: "Owen Park", action: "submitted support ticket", target: "#1842 — API rate limiting question", timestamp: "2025-02-18T08:23:00Z" },
  { id: "a004", user: "Aurora Green", action: "started trial for", target: "Pro plan", timestamp: "2025-02-18T07:55:00Z" },
  { id: "a005", user: "Caleb Campbell", action: "added payment method", target: "Visa ending in 4242", timestamp: "2025-02-17T21:30:00Z" },
  { id: "a006", user: "Ella Hall", action: "exported data to", target: "customers_Feb2025.csv", timestamp: "2025-02-17T18:44:00Z" },
  { id: "a007", user: "Dylan Scott", action: "enabled feature flag", target: "advanced-analytics", timestamp: "2025-02-17T17:12:00Z" },
  { id: "a008", user: "Priya Sharma", action: "generated API key for", target: "production environment", timestamp: "2025-02-17T15:58:00Z" },
  { id: "a009", user: "Levi Collins", action: "signed up for", target: "free plan", timestamp: "2025-02-17T14:22:00Z" },
  { id: "a010", user: "Nathan Baker", action: "updated billing address for", target: "ZenithIO account", timestamp: "2025-02-17T13:05:00Z" },
  { id: "a011", user: "Victoria Wright", action: "resolved support ticket", target: "#1839 — onboarding flow issue", timestamp: "2025-02-17T11:41:00Z" },
  { id: "a012", user: "Zoe Martinez", action: "upgraded to", target: "Enterprise plan", timestamp: "2025-02-17T10:28:00Z" },
  { id: "a013", user: "Hazel Evans", action: "connected integration", target: "Slack workspace", timestamp: "2025-02-17T09:15:00Z" },
  { id: "a014", user: "Jack Young", action: "invited team member", target: "diane@vertexops.io", timestamp: "2025-02-16T22:03:00Z" },
  { id: "a015", user: "Stella Phillips", action: "submitted support ticket", target: "#1837 — webhook timeout", timestamp: "2025-02-16T19:47:00Z" },
  { id: "a016", user: "Ryan King", action: "downloaded invoice for", target: "January 2025", timestamp: "2025-02-16T16:32:00Z" },
  { id: "a017", user: "Penelope Carter", action: "enabled two-factor auth for", target: "SolarPeak account", timestamp: "2025-02-16T14:18:00Z" },
  { id: "a018", user: "Mason Jackson", action: "upgraded to", target: "Pro plan", timestamp: "2025-02-16T12:05:00Z" },
];
