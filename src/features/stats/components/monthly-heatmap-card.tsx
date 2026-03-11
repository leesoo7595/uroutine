import { useWindowDimensions } from "react-native";
import { Text, View } from "@/tw";

import { monthlyHeatmap } from "@/entities/routine/model/dummy-routine-data";
import { SurfaceCard } from "@/shared/ui/surface-card";

const intensityMap = {
  0: "bg-app-surface-alt",
  1: "bg-[#f3e4b8]",
  2: "bg-[#cdddbe]",
  3: "bg-app-olive",
} as const;

export function MonthlyHeatmapCard() {
  const { width } = useWindowDimensions();
  const cellSize = Math.max(Math.floor((width - 92) / 7), 34);

  return (
    <SurfaceCard className="gap-[18px]">
      <View className="gap-1">
        <Text selectable className="text-[13px] font-bold text-app-ink-soft">
          월간 흔적
        </Text>
        <Text selectable className="text-2xl font-extrabold text-app-ink">
          3월 루틴 히트맵
        </Text>
      </View>

      <View className="flex-row flex-wrap gap-2">
        {monthlyHeatmap.map((cell) => (
          <View
            key={cell.id}
            className={`items-center justify-center rounded-[14px] ${intensityMap[cell.intensity]}`}
            style={{ width: cellSize, height: cellSize, borderCurve: "continuous" }}
          >
            <Text
              selectable
              className={
                cell.intensity >= 2
                  ? "text-xs font-bold text-app-white"
                  : "text-xs font-bold text-app-ink-soft"
              }
              style={{ fontVariant: ["tabular-nums"] }}
            >
              {cell.label}
            </Text>
          </View>
        ))}
      </View>
    </SurfaceCard>
  );
}
