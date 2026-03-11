import { useWindowDimensions } from "react-native";
import { Text, View } from "@/tw";

import { weeklyCompletion } from "@/entities/routine/model/dummy-routine-data";
import { SurfaceCard } from "@/shared/ui/surface-card";

export function WeeklyBarChart() {
  const { width } = useWindowDimensions();
  const chartWidth = Math.max(width - 100, 220);
  const barWidth = Math.max((chartWidth - 36) / weeklyCompletion.length, 24);

  return (
    <SurfaceCard className="gap-[18px]">
      <View className="gap-1">
        <Text selectable className="text-[13px] font-bold text-app-ink-soft">
          주간 리듬
        </Text>
        <Text selectable className="text-2xl font-extrabold text-app-ink">
          최근 7일 완료율
        </Text>
      </View>

      <View className="h-[182px] flex-row items-end justify-between gap-1.5">
        {weeklyCompletion.map((item) => (
          <View key={item.label} className="items-center gap-2.5" style={{ width: barWidth }}>
            <Text
              selectable
              className="text-xs font-bold text-app-ink"
              style={{ fontVariant: ["tabular-nums"] }}
            >
              {item.value}
            </Text>
            <View
              className="h-[124px] justify-end overflow-hidden rounded-full bg-app-surface-alt"
              style={{ width: barWidth, borderCurve: "continuous" }}
            >
              <View
                style={{
                  height: `${item.value}%`,
                  borderRadius: 999,
                  backgroundColor:
                    item.value >= 85 ? "#6e8b64" : item.value >= 70 ? "#efc66d" : "#eb8e7d",
                }}
              />
            </View>
            <Text selectable className="text-xs font-bold text-app-ink-soft">
              {item.label}
            </Text>
          </View>
        ))}
      </View>
    </SurfaceCard>
  );
}
