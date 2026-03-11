import { Text, View } from "@/tw";

import { WeeklyStatsPanelData } from "@/features/stats/model/stats-dummy-data";
import { getWeeklyRowColor, useAppTheme } from "@/shared/theme/app-theme";

const weekdayLabels = ["월", "화", "수", "목", "금", "토", "일"];

export function WeeklyStatsView({ data }: { data: WeeklyStatsPanelData }) {
  const theme = useAppTheme();

  return (
    <View className="gap-3.5">
      <View className="flex-row items-center justify-between px-1">
        <Text selectable className="text-[14px] font-semibold" style={{ color: theme.surfaceMutedAlt }}>
          ◀
        </Text>
        <Text selectable className="text-[17px] font-bold" style={{ color: theme.name === "dark" ? theme.text : "#35393f" }}>
          {data.dateLabel}
        </Text>
        <View className="flex-row items-center gap-4">
          <Text selectable className="text-[14px] font-semibold" style={{ color: theme.surfaceMutedAlt }}>
            ▶
          </Text>
          <Text selectable className="text-[19px] font-medium" style={{ color: theme.name === "dark" ? theme.textMuted : "#a6adb7" }}>
            ⓘ
          </Text>
        </View>
      </View>

      <View
        className="rounded-[22px] border px-4 py-4"
        style={{ borderCurve: "continuous", borderColor: theme.border, backgroundColor: theme.surface }}
      >
        <View className="mb-3 flex-row justify-end gap-2 pr-0.5">
          {weekdayLabels.map((day) => (
            <Text
              key={day}
              selectable
              className="w-6 text-center text-[12px] font-semibold"
              style={{ color: theme.name === "dark" ? theme.textMuted : "#9ba1a8" }}
            >
              {day}
            </Text>
          ))}
        </View>

        <View className="gap-3">
          {data.rows.map((row) => (
            <View key={row.id} className="flex-row items-center justify-between gap-2.5">
              <Text selectable className="flex-1 text-[12px] font-medium leading-[15px]" style={{ color: theme.text }}>
                {row.icon} {row.label}
              </Text>
              <Text selectable className="text-[13px]" style={{ color: theme.name === "dark" ? "#464c54" : "#c8ccd1" }}>
                -
              </Text>
              <View className="flex-row gap-1.5">
                {row.values.map((value, index) => (
                  <View
                    key={`${row.id}-${weekdayLabels[index]}`}
                    className="h-6 w-6 rounded-[8px]"
                    style={{
                      borderCurve: "continuous",
                      backgroundColor:
                        value === "done" ? getWeeklyRowColor(theme, row.id) : theme.weeklyEmpty,
                    }}
                  />
                ))}
              </View>
            </View>
          ))}
        </View>
      </View>

      <View
        className="flex-row rounded-[22px] border px-2 py-3.5"
        style={{ borderCurve: "continuous", borderColor: theme.border, backgroundColor: theme.surface }}
      >
        {[
          { label: "달성", value: data.summary.achieved },
          { label: "쉼", value: data.summary.missed },
          { label: "초록불", value: data.summary.greenball },
        ].map((item, index) => (
          <View key={item.label} className="flex-1 items-center">
            <Text
              selectable
              className="text-[24px] font-bold"
              style={{ color: theme.text, fontVariant: ["tabular-nums"] }}
            >
              {item.value}
            </Text>
            <Text selectable className="mt-1 text-[12px] font-medium" style={{ color: theme.textMuted }}>
              {item.label}
            </Text>
            {index < 2 ? (
              <View className="absolute right-0 top-2 h-[38px] w-px" style={{ backgroundColor: theme.divider }} />
            ) : null}
          </View>
        ))}
      </View>
    </View>
  );
}
