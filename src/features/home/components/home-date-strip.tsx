import { Image } from "expo-image";

import { buildHomeDays, formatHomeMonthLabel } from "@/features/home/model/home-dummy-data";
import { useSelectedDate } from "@/shared/lib/selected-date-context";
import { Pressable, Text, View } from "@/tw";

export function HomeDateStrip() {
  const { selectedDateKey, setSelectedDateKey } = useSelectedDate();
  const homeDays = buildHomeDays(selectedDateKey);
  const monthLabel = formatHomeMonthLabel(selectedDateKey);

  return (
    <View className="gap-4 px-4 pt-1">
      <View className="flex-row items-center justify-between">
        <Pressable className="flex-row items-center gap-2">
          <Text className="text-[22px] font-extrabold text-[#f4f7f2]">{monthLabel}</Text>
          <Image source="sf:chevron.down" style={{ width: 15, height: 15, tintColor: "#f4f7f2" }} />
        </Pressable>

        <View className="flex-row items-center gap-3">
          <View className="rounded-full bg-[#6b440d] px-3 py-1.5">
            <Text className="text-[14px] font-bold text-[#ffb227]">🔥 2</Text>
          </View>
          <Image source="sf:arrow.up.arrow.down" style={{ width: 20, height: 20, tintColor: "#f3f5f5" }} />
          <Image source="sf:ellipsis" style={{ width: 20, height: 20, tintColor: "#f3f5f5" }} />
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
                  ? "h-[82px] w-[50px] items-center justify-between rounded-[18px] bg-[#7a7d84] px-1 pb-1.5 pt-3"
                  : "h-[82px] w-[50px] items-center justify-between px-1 pb-1.5 pt-3"
              }
              style={{ borderCurve: "continuous" }}
            >
              <Text
                className={
                  selectedDateKey === day.dateKey
                    ? "text-[13px] font-semibold text-[#eef1f3]"
                    : "text-[13px] font-medium text-[#7b8189]"
                }
              >
                {day.label}
              </Text>
              <View
                className={day.filled ? "h-[38px] w-[38px] items-center justify-center rounded-full bg-[#1fd87a]" : "h-[38px] w-[38px] items-center justify-center rounded-full bg-[#242830]"}
              >
                <Text
                  className={
                    selectedDateKey === day.dateKey
                      ? "text-[16px] font-bold text-[#f4f7f3]"
                      : day.filled
                        ? "text-[16px] font-bold text-[#102216]"
                        : "text-[16px] font-medium text-[#5c616a]"
                  }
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
