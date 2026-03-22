export interface Account {
  id: string;
  type: string;
  amount: string;
  risk: string;
  riskColor: string;
  balance: string;
  txns: number;
}

export interface Alert {
  level: string;
  lColor: string;
  lBg: string;
  score: number;
  title: string;
  detail: string;
  acct: string;
  time: string;
  category: string;
}

export interface GraphNode {
  id: string;
  x: number;
  y: number;
  r: number;
  color: string;
  label: string;
  glow?: boolean;
  isShell?: boolean;
}

export interface GraphEdge {
  from: number;
  to: number;
  fraud: boolean;
  amount?: string;
  isReturn?: boolean;
}

export interface GraphView {
  nodes: GraphNode[];
  edges: GraphEdge[];
}

export const accounts: Account[] = [
  { id: "ACC-7731", type: "Savings – Shell", amount: "₹39.4L", risk: "CRITICAL", riskColor: "#FF2D55", balance: "₹39,40,000", txns: 47 },
  { id: "ACC-2291", type: "Current – Origin", amount: "₹15.0L", risk: "HIGH", riskColor: "#FFB800", balance: "₹15,00,000", txns: 12 },
  { id: "ACC-4477", type: "Savings – Layer 1", amount: "₹12.2L", risk: "HIGH", riskColor: "#FFB800", balance: "₹12,20,000", txns: 8 },
  { id: "ACC-8832", type: "Savings – Layer 2", amount: "₹11.8L", risk: "HIGH", riskColor: "#FFB800", balance: "₹11,80,000", txns: 9 },
  { id: "ACC-1104", type: "Savings – Dormant", amount: "₹8.1L", risk: "MEDIUM", riskColor: "#BF5FFF", balance: "₹8,10,000", txns: 5 },
  { id: "ACC-5561", type: "Current – Feeder", amount: "₹7.4L", risk: "MEDIUM", riskColor: "#BF5FFF", balance: "₹7,40,000", txns: 6 },
  { id: "ACC-3390", type: "Savings – Normal", amount: "₹2.1L", risk: "LOW", riskColor: "#00FF9D", balance: "₹2,10,000", txns: 3 },
  { id: "ACC-9982", type: "Salary – Normal", amount: "₹0.9L", risk: "LOW", riskColor: "#00FF9D", balance: "₹90,000", txns: 2 },
];

export const alertsData: Alert[] = [
  { level: "CRITICAL", lColor: "#FF2D55", lBg: "rgba(255,45,85,0.15)", score: 97, title: "Shell Account Detected", detail: "ACC-7731 received ₹39.4L from 6 accounts in 3h 42m. Account was dormant for 9 months.", acct: "ACC-7731", time: "2 min ago", category: "critical" },
  { level: "CRITICAL", lColor: "#FF2D55", lBg: "rgba(255,45,85,0.15)", score: 95, title: "Round-Trip Confirmed", detail: "Funds returning to originating account via 3-hop cycle. Classic money laundering pattern.", acct: "ACC-2291", time: "5 min ago", category: "critical" },
  { level: "HIGH", lColor: "#FFB800", lBg: "rgba(255,184,0,0.12)", score: 84, title: "Structuring Pattern", detail: "12 transactions between ₹9.2L–₹9.9L in 2 days. Deliberate sub-threshold splitting detected.", acct: "ACC-4477", time: "18 min ago", category: "high" },
  { level: "HIGH", lColor: "#FFB800", lBg: "rgba(255,184,0,0.12)", score: 81, title: "Rapid Layering", detail: "Funds moved through 4 accounts in under 90 minutes. Velocity 12x above account baseline.", acct: "ACC-8832", time: "31 min ago", category: "high" },
  { level: "HIGH", lColor: "#FFB800", lBg: "rgba(255,184,0,0.12)", score: 76, title: "Profile Mismatch", detail: "Monthly salary ₹32,000 but received ₹8.1L in single transfer. High profile deviation score.", acct: "ACC-1104", time: "44 min ago", category: "high" },
  { level: "MEDIUM", lColor: "#BF5FFF", lBg: "rgba(191,95,255,0.12)", score: 63, title: "Dormant Reactivation", detail: "Account inactive 11 months suddenly active with high-value credits from flagged network.", acct: "ACC-5561", time: "1h 12m ago", category: "medium" },
  { level: "MEDIUM", lColor: "#BF5FFF", lBg: "rgba(191,95,255,0.12)", score: 58, title: "Network Proximity", detail: "ACC-3390 is 2 hops from shell account. Monitoring for further suspicious activity.", acct: "ACC-3390", time: "2h 05m ago", category: "medium" },
];

export const graphViews: Record<string, GraphView> = {
  ring: {
    nodes: [
      { id: "ACC-2291", x: 0.38, y: 0.30, r: 22, color: "#FFB800", label: "Origin\n₹15L", glow: true },
      { id: "ACC-4477", x: 0.62, y: 0.22, r: 18, color: "#FFB800", label: "Layer A\n₹12L" },
      { id: "ACC-8832", x: 0.78, y: 0.45, r: 18, color: "#FFB800", label: "Layer B\n₹11L" },
      { id: "ACC-7731", x: 0.60, y: 0.68, r: 28, color: "#FF2D55", label: "SHELL ⚠\n₹39L", glow: true, isShell: true },
      { id: "ACC-1104", x: 0.22, y: 0.55, r: 16, color: "#BF5FFF", label: "Dormant\n₹8L" },
      { id: "ACC-5561", x: 0.35, y: 0.72, r: 15, color: "#BF5FFF", label: "Feeder\n₹7L" },
      { id: "ACC-3390", x: 0.15, y: 0.32, r: 12, color: "#00FF9D", label: "Normal\n₹2L" },
      { id: "ACC-9982", x: 0.82, y: 0.72, r: 10, color: "#00FF9D", label: "Normal\n₹0.9L" },
    ],
    edges: [
      { from: 0, to: 1, fraud: true, amount: "₹12L" },
      { from: 0, to: 2, fraud: true, amount: "₹8L" },
      { from: 1, to: 3, fraud: true, amount: "₹10L" },
      { from: 2, to: 3, fraud: true, amount: "₹9L" },
      { from: 4, to: 3, fraud: true, amount: "₹7L" },
      { from: 5, to: 3, fraud: true, amount: "₹6L" },
      { from: 3, to: 0, fraud: true, amount: "₹38L", isReturn: true },
      { from: 6, to: 0, fraud: false, amount: "₹1L" },
    ]
  },
  layering: {
    nodes: [
      { id: "SRC-001", x: 0.12, y: 0.50, r: 22, color: "#00E5FF", label: "Source\n₹50L" },
      { id: "L1-A", x: 0.32, y: 0.25, r: 16, color: "#FFB800", label: "L1-A\n₹18L" },
      { id: "L1-B", x: 0.32, y: 0.50, r: 16, color: "#FFB800", label: "L1-B\n₹16L" },
      { id: "L1-C", x: 0.32, y: 0.75, r: 16, color: "#FFB800", label: "L1-C\n₹16L" },
      { id: "L2-A", x: 0.55, y: 0.20, r: 14, color: "#BF5FFF", label: "L2-A\n₹9L" },
      { id: "L2-B", x: 0.55, y: 0.40, r: 14, color: "#BF5FFF", label: "L2-B\n₹8L" },
      { id: "L2-C", x: 0.55, y: 0.60, r: 14, color: "#BF5FFF", label: "L2-C\n₹8L" },
      { id: "L2-D", x: 0.55, y: 0.80, r: 14, color: "#BF5FFF", label: "L2-D\n₹7L" },
      { id: "SINK", x: 0.82, y: 0.50, r: 26, color: "#FF2D55", label: "SINK ⚠\n₹42L", glow: true, isShell: true },
    ],
    edges: [
      { from: 0, to: 1, fraud: true }, { from: 0, to: 2, fraud: true }, { from: 0, to: 3, fraud: true },
      { from: 1, to: 4, fraud: true }, { from: 1, to: 5, fraud: true },
      { from: 2, to: 5, fraud: true }, { from: 2, to: 6, fraud: true },
      { from: 3, to: 6, fraud: true }, { from: 3, to: 7, fraud: true },
      { from: 4, to: 8, fraud: true }, { from: 5, to: 8, fraud: true },
      { from: 6, to: 8, fraud: true }, { from: 7, to: 8, fraud: true },
    ]
  },
  dormant: {
    nodes: [
      { id: "CTRL-1", x: 0.50, y: 0.50, r: 24, color: "#FF2D55", label: "Controller\n₹0", glow: true, isShell: true },
      { id: "DRM-01", x: 0.22, y: 0.22, r: 18, color: "#BF5FFF", label: "Dormant\n9m idle" },
      { id: "DRM-02", x: 0.78, y: 0.22, r: 18, color: "#BF5FFF", label: "Dormant\n14m idle" },
      { id: "DRM-03", x: 0.22, y: 0.78, r: 18, color: "#BF5FFF", label: "Dormant\n6m idle" },
      { id: "DRM-04", x: 0.78, y: 0.78, r: 18, color: "#BF5FFF", label: "Dormant\n11m idle" },
      { id: "FEED-1", x: 0.12, y: 0.50, r: 14, color: "#FFB800", label: "Feeder\n₹22L" },
      { id: "FEED-2", x: 0.88, y: 0.50, r: 14, color: "#FFB800", label: "Feeder\n₹18L" },
    ],
    edges: [
      { from: 5, to: 1, fraud: true }, { from: 5, to: 3, fraud: true },
      { from: 6, to: 2, fraud: true }, { from: 6, to: 4, fraud: true },
      { from: 1, to: 0, fraud: true }, { from: 2, to: 0, fraud: true },
      { from: 3, to: 0, fraud: true }, { from: 4, to: 0, fraud: true },
    ]
  }
};

export const flowInfo: Record<string, { flow: string; amount: string; time: string }> = {
  ring: { flow: "ACC-2291 → ACC-4477 → ACC-8832 → ACC-7731 (SHELL)", amount: "₹39.4L", time: "3h 42m" },
  layering: { flow: "SRC-001 → L1 (×3) → L2 (×4) → SINK", amount: "₹42.0L", time: "5h 17m" },
  dormant: { flow: "FEED-1/2 → DRM (×4) → CTRL-1 (CONTROLLER)", amount: "₹40.0L", time: "8h 31m" },
};
