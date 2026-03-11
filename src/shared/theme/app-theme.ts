import { useColorScheme } from "react-native";

import {
  MonthlyGridCard,
  StatsCategoryId,
  WeeklyMatrixRow,
} from "@/features/stats/model/stats-dummy-data";
import { HomeCategoryKey } from "@/features/home/model/home-dummy-data";

export type AppThemeName = "light" | "dark";

type AppTheme = {
  name: AppThemeName;
  statusBarStyle: "light" | "dark";
  page: string;
  pageAlt: string;
  headerSurface: string;
  surface: string;
  surfaceMuted: string;
  surfaceMutedAlt: string;
  border: string;
  borderStrong: string;
  separator: string;
  text: string;
  textMuted: string;
  textSubtle: string;
  heading: string;
  accent: string;
  accentDeep: string;
  accentSoft: string;
  accentTrack: string;
  darkCapsule: string;
  darkCapsuleText: string;
  iconMuted: string;
  progressGold: string;
  progressTrack: string;
  flameBg: string;
  flameText: string;
  weeklyEmpty: string;
  calendarMuted: string;
  divider: string;
  bottomBar: string;
  bottomIcon: string;
  membership: string;
  homeChipInactive: string;
  statsChipInactive: string;
  primaryTitle: string;
};

export const lightTheme: AppTheme = {
  name: "light",
  statusBarStyle: "dark",
  page: "#f3f4f1",
  pageAlt: "#eef0ec",
  headerSurface: "#f7f8f5",
  surface: "#fafbf8",
  surfaceMuted: "#eceeeb",
  surfaceMutedAlt: "#e3e6e2",
  border: "#daddd8",
  borderStrong: "#cfd4ce",
  separator: "#e2e5e0",
  text: "#171a1f",
  textMuted: "#7d848c",
  textSubtle: "#c1c6cb",
  heading: "#35533a",
  accent: "#28cf71",
  accentDeep: "#355a3c",
  accentSoft: "#b7dbc1",
  accentTrack: "#cfd3d7",
  darkCapsule: "#6e737b",
  darkCapsuleText: "#f7f8fa",
  iconMuted: "#b5bac0",
  progressGold: "#ecd97f",
  progressTrack: "#dbdee2",
  flameBg: "#f4e6d6",
  flameText: "#ff9200",
  weeklyEmpty: "#e1e3e5",
  calendarMuted: "#dfe2de",
  divider: "#e0e3de",
  bottomBar: "#f7f8f5",
  bottomIcon: "#b5bac0",
  membership: "#27d4c4",
  homeChipInactive: "#eef0ec",
  statsChipInactive: "#eef0ec",
  primaryTitle: "#35533a",
};

export const darkTheme: AppTheme = {
  name: "dark",
  statusBarStyle: "light",
  page: "#07090c",
  pageAlt: "#0f1217",
  headerSurface: "#171a20",
  surface: "#171a20",
  surfaceMuted: "#242830",
  surfaceMutedAlt: "#4f555d",
  border: "#2b3139",
  borderStrong: "#384048",
  separator: "#262b32",
  text: "#f4f7f2",
  textMuted: "#8a9098",
  textSubtle: "#50545b",
  heading: "#cddbc9",
  accent: "#1fd87a",
  accentDeep: "#10311a",
  accentSoft: "#36d48b",
  accentTrack: "#4a4f56",
  darkCapsule: "#7a7d84",
  darkCapsuleText: "#eef1f3",
  iconMuted: "#d1d4da",
  progressGold: "#6a5805",
  progressTrack: "#0d0f12",
  flameBg: "#4d0d0b",
  flameText: "#ff9d1d",
  weeklyEmpty: "#2a2e36",
  calendarMuted: "#2a2f37",
  divider: "#2f333b",
  bottomBar: "#151920",
  bottomIcon: "#8a9099",
  membership: "#2de0c5",
  homeChipInactive: "#0f1217",
  statsChipInactive: "#292d35",
  primaryTitle: "#f4f7f2",
};

const lightMonthlyTones: Record<MonthlyGridCard["tone"], string> = {
  blue: "#94b2e5",
  yellow: "#efcd7c",
  red: "#ee9f9f",
  green: "#9adcb2",
};

const darkMonthlyTones: Record<MonthlyGridCard["tone"], string> = {
  blue: "#90b3ed",
  yellow: "#f3c75f",
  red: "#d63a3e",
  green: "#53c887",
};

const lightWeeklyRowColors: Record<WeeklyMatrixRow["id"], string> = {
  wake: "#94b2e5",
  water: "#efcd7c",
  weight: "#ef8686",
  apple: "#6bd59a",
  reading: "#7cc6e8",
  stretch: "#79c7dc",
};

const darkWeeklyRowColors: Record<WeeklyMatrixRow["id"], string> = {
  wake: "#8eb4ff",
  water: "#f3c658",
  weight: "#fa5353",
  apple: "#4fe08f",
  reading: "#59bdf1",
  stretch: "#79d0df",
};

const darkStatsChipColors: Record<StatsCategoryId, string> = {
  health: "#6b5608",
  regular: "#343b45",
  growth: "#123f90",
};

const darkHomeChipColors: Record<HomeCategoryKey, string> = {
  health: "#756005",
  routine: "#171b23",
  growth: "#0e3b92",
};

export function useAppTheme() {
  const colorScheme = useColorScheme();

  return colorScheme === "dark" ? darkTheme : lightTheme;
}

export function getMonthlyToneMap(theme: AppTheme) {
  return theme.name === "dark" ? darkMonthlyTones : lightMonthlyTones;
}

export function getWeeklyRowColor(
  theme: AppTheme,
  rowId: WeeklyMatrixRow["id"],
) {
  const colors =
    theme.name === "dark" ? darkWeeklyRowColors : lightWeeklyRowColors;

  return colors[rowId] ?? lightWeeklyRowColors.reading;
}

export function getStatsCategoryChipBackground(
  theme: AppTheme,
  categoryId: StatsCategoryId,
  active: boolean,
) {
  if (!active) {
    return theme.statsChipInactive;
  }

  return theme.name === "dark"
    ? darkStatsChipColors[categoryId]
    : theme.surfaceMuted;
}

export function getHomeCategoryChipBackground(
  theme: AppTheme,
  categoryId: HomeCategoryKey,
  active: boolean,
) {
  if (!active) {
    return theme.homeChipInactive;
  }

  return theme.name === "dark"
    ? darkHomeChipColors[categoryId]
    : theme.surfaceMuted;
}
