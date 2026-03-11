import { Text, View } from "@/tw";

import { weeklyStamps } from "@/entities/routine/model/dummy-routine-data";
import { DayTone } from "@/entities/routine/model/types";
import { SurfaceCard } from "@/shared/ui/surface-card";

const toneMap: Record<DayTone, string> = {
  great: "bg-app-olive",
  steady: "bg-app-gold",
  caution: "bg-app-coral",
};

export function WeeklyStampCard() {
  return (
    <SurfaceCard className="gap-[18px]">
      <View className="gap-1">
        <Text selectable className="text-[13px] font-bold text-app-ink-soft">
          주간 흐름
        </Text>
        <Text selectable className="text-2xl font-extrabold text-app-ink">
          이번 주 루틴 온도
        </Text>
      </View>

      <View className="flex-row justify-between gap-2.5">
        {weeklyStamps.map((stamp) => (
          <View key={stamp.label} className="flex-1 items-center gap-2">
            <View className={`h-[34px] w-[34px] rounded-full ${toneMap[stamp.tone]}`} />
            <Text selectable className="text-xs font-bold text-app-ink-soft">
              {stamp.label}
            </Text>
            <Text
              selectable
              className="text-xs font-bold text-app-ink"
              style={{ fontVariant: ["tabular-nums"] }}
            >
              {stamp.completionRate}%
            </Text>
          </View>
        ))}
      </View>
    </SurfaceCard>
  );
}
