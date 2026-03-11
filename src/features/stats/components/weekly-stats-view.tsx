import { Text, View } from "@/tw";

import { WeeklyStatsPanelData } from "@/features/stats/model/stats-dummy-data";

const weekdayLabels = ["월", "화", "수", "목", "금", "토", "일"];

export function WeeklyStatsView({ data }: { data: WeeklyStatsPanelData }) {
  return (
    <View className="gap-3.5">
      <View className="flex-row items-center justify-between px-1">
        <Text selectable className="text-[14px] font-semibold text-[#4f555d]">
          ◀
        </Text>
        <Text selectable className="text-[17px] font-bold text-[#f4f5f2]">
          {data.dateLabel}
        </Text>
        <View className="flex-row items-center gap-4">
          <Text selectable className="text-[14px] font-semibold text-[#4f555d]">
            ▶
          </Text>
          <Text selectable className="text-[19px] font-medium text-[#8a9098]">
            ⓘ
          </Text>
        </View>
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

      <View className="rounded-[22px] border border-[#2b3139] bg-[#171a20] px-4 py-4" style={{ borderCurve: "continuous" }}>
        <View className="mb-3 flex-row justify-end gap-2 pr-0.5">
          {weekdayLabels.map((day) => (
            <Text key={day} selectable className="w-6 text-center text-[12px] font-semibold text-[#8a9098]">
              {day}
            </Text>
          ))}
        </View>

        <View className="gap-3">
          {data.rows.map((row) => (
            <View key={row.id} className="flex-row items-center justify-between gap-2.5">
              <Text selectable className="flex-1 text-[12px] font-medium leading-[15px] text-[#f1f3ef]">
                {row.icon} {row.label}
              </Text>
              <Text selectable className="text-[13px] text-[#464c54]">
                -
              </Text>
              <View className="flex-row gap-1.5">
                {row.values.map((value, index) => (
                  <View
                    key={`${row.id}-${weekdayLabels[index]}`}
                    className="h-6 w-6 rounded-[8px]"
                    style={{
                      borderCurve: "continuous",
                      backgroundColor: value === "done" ? row.color : "#2a2e36",
                    }}
                  />
                ))}
              </View>
            </View>
          ))}
        </View>
      </View>

      <View className="flex-row rounded-[22px] border border-[#2b3139] bg-[#171a20] px-2 py-3.5" style={{ borderCurve: "continuous" }}>
        {[
          { label: "달성", value: data.summary.achieved },
          { label: "쉼", value: data.summary.missed },
          { label: "초록불", value: data.summary.greenball },
        ].map((item, index) => (
          <View key={item.label} className="flex-1 items-center">
            <Text
              selectable
              className="text-[24px] font-bold text-[#f0f3ee]"
              style={{ fontVariant: ["tabular-nums"] }}
            >
              {item.value}
            </Text>
            <Text selectable className="mt-1 text-[12px] font-medium text-[#a6acb3]">
              {item.label}
            </Text>
            {index < 2 ? (
              <View className="absolute right-0 top-2 h-[38px] w-px bg-[#2f333b]" />
            ) : null}
          </View>
        ))}
      </View>
    </View>
  );
}
