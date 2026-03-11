import { Pressable, Text, View } from "@/tw";

import { StatsPeriod, statsPeriods } from "@/features/stats/model/stats-dummy-data";
import { useAppTheme } from "@/shared/theme/app-theme";

export function StatsPeriodTabs({
  period,
  onChange,
}: {
  period: StatsPeriod;
  onChange: (period: StatsPeriod) => void;
}) {
  const theme = useAppTheme();

  return (
    <View
      className="border-b px-6 pb-0 pt-1"
      style={{ borderColor: theme.border, backgroundColor: theme.headerSurface }}
    >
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
                className={active ? "text-[15px] font-bold" : "text-[15px] font-semibold"}
                style={{ color: active ? theme.heading : theme.textSubtle }}
              >
                {item.label}
              </Text>
              <View
                className="h-1 w-[72px] rounded-full"
                style={{ backgroundColor: active ? theme.heading : "transparent" }}
              />
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
