export type RoutineStatus = "done" | "current" | "upcoming";
export type RoutineTone = "olive" | "peach" | "gold" | "sky" | "plum" | "mint";
export type DayTone = "great" | "steady" | "caution";

export type RoutineItem = {
  id: string;
  time: string;
  title: string;
  description: string;
  category: string;
  status: RoutineStatus;
  tone: RoutineTone;
  icon: string;
};

export type DashboardMetric = {
  label: string;
  value: string;
  caption: string;
};

export type WeeklyStamp = {
  label: string;
  tone: DayTone;
  completionRate: number;
};

export type WeeklyCompletion = {
  label: string;
  value: number;
};

export type RoutineScore = {
  id: string;
  name: string;
  icon: string;
  completionRate: number;
  streak: number;
  tone: RoutineTone;
};

export type HeatmapCell = {
  id: string;
  label: string;
  intensity: 0 | 1 | 2 | 3;
};
