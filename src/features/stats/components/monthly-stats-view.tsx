import { Pressable } from "@/tw";
import { useWindowDimensions } from "react-native";

import { Text, View } from "@/tw";

import { MonthlyGridCard, MonthlyPanelData } from "@/features/stats/model/stats-dummy-data";

const toneMap: Record<MonthlyGridCard["tone"], string> = {
  blue: "#90b3ed",
  yellow: "#f3c75f",
  red: "#d63a3e",
  green: "#53c887",
};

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
  const cardWidth = Math.floor((width - 40 - 10) / 2);
  const cellSize = Math.max(19, Math.floor((cardWidth - 28 - 6) / 7));

  return (
    <View className="gap-3.5">
      <View className="flex-row items-center justify-center gap-8 px-1">
        <Pressable onPress={onPrev} disabled={!canGoPrev}>
          <Text selectable className={canGoPrev ? "text-[14px] font-semibold text-[#d1d4da]" : "text-[14px] font-semibold text-[#4f555d]"}>
            ◀
          </Text>
        </Pressable>
        <Text selectable className="text-[17px] font-bold text-[#f4f5f2]">
          {data.dateLabel}
        </Text>
        <Pressable onPress={onNext} disabled={!canGoNext}>
          <Text selectable className={canGoNext ? "text-[14px] font-semibold text-[#d1d4da]" : "text-[14px] font-semibold text-[#4f555d]"}>
            ▶
          </Text>
        </Pressable>
      </View>

      <View className="rounded-[22px] border border-[#2b3139] bg-[#171a20] px-4 py-4" style={{ borderCurve: "continuous" }}>
        <View className="flex-row items-center justify-between">
          <Text selectable className="text-[14px] font-bold text-[#f3f4ef]">
            📊 목표 달성률
          </Text>
          <Text
            selectable
            className="text-[16px] font-bold text-[#f3f4ef]"
            style={{ fontVariant: ["tabular-nums"] }}
          >
            {data.progress}%
          </Text>
        </View>

        <View className="mt-4 h-2.5 rounded-full bg-[#0d0f12]">
          <View
            className="h-2.5 rounded-full bg-[#6a5805]"
            style={{ width: `${data.progress}%` }}
          />
        </View>
      </View>

      <View className="flex-row flex-wrap justify-between gap-y-2.5">
        {data.cards.map((card) => (
          <View
            key={card.id}
            className="rounded-[22px] border border-[#2b3139] bg-[#171a20] px-3 py-3.5"
            style={{ borderCurve: "continuous", width: cardWidth }}
          >
            <Text selectable className="text-[12px] font-bold leading-[16px] text-[#f1f2ef]">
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
                        backgroundColor: day.state === "done" ? toneMap[card.tone] : "#2a2e36",
                      }}
                    >
                      <Text
                        selectable
                        className={day.state === "done" ? "text-[9px] font-medium text-[#181d23]" : "text-[9px] font-medium text-[#161a1f]"}
                        style={{ fontVariant: ["tabular-nums"] }}
                      >
                        {day.day}
                      </Text>
                    </View>
                  ))}
                </View>
              ))}
            </View>

            <View className="mt-3 flex-row items-center justify-between px-1">
              <Text selectable className="text-[11px] font-semibold text-[#d7d9df]">
                ◔ {card.rate}
              </Text>
              <View className="h-5 w-px bg-[#30343b]" />
              <Text selectable className="text-[11px] font-semibold text-[#d7d9df]">
                ✔ {card.count}
              </Text>
            </View>
          </View>
        ))}
      </View>

      <View className="mt-1 gap-2.5">
        <View
          className="flex-row items-center justify-between rounded-full bg-[#2dd173] px-6 py-3.5"
          style={{ borderCurve: "continuous" }}
        >
          <Text selectable className="text-[15px] font-bold text-[#06110b]">
            내 습관 통계 확인하기
          </Text>
          <Text selectable className="text-[22px] font-light text-[#06110b]">
            ›
          </Text>
        </View>
        <Text selectable className="text-center text-[12px] font-medium text-[#e1e2e6]">
          구독 후, 지난 달성 현황을 한 눈에 모아봐요
        </Text>
      </View>
    </View>
  );
}
