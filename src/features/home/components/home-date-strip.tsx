import { Image } from "expo-image";

import { buildHomeDays, formatHomeMonthLabel } from "@/features/home/model/home-dummy-data";
import { useSelectedDate } from "@/shared/lib/selected-date-context";
import { useAppTheme } from "@/shared/theme/app-theme";
import { Pressable, Text, View } from "@/tw";

export function HomeDateStrip() {
  const { selectedDateKey, setSelectedDateKey } = useSelectedDate();
  const homeDays = buildHomeDays(selectedDateKey);
  const monthLabel = formatHomeMonthLabel(selectedDateKey);
  const theme = useAppTheme();

  return (
    <View className="gap-4 px-4 pt-1">
      <View className="flex-row items-center justify-between">
        <Pressable className="flex-row items-center gap-2">
          <Text className="text-[22px] font-extrabold" style={{ color: theme.primaryTitle }}>
            {monthLabel}
          </Text>
          <Image source="sf:chevron.down" style={{ width: 15, height: 15, tintColor: theme.primaryTitle }} />
        </Pressable>

        <View className="flex-row items-center gap-3">
          <View className="rounded-full px-3 py-1.5" style={{ backgroundColor: theme.flameBg }}>
            <Text className="text-[14px] font-bold" style={{ color: theme.flameText }}>
              🔥 2
            </Text>
          </View>
          <Image source="sf:arrow.up.arrow.down" style={{ width: 20, height: 20, tintColor: theme.primaryTitle }} />
          <Image source="sf:ellipsis" style={{ width: 20, height: 20, tintColor: theme.primaryTitle }} />
        </View>
      </View>

      <View className="flex-row items-start justify-between">
        {homeDays.map((day) => (
          <Pressable
            key={day.dateKey}
            className="h-[82px] w-[50px] items-center"
            onPress={() => setSelectedDateKey(day.dateKey)}
          >
            <View
              className={
                selectedDateKey === day.dateKey
                  ? "h-[82px] w-[50px] items-center justify-between rounded-[18px] px-1 pb-1.5 pt-3"
                  : "h-[82px] w-[50px] items-center justify-between px-1 pb-1.5 pt-3"
              }
              style={{
                borderCurve: "continuous",
                backgroundColor:
                  selectedDateKey === day.dateKey ? theme.darkCapsule : "transparent",
              }}
            >
              <Text
                className={
                  selectedDateKey === day.dateKey
                    ? "text-[13px] font-semibold"
                    : "text-[13px] font-medium"
                }
                style={{
                  color:
                    selectedDateKey === day.dateKey
                      ? theme.darkCapsuleText
                      : theme.name === "dark"
                        ? "#7b8189"
                        : theme.iconMuted,
                }}
              >
                {day.label}
              </Text>
              <View
                className="h-[38px] w-[38px] items-center justify-center rounded-full"
                style={{
                  backgroundColor: day.filled ? theme.accent : theme.surfaceMuted,
                }}
              >
                <Text
                  className={
                    selectedDateKey === day.dateKey
                      ? "text-[16px] font-bold"
                      : day.filled
                        ? "text-[16px] font-bold"
                        : "text-[16px] font-medium"
                  }
                  style={{
                    color:
                      selectedDateKey === day.dateKey
                        ? theme.darkCapsuleText
                        : day.filled
                          ? theme.name === "dark"
                            ? "#102216"
                            : "#f7f8fa"
                          : theme.name === "dark"
                            ? "#5c616a"
                            : theme.textMuted,
                  }}
                >
                  {day.date}
                </Text>
              </View>
            </View>
          </Pressable>
        ))}
      </View>
    </View>
  );
}
