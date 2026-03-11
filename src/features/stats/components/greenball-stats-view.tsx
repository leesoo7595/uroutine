import { useRouter } from "expo-router";
import { useWindowDimensions } from "react-native";

import { useSelectedDate } from "@/shared/lib/selected-date-context";
import { Text, View } from "@/tw";
import { Pressable } from "@/tw";

import { GreenballPanelData } from "@/features/stats/model/stats-dummy-data";

const weekdayLabels = ["월", "화", "수", "목", "금", "토", "일"];

const statIconColor: Record<string, string> = {
  "✔": "#464a50",
  "🟢": "#27d319",
  "✍️": "#f5c754",
};

export function GreenballStatsView({ data }: { data: GreenballPanelData }) {
  const router = useRouter();
  const { selectedDateKey, setSelectedDateKey } = useSelectedDate();
  const { width } = useWindowDimensions();
  const contentWidth = width - 40;
  const gridHorizontalInset = 16;
  const gridWidth = contentWidth - gridHorizontalInset * 2;
  const circleSize = Math.max(40, Math.floor((gridWidth - 54) / 7));

  return (
    <View className="gap-0">
      <View className="flex-row items-center justify-center gap-8 px-1">
        <Text selectable className="text-[16px] font-semibold text-[#d1d4da]">
          ◀
        </Text>
        <Text selectable className="text-[18px] font-bold text-[#f4f5f2]">
          {data.dateLabel}
        </Text>
        <Text selectable className="text-[16px] font-semibold text-[#d1d4da]">
          ▶
        </Text>
      </View>

      <View className="mt-8 border-b border-[#262b32] px-1 pb-9">
        <View className="flex-row">
          {data.stats.map((item, index) => (
            <View key={item.label} className="flex-1 items-center">
              <View className="items-center gap-1.5">
                <Text
                  selectable
                  className="text-[20px] font-semibold"
                  style={{ color: statIconColor[item.icon] ?? "#d3dfd0" }}
                >
                  {item.icon}
                </Text>
                <Text selectable className="text-[17px] font-bold text-[#d3dfd0] text-center">
                  {item.label}
                </Text>
              </View>

              <View className="mt-5 flex-row items-end justify-center gap-1">
                <Text
                  selectable
                  className="text-[42px] font-bold leading-[44px] text-[#dbe8d8]"
                  style={{ fontVariant: ["tabular-nums"] }}
                >
                  {item.value}
                </Text>
                <Text selectable className="mb-1.5 text-[15px] font-medium text-[#b2b8bf]">
                  {item.unit}
                </Text>
              </View>

              {index < data.stats.length - 1 ? (
                <View className="absolute right-0 top-3 h-[62px] w-px bg-[#21262c]" />
              ) : null}
            </View>
          ))}
        </View>
      </View>

      <View className="border-b border-[#262b32] px-2 pb-8 pt-10">
        <View className="mb-10 flex-row items-center justify-between">
          <Text selectable className="text-[17px] font-bold text-[#cfdecb]">
            월간 신호등 캘린더
          </Text>
          <Text selectable className="text-[17px] font-medium text-[#afb4bb]">
            2026년 3월
          </Text>
        </View>

        <View
          className="mb-5 flex-row justify-between"
          style={{ paddingHorizontal: gridHorizontalInset }}
        >
          {weekdayLabels.map((day) => (
            <Text
              key={day}
              selectable
              className="text-center text-[15px] font-semibold text-[#b3b8bf]"
              style={{ width: circleSize }}
            >
              {day}
            </Text>
          ))}
        </View>

        <View className="gap-[18px]">
          {data.weeks.map((week) => (
            <View
              key={week.label}
              className="flex-row justify-between"
              style={{ paddingHorizontal: gridHorizontalInset }}
            >
              {week.days.map((day) => {
                const isSelected = day.dateKey === selectedDateKey;
                const backgroundColor =
                  isSelected
                    ? "#61d792"
                    : day.state === "done"
                      ? "#49c97d"
                      : "#2a2f37";

                const textColor =
                  isSelected
                    ? "#f4f7f3"
                    : day.state === "muted"
                      ? "#b4b9c0"
                      : "#102116";

                return (
                  <Pressable
                    key={`${week.label}-${day.day}`}
                    className="items-center justify-center rounded-full"
                    onPress={() => {
                      setSelectedDateKey(day.dateKey);
                      router.push("/");
                    }}
                    style={{
                      width: circleSize,
                      height: circleSize,
                      borderCurve: "continuous",
                      backgroundColor,
                    }}
                  >
                    <Text
                      selectable
                      className={isSelected ? "text-[15px] font-bold text-center" : "text-[15px] font-medium text-center"}
                      style={{ color: textColor, fontVariant: ["tabular-nums"] }}
                    >
                      {day.day}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          ))}
        </View>

        <View className="mt-12 border-t border-[#15191f] pt-8">
          <Text selectable className="text-[16px] font-medium text-[#d2d8d0]">
            이번 달 초록불 달성률
          </Text>

          <View className="relative mt-8">
            <View className="absolute left-0 right-0 top-[-18px]">
              <View className="flex-row justify-between px-[19%]">
              {["20", "40", "60", "80"].map((tick) => (
                <View key={tick} className="items-center">
                  <View className="h-4 w-px bg-[#1a1f25]" />
                  <Text selectable className="mt-2 text-[12px] font-medium text-[#7f8590]">
                    {tick}
                  </Text>
                </View>
              ))}
              </View>
            </View>

            <View className="h-[22px] rounded-full bg-[#4a4f56]">
              <View
                className="h-[22px] rounded-full bg-[#31b96f]"
                style={{ width: `${data.progress}%` }}
              />
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}
