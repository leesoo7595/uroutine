export type StatsPeriod = "monthly" | "weekly" | "greenball";
export type StatsCategoryId = "health" | "regular" | "growth";

export type StatsCategory = {
  id: StatsCategoryId;
  label: string;
  icon: string;
  activeColor: string;
};

export type WeeklyMatrixRow = {
  id: string;
  label: string;
  icon: string;
  color: string;
  values: Array<"done" | "empty">;
};

export type WeeklyStatsPanelData = {
  title: string;
  dateLabel: string;
  progress: number;
  rows: WeeklyMatrixRow[];
  summary: {
    achieved: number;
    missed: number;
    greenball: number;
  };
};

export type GreenballDay = {
  day: number;
  dateKey: string;
  state: "muted" | "done";
};

export type GreenballWeek = {
  label: string;
  days: GreenballDay[];
};

export type GreenballPanelData = {
  title: string;
  dateLabel: string;
  stats: Array<{
    label: string;
    value: string;
    unit: string;
    icon: string;
  }>;
  weeks: GreenballWeek[];
  progress: number;
};

export type MonthlyGridCard = {
  id: string;
  title: string;
  icon: string;
  tone: "blue" | "yellow" | "red" | "green";
  weeks: Array<Array<{ day: number; state: "done" | "muted" }>>;
  rate: string;
  count: string;
};

export type MonthlyPanelData = {
  title: string;
  monthKey: string;
  dateLabel: string;
  progress: number;
  cards: MonthlyGridCard[];
};

function parseMonthKey(monthKey: string) {
  const [year, month] = monthKey.split("-").map(Number);
  return { year, month };
}

function formatMonthLabel(monthKey: string) {
  const { year, month } = parseMonthKey(monthKey);
  return `${year}년 ${month}월`;
}

function getDaysInMonth(monthKey: string) {
  const { year, month } = parseMonthKey(monthKey);
  return new Date(year, month, 0).getDate();
}

export const monthlyNavigationKeys = Array.from({ length: 12 }, (_, index) => `2026-${String(index + 1).padStart(2, "0")}`);

export const statsPeriods: Array<{
  id: StatsPeriod;
  label: string;
}> = [
  { id: "monthly", label: "월간" },
  { id: "weekly", label: "주간" },
  { id: "greenball", label: "초록불" },
];

export const statsCategories: StatsCategory[] = [
  {
    id: "health",
    label: "건강 챙기기",
    icon: "💪",
    activeColor: "#6b5608",
  },
  {
    id: "regular",
    label: "규칙적인 삶",
    icon: "🌞",
    activeColor: "#343b45",
  },
  {
    id: "growth",
    label: "꾸준한 성장",
    icon: "📚",
    activeColor: "#123f90",
  },
];

const weeklyRowsHealth: WeeklyMatrixRow[] = [
  { id: "wake", label: "기상 시간 기록", icon: "🌞", color: "#8eb4ff", values: ["empty", "done", "done", "empty", "empty", "empty", "empty"] },
  { id: "water", label: "공복에 물 한 잔", icon: "🥛", color: "#f3c658", values: ["empty", "done", "done", "empty", "empty", "empty", "empty"] },
  { id: "weight", label: "몸무게 기록", icon: "💛", color: "#fa5353", values: ["empty", "done", "done", "empty", "empty", "empty", "empty"] },
  { id: "apple", label: "아침 식사", icon: "🍎", color: "#4fe08f", values: ["empty", "done", "done", "empty", "empty", "empty", "empty"] },
  { id: "reading", label: "10분 독서 + 쪽수 기록", icon: "📚", color: "#59bdf1", values: ["empty", "done", "done", "empty", "empty", "empty", "empty"] },
  { id: "stretch", label: "하루 마무리 스트레칭", icon: "🧘", color: "#79d0df", values: ["empty", "done", "empty", "empty", "empty", "empty", "empty"] },
];

const weeklyRowsGrowth: WeeklyMatrixRow[] = [
  { id: "reading", label: "10분 독서 + 쪽수 기록", icon: "📚", color: "#59bdf1", values: ["empty", "done", "done", "empty", "empty", "empty", "empty"] },
];

export const weeklyStatsByCategory: Record<StatsCategoryId, WeeklyStatsPanelData> = {
  health: {
    title: "건강 챙기기",
    dateLabel: "3월 9일 - 3월 15일",
    progress: 88,
    rows: weeklyRowsHealth,
    summary: {
      achieved: 11,
      missed: 0,
      greenball: 2,
    },
  },
  regular: {
    title: "규칙적인 삶",
    dateLabel: "3월 9일 - 3월 15일",
    progress: 84,
    rows: weeklyRowsHealth.slice(0, 4),
    summary: {
      achieved: 7,
      missed: 0,
      greenball: 2,
    },
  },
  growth: {
    title: "꾸준한 성장",
    dateLabel: "3월 9일 - 3월 15일",
    progress: 87,
    rows: weeklyRowsGrowth,
    summary: {
      achieved: 2,
      missed: 0,
      greenball: 2,
    },
  },
};

const greenballCalendar: GreenballWeek[] = [
  {
    label: "1",
    days: [
      { day: 9, dateKey: "2026-03-09", state: "muted" },
      { day: 10, dateKey: "2026-03-10", state: "done" },
      { day: 11, dateKey: "2026-03-11", state: "done" },
      { day: 12, dateKey: "2026-03-12", state: "muted" },
      { day: 13, dateKey: "2026-03-13", state: "muted" },
      { day: 14, dateKey: "2026-03-14", state: "muted" },
      { day: 15, dateKey: "2026-03-15", state: "muted" },
    ],
  },
  {
    label: "2",
    days: [
      { day: 16, dateKey: "2026-03-16", state: "muted" },
      { day: 17, dateKey: "2026-03-17", state: "muted" },
      { day: 18, dateKey: "2026-03-18", state: "muted" },
      { day: 19, dateKey: "2026-03-19", state: "muted" },
      { day: 20, dateKey: "2026-03-20", state: "muted" },
      { day: 21, dateKey: "2026-03-21", state: "muted" },
      { day: 22, dateKey: "2026-03-22", state: "muted" },
    ],
  },
  {
    label: "3",
    days: [
      { day: 23, dateKey: "2026-03-23", state: "muted" },
      { day: 24, dateKey: "2026-03-24", state: "muted" },
      { day: 25, dateKey: "2026-03-25", state: "muted" },
      { day: 26, dateKey: "2026-03-26", state: "muted" },
      { day: 27, dateKey: "2026-03-27", state: "muted" },
      { day: 28, dateKey: "2026-03-28", state: "muted" },
      { day: 29, dateKey: "2026-03-29", state: "muted" },
    ],
  },
  {
    label: "4",
    days: [
      { day: 30, dateKey: "2026-03-30", state: "muted" },
      { day: 31, dateKey: "2026-03-31", state: "muted" },
      { day: 1, dateKey: "2026-04-01", state: "muted" },
      { day: 2, dateKey: "2026-04-02", state: "muted" },
      { day: 3, dateKey: "2026-04-03", state: "muted" },
      { day: 4, dateKey: "2026-04-04", state: "muted" },
      { day: 5, dateKey: "2026-04-05", state: "muted" },
    ],
  },
];

export const greenballStats: GreenballPanelData = {
  title: "초록불",
  dateLabel: "2026년 3월 11일",
  stats: [
    { icon: "✔", label: "루틴 수행", value: "2", unit: "일" },
    { icon: "🟢", label: "초록불", value: "2", unit: "회" },
    { icon: "✍️", label: "일기", value: "0", unit: "일" },
  ],
  weeks: greenballCalendar,
  progress: 50,
};

function buildMonthlyDays(totalDays: number, doneDays: number[]) {
  const days = Array.from({ length: totalDays }, (_, index) => ({
    day: index + 1,
    state: doneDays.includes(index + 1) ? "done" : "muted",
  })) as Array<{ day: number; state: "done" | "muted" }>;

  const weeks: Array<Array<{ day: number; state: "done" | "muted" }>> = [];

  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }

  return weeks;
}

const monthlyCardMeta = [
  { id: "water", title: "아침에 물 한잔", icon: "🥛", tone: "blue" as const },
  { id: "weight", title: "몸무게 기록", icon: "💛", tone: "yellow" as const },
  { id: "squat", title: "🔥 스쿼트 10회 이상", icon: "", tone: "red" as const },
  { id: "veggie", title: "🥗 하루 한 끼 채소 포함", icon: "", tone: "green" as const },
];

function buildEmptyMonthlyPanel(monthKey: string, totalDays: number): MonthlyPanelData {
  return {
    title: "월간",
    monthKey,
    dateLabel: formatMonthLabel(monthKey),
    progress: 0,
    cards: monthlyCardMeta.map((card) => ({
      ...card,
      weeks: buildMonthlyDays(totalDays, []),
      rate: "0%",
      count: "0",
    })),
  };
}

export const monthlyStatsByMonth: Record<string, MonthlyPanelData> = {
  "2026-02": {
    title: "월간",
    monthKey: "2026-02",
    dateLabel: "2026년 2월",
    progress: 79,
    cards: [
      {
        ...monthlyCardMeta[0],
        weeks: buildMonthlyDays(28, [1, 2, 3, 5, 7, 8, 10, 11, 12, 13, 15, 16, 18, 19, 20, 21, 23, 24, 25, 26, 27, 28]),
        rate: "79%",
        count: "22",
      },
      {
        ...monthlyCardMeta[1],
        weeks: buildMonthlyDays(28, [1, 2, 4, 5, 6, 8, 9, 10, 11, 13, 15, 16, 18, 19, 20, 21, 22, 24, 27, 28]),
        rate: "71%",
        count: "20",
      },
      {
        ...monthlyCardMeta[2],
        weeks: buildMonthlyDays(28, [1, 2, 3, 4, 5, 8, 9, 12, 13, 14, 20, 21]),
        rate: "43%",
        count: "12",
      },
      {
        ...monthlyCardMeta[3],
        weeks: buildMonthlyDays(28, [1, 3, 4, 6, 7, 8, 10, 11, 12, 13, 14, 17, 18, 20, 21, 24, 25]),
        rate: "61%",
        count: "17",
      },
    ],
  },
  "2026-03": {
    title: "월간",
    monthKey: "2026-03",
    dateLabel: "2026년 3월",
    progress: 87,
    cards: [
      {
        ...monthlyCardMeta[0],
        weeks: buildMonthlyDays(31, [1, 2, 3, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 29, 30, 31]),
        rate: "90%",
        count: "28",
      },
      {
        ...monthlyCardMeta[1],
        weeks: buildMonthlyDays(31, [1, 2, 3, 4, 6, 7, 8, 10, 11, 12, 14, 16, 18, 19, 20, 21, 22, 23, 24, 25, 26, 28, 30, 31]),
        rate: "77%",
        count: "24",
      },
      {
        ...monthlyCardMeta[2],
        weeks: buildMonthlyDays(31, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 13, 14]),
        rate: "45%",
        count: "14",
      },
      {
        ...monthlyCardMeta[3],
        weeks: buildMonthlyDays(31, [1, 2, 4, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21]),
        rate: "61%",
        count: "19",
      },
    ],
  },
  "2026-04": buildEmptyMonthlyPanel("2026-04", 30),
};

export function getMonthlyStatsPanel(monthKey: string): MonthlyPanelData {
  return monthlyStatsByMonth[monthKey] ?? buildEmptyMonthlyPanel(monthKey, getDaysInMonth(monthKey));
}
