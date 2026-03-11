export type HomeCategoryKey = "health" | "routine" | "growth";
export type HomeModeKey = "basic" | "todo";

export type HomeDay = {
  label: string;
  date: string;
  dateKey: string;
  filled?: boolean;
};

export type HomeBoardRow = {
  index: number;
  lane: string;
  title: string;
  icon: string;
  rightPrimary: string;
  rightSecondary?: string;
  flameCount?: number;
};

export type HomeCategory = {
  key: HomeCategoryKey;
  label: string;
  icon: string;
  chipColor: string;
  rowsByMode: Record<HomeModeKey, HomeBoardRow[]>;
};

const weekdayLabels = ["일", "월", "화", "수", "목", "금", "토"];
const filledDateKeys = new Set(["2026-03-10", "2026-03-11"]);

function formatDateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function parseDateKey(dateKey: string) {
  const [year, month, day] = dateKey.split("-").map(Number);
  return new Date(year, month - 1, day);
}

export function formatHomeMonthLabel(selectedDateKey: string) {
  const date = parseDateKey(selectedDateKey);
  return `${date.getFullYear()}년 ${date.getMonth() + 1}월`;
}

export function buildHomeDays(selectedDateKey: string): HomeDay[] {
  const selectedDate = parseDateKey(selectedDateKey);
  const selectedWeekday = selectedDate.getDay();
  const mondayOffset = selectedWeekday === 0 ? -6 : 1 - selectedWeekday;

  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(selectedDate);
    date.setDate(selectedDate.getDate() + mondayOffset + index);
    const dateKey = formatDateKey(date);

    return {
      label: weekdayLabels[date.getDay()],
      date: String(date.getDate()),
      dateKey,
      filled: filledDateKeys.has(dateKey),
    };
  });
}

export const homeCategories: HomeCategory[] = [
  {
    key: "health",
    label: "건강 챙기기",
    icon: "💪",
    chipColor: "#756005",
    rowsByMode: {
      basic: [
        { index: 1, lane: "일어나자마자", title: "기상 시간 기록", icon: "🌞", rightPrimary: "🌞", rightSecondary: "01:02", flameCount: 2 },
        { index: 2, lane: "일어나자마자", title: "공복에 물 한 잔", icon: "🥛", rightPrimary: "🥛", flameCount: 2 },
        { index: 3, lane: "공복에", title: "몸무게 기록", icon: "💛", rightPrimary: "💛", rightSecondary: "52.8" },
        { index: 4, lane: "", title: "아침 식사", icon: "🍎", rightPrimary: "🍎" },
        { index: 5, lane: "", title: "10분 독서 + 쪽수 기록", icon: "📚", rightPrimary: "📚" },
        { index: 6, lane: "자기 전", title: "하루 마무리 스트레칭", icon: "🧘", rightPrimary: "🧘" },
      ],
      todo: [
        { index: 1, lane: "기상 직후", title: "07:00 전 알람 종료", icon: "⏰", rightPrimary: "⏰" },
        { index: 2, lane: "주방", title: "텀블러 채우기", icon: "🥤", rightPrimary: "🥤" },
        { index: 3, lane: "아침 준비", title: "체중 앱 입력하기", icon: "📱", rightPrimary: "📱" },
        { index: 4, lane: "식탁", title: "과일 한 조각 챙기기", icon: "🍎", rightPrimary: "🍎" },
      ],
    },
  },
  {
    key: "routine",
    label: "규칙적인 삶",
    icon: "🌞",
    chipColor: "#171b23",
    rowsByMode: {
      basic: [
        { index: 1, lane: "일어나자마자", title: "공복에 물 한 잔", icon: "🥛", rightPrimary: "🥛", flameCount: 2 },
        { index: 2, lane: "공복에", title: "몸무게 기록", icon: "💛", rightPrimary: "💛", rightSecondary: "52.8" },
        { index: 3, lane: "", title: "아침 식사", icon: "🍎", rightPrimary: "🍎" },
        { index: 4, lane: "자기 전", title: "하루 마무리 스트레칭", icon: "🧘", rightPrimary: "🧘" },
      ],
      todo: [
        { index: 1, lane: "기상", title: "취침/기상 시간 체크", icon: "🛏️", rightPrimary: "🛏️" },
        { index: 2, lane: "출근 전", title: "아침 루틴 완료 체크", icon: "✅", rightPrimary: "✅" },
        { index: 3, lane: "밤", title: "내일 알람 시간 맞추기", icon: "📅", rightPrimary: "📅" },
      ],
    },
  },
  {
    key: "growth",
    label: "꾸준한 성장",
    icon: "📚",
    chipColor: "#0e3b92",
    rowsByMode: {
      basic: [
        { index: 5, lane: "", title: "10분 독서 + 쪽수 기록", icon: "📚", rightPrimary: "📚" },
      ],
      todo: [
        { index: 1, lane: "오전", title: "오늘 읽을 페이지 정하기", icon: "📖", rightPrimary: "📖" },
        { index: 2, lane: "오후", title: "독서 후 한 줄 메모", icon: "✏️", rightPrimary: "✏️" },
      ],
    },
  },
];
