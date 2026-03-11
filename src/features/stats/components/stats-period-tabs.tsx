import { Pressable, Text, View } from "@/tw";

import { StatsPeriod, statsPeriods } from "@/features/stats/model/stats-dummy-data";

export function StatsPeriodTabs({
  period,
  onChange,
}: {
  period: StatsPeriod;
  onChange: (period: StatsPeriod) => void;
}) {
  return (
    <View className="border-b border-[#2a2e35] bg-[#171a20] px-6 pb-0 pt-1">
      <View className="flex-row items-center justify-between">
        {statsPeriods.map((item) => {
          const active = item.id === period;

          return (
            <Pressable
              key={item.id}
              className="items-center gap-1 py-2.5"
              onPress={() => onChange(item.id)}
            >
              <Text
                selectable
                className={active ? "text-[15px] font-bold text-[#d7e5d4]" : "text-[15px] font-semibold text-[#50545b]"}
              >
                {item.label}
              </Text>
              <View
                className={active ? "h-1 w-[72px] rounded-full bg-[#b7cfbb]" : "h-1 w-[72px] bg-transparent"}
              />
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
