import { Text, View } from "@/tw";

import { routineScores } from "@/entities/routine/model/dummy-routine-data";
import { RoutineTone } from "@/entities/routine/model/types";
import { SurfaceCard } from "@/shared/ui/surface-card";

const toneMap: Record<RoutineTone, string> = {
  olive: "bg-app-olive-soft",
  peach: "bg-[#ffe6db]",
  gold: "bg-[#fff0c9]",
  sky: "bg-[#e7f0fc]",
  plum: "bg-[#efe6fa]",
  mint: "bg-[#e4f2e9]",
};

export function RoutineScoreList() {
  return (
    <SurfaceCard className="gap-[14px]">
      <View className="gap-1">
        <Text selectable className="text-[13px] font-bold text-app-ink-soft">
          루틴별 성과
        </Text>
        <Text selectable className="text-2xl font-extrabold text-app-ink">
          어떤 루틴이 가장 강한가
        </Text>
      </View>

      <View className="gap-3">
        {routineScores.map((routine, index) => (
          <View
            key={routine.id}
            className={`flex-row items-center gap-3 rounded-[22px] p-[14px] ${toneMap[routine.tone]}`}
            style={{ borderCurve: "continuous" }}
          >
            <View className="h-9 w-9 items-center justify-center rounded-full bg-app-white">
              <Text selectable className="text-base">
                {routine.icon}
              </Text>
            </View>

            <View className="flex-1 gap-1">
              <Text selectable className="text-base font-extrabold text-app-ink">
                {index + 1}. {routine.name}
              </Text>
              <Text selectable className="text-[13px] text-app-ink-soft">
                연속 {routine.streak}일 유지
              </Text>
            </View>

            <Text
              selectable
              className="text-lg font-extrabold text-app-ink"
              style={{ fontVariant: ["tabular-nums"] }}
            >
              {routine.completionRate}%
            </Text>
          </View>
        ))}
      </View>
    </SurfaceCard>
  );
}
