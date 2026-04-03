export type User = {
  fid: number;
  username: string;
  displayName: string;
  pfpUrl: string;
  bio?: string;
  tsPoints: number;
  referrals: number;
  streak: number;
};

export type SignalCardData = {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  change: number;
  badge?: string;
  tone: "up" | "down" | "neutral";
  size?: "lg" | "md" | "sm";
  sparkline: number[];
};

export type Metric = {
  label: string;
  value: string;
  hint: string;
};

export type Quest = {
  id: string;
  title: string;
  description: string;
  rewardTs: number;
  progress: number;
  goal: number;
  status: "available" | "completed";
};
