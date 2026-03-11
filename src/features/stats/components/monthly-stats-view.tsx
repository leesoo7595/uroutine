import { Pressable } from "@/tw";
import { useWindowDimensions } from "react-native";

import { Text, View } from "@/tw";

import { MonthlyGridCard, MonthlyPanelData } from "@/features/stats/model/stats-dummy-data";
import { getMonthlyToneMap, useAppTheme } from "@/shared/theme/app-theme";

export function MonthlyStatsView({
  data,
  onPrev,
  onNext,
  canGoPrev,
  canGoNext,
}: {
  data: MonthlyPanelData;
  onPrev: () => void;
  onNext: () => void;
  canGoPrev: boolean;
  canGoNext: boolean;
}) {
  const { width } = useWindowDimensions();
  const theme = useAppTheme();
  const toneMap: Record<MonthlyGridCard["tone"], string> = getMonthlyToneMap(theme);
  const cardWidth = Math.floor((width - 40 - 10) / 2);
  const cellSize = Math.max(19, Math.floor((cardWidth - 28 - 6) / 7));

  return (
    <View className="gap-3.5">
      <View className="flex-row items-center justify-center gap-8 px-1">
        <Pressable onPress={onPrev} disabled={!canGoPrev}>
          <Text
            selectable
            className="text-[14px] font-semibold"
            style={{ color: canGoPrev ? theme.iconMuted : theme.surfaceMutedAlt }}
          >
            ◀
          </Text>
        </Pressable>
        <Text selectable className="text-[17px] font-bold" style={{ color: theme.name === "dark" ? theme.text : "#35393f" }}>
          {data.dateLabel}
        </Text>
        <Pressable onPress={onNext} disabled={!canGoNext}>
          <Text
            selectable
            className="text-[14px] font-semibold"
            style={{ color: canGoNext ? theme.iconMuted : theme.surfaceMutedAlt }}
          >
            ▶
          </Text>
        </Pressable>
      </View>

      <View
        className="rounded-[22px] border px-4 py-4"
        style={{ borderCurve: "continuous", borderColor: theme.border, backgroundColor: theme.surface }}
      >
        <View className="flex-row items-center justify-between">
          <Text selectable className="text-[14px] font-bold" style={{ color: theme.text }}>
            📊 목표 달성률
          </Text>
          <Text
            selectable
            className="text-[16px] font-bold"
            style={{ color: theme.text, fontVariant: ["tabular-nums"] }}
          >
            {data.progress}%
          </Text>
        </View>

        <View className="mt-4 h-2.5 rounded-full" style={{ backgroundColor: theme.progressTrack }}>
          <View
            className="h-2.5 rounded-full"
            style={{ width: `${data.progress}%`, backgroundColor: theme.progressGold }}
          />
        </View>
      </View>

      <View className="flex-row flex-wrap justify-between gap-y-2.5">
        {data.cards.map((card) => (
          <View
            key={card.id}
            className="rounded-[22px] border px-3 py-3.5"
            style={{
              borderCurve: "continuous",
              width: cardWidth,
              borderColor: theme.border,
              backgroundColor: theme.surface,
            }}
          >
            <Text selectable className="text-[12px] font-bold leading-[16px]" style={{ color: theme.text }}>
              {card.icon ? `${card.icon} ` : ""}
              {card.title}
            </Text>

            <View className="mt-3 gap-1">
              {card.weeks.map((week, weekIndex) => (
                <View key={`${card.id}-week-${weekIndex}`} className="flex-row gap-1">
                  {week.map((day) => (
                    <View
                      key={`${card.id}-${day.day}`}
                      className="items-center justify-center rounded-[7px]"
                      style={{
                        width: cellSize,
                        height: cellSize,
                        borderCurve: "continuous",
                        backgroundColor: day.state === "done" ? toneMap[card.tone] : theme.weeklyEmpty,
                      }}
                    >
                      <Text
                        selectable
                        className="text-[9px] font-medium"
                        style={{
                          color:
                            day.state === "done"
                              ? theme.name === "dark"
                                ? "#181d23"
                                : "#f8f9fa"
                              : theme.name === "dark"
                                ? "#161a1f"
                                : theme.textMuted,
                          fontVariant: ["tabular-nums"],
                        }}
                      >
                        {day.day}
                      </Text>
                    </View>
                  ))}
                </View>
              ))}
            </View>

            <View className="mt-3 flex-row items-center justify-between px-1">
              <Text
                selectable
                className="text-[11px] font-semibold"
                style={{ color: theme.name === "dark" ? "#d7d9df" : "#50545a" }}
              >
                ◔ {card.rate}
              </Text>
              <View className="h-5 w-px" style={{ backgroundColor: theme.name === "dark" ? "#30343b" : theme.divider }} />
              <Text
                selectable
                className="text-[11px] font-semibold"
                style={{ color: theme.name === "dark" ? "#d7d9df" : "#50545a" }}
              >
                ✔ {card.count}
              </Text>
            </View>
          </View>
        ))}
      </View>

      <View className="mt-1 gap-2.5">
        <View
          className="flex-row items-center justify-between rounded-full px-6 py-3.5"
          style={{ borderCurve: "continuous", backgroundColor: theme.name === "dark" ? "#2dd173" : "#63c97a" }}
        >
          <Text selectable className="text-[15px] font-bold" style={{ color: theme.name === "dark" ? "#06110b" : "#f7f8fa" }}>
            내 습관 통계 확인하기
          </Text>
          <Text selectable className="text-[22px] font-light" style={{ color: theme.name === "dark" ? "#06110b" : "#f7f8fa" }}>
            ›
          </Text>
        </View>
        <Text
          selectable
          className="text-center text-[12px] font-medium"
          style={{ color: theme.name === "dark" ? "#e1e2e6" : "#4f5358" }}
        >
          구독 후, 지난 달성 현황을 한 눈에 모아봐요
        </Text>
      </View>
    </View>
  );
}
