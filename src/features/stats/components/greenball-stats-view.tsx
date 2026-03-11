import { useRouter } from "expo-router";
import { useWindowDimensions } from "react-native";

import { useSelectedDate } from "@/shared/lib/selected-date-context";
import { useAppTheme } from "@/shared/theme/app-theme";
import { Text, View } from "@/tw";
import { Pressable } from "@/tw";

import { GreenballPanelData } from "@/features/stats/model/stats-dummy-data";

const weekdayLabels = ["월", "화", "수", "목", "금", "토", "일"];

const statIconColor: Record<string, string> = {
  "✔": "#464a50",
  "🟢": "#1fd116",
  "✍️": "#f1b94a",
};

export function GreenballStatsView({ data }: { data: GreenballPanelData }) {
  const router = useRouter();
  const { selectedDateKey, setSelectedDateKey } = useSelectedDate();
  const { width } = useWindowDimensions();
  const theme = useAppTheme();
  const contentWidth = width - 40;
  const gridHorizontalInset = 16;
  const gridWidth = contentWidth - gridHorizontalInset * 2;
  const circleSize = Math.max(40, Math.floor((gridWidth - 54) / 7));

  return (
    <View className="gap-0">
      <View className="flex-row items-center justify-center gap-8 px-1">
        <Text selectable className="text-[16px] font-semibold" style={{ color: theme.name === "dark" ? "#d1d4da" : "#666b72" }}>
          ◀
        </Text>
        <Text selectable className="text-[18px] font-bold" style={{ color: theme.name === "dark" ? theme.text : "#35393f" }}>
          {data.dateLabel}
        </Text>
        <Text selectable className="text-[16px] font-semibold" style={{ color: theme.name === "dark" ? "#d1d4da" : "#666b72" }}>
          ▶
        </Text>
      </View>

      <View className="mt-8 border-b px-1 pb-9" style={{ borderColor: theme.name === "dark" ? "#262b32" : theme.border }}>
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
                <Text selectable className="text-[17px] font-bold text-center" style={{ color: theme.heading }}>
                  {item.label}
                </Text>
              </View>

              <View className="mt-5 flex-row items-end justify-center gap-1">
                <Text
                  selectable
                  className="text-[42px] font-bold leading-[44px]"
                  style={{ color: theme.heading, fontVariant: ["tabular-nums"] }}
                >
                  {item.value}
                </Text>
                <Text
                  selectable
                  className="mb-1.5 text-[15px] font-medium"
                  style={{ color: theme.name === "dark" ? "#b2b8bf" : "#57615c" }}
                >
                  {item.unit}
                </Text>
              </View>

              {index < data.stats.length - 1 ? (
                <View className="absolute right-0 top-3 h-[62px] w-px" style={{ backgroundColor: theme.name === "dark" ? "#21262c" : theme.divider }} />
              ) : null}
            </View>
          ))}
        </View>
      </View>

      <View className="border-b px-2 pb-8 pt-10" style={{ borderColor: theme.name === "dark" ? "#262b32" : theme.border }}>
        <View className="mb-10 flex-row items-center justify-between">
          <Text selectable className="text-[17px] font-bold" style={{ color: theme.heading }}>
            월간 신호등 캘린더
          </Text>
          <Text selectable className="text-[17px] font-medium" style={{ color: theme.textMuted }}>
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
              className="text-center text-[15px] font-semibold"
              style={{ color: theme.name === "dark" ? "#b3b8bf" : theme.textMuted, width: circleSize }}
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
                    ? theme.name === "dark"
                      ? "#61d792"
                      : theme.accent
                    : day.state === "done"
                      ? theme.name === "dark"
                        ? "#49c97d"
                        : "#33cc71"
                      : theme.calendarMuted;

                const textColor =
                  isSelected
                    ? "#f4f7f3"
                    : day.state === "muted"
                      ? theme.name === "dark"
                        ? "#b4b9c0"
                        : theme.textMuted
                      : theme.name === "dark"
                        ? "#102116"
                        : "#ffffff";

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

        <View className="mt-12 border-t pt-8" style={{ borderColor: theme.name === "dark" ? "#15191f" : theme.divider }}>
          <Text selectable className="text-[16px] font-medium" style={{ color: theme.heading }}>
            이번 달 초록불 달성률
          </Text>

          <View className="relative mt-8">
            <View className="absolute left-0 right-0 top-[-18px]">
              <View className="flex-row justify-between px-[19%]">
              {["20", "40", "60", "80"].map((tick) => (
                <View key={tick} className="items-center">
                  <View className="h-4 w-px" style={{ backgroundColor: theme.name === "dark" ? "#1a1f25" : theme.divider }} />
                  <Text
                    selectable
                    className="mt-2 text-[12px] font-medium"
                    style={{ color: theme.name === "dark" ? "#7f8590" : "#a3a9af" }}
                  >
                    {tick}
                  </Text>
                </View>
              ))}
              </View>
            </View>

            <View className="h-[22px] rounded-full" style={{ backgroundColor: theme.accentTrack }}>
              <View
                className="h-[22px] rounded-full"
                style={{
                  width: `${data.progress}%`,
                  backgroundColor: theme.name === "dark" ? "#31b96f" : "#5ccc7f",
                }}
              />
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}
