import { Text, View } from "@/tw";

import { todayRoutines } from "@/entities/routine/model/dummy-routine-data";
import { RoutineItem, RoutineTone } from "@/entities/routine/model/types";
import { SurfaceCard } from "@/shared/ui/surface-card";

const toneMap: Record<RoutineTone, { card: string; strong: string }> = {
  olive: { card: "bg-app-olive-soft", strong: "text-app-olive" },
  peach: { card: "bg-[#ffe6db]", strong: "text-app-peach-deep" },
  gold: { card: "bg-[#fff0c9]", strong: "text-app-gold" },
  sky: { card: "bg-[#e7f0fc]", strong: "text-[#7ea7d8]" },
  plum: { card: "bg-[#efe6fa]", strong: "text-[#9c83c3]" },
  mint: { card: "bg-[#e4f2e9]", strong: "text-[#7eb08f]" },
};

const statusLabel: Record<RoutineItem["status"], string> = {
  done: "완료",
  current: "진행 중",
  upcoming: "예정",
};

export function RoutineTimeline() {
  return (
    <SurfaceCard className="gap-[18px]">
      <View className="gap-1">
        <Text selectable className="text-[13px] font-bold text-app-ink-soft">
          오늘 루틴
        </Text>
        <Text selectable className="text-2xl font-extrabold text-app-ink">
          시간 순서대로 한눈에 보기
        </Text>
      </View>

      <View className="gap-[14px]">
        {todayRoutines.map((routine) => {
          const tone = toneMap[routine.tone];

          return (
            <View key={routine.id} className="flex-row gap-[14px]">
              <View className="w-[50px] pt-1.5">
                <Text
                  selectable
                  className="text-[15px] font-bold text-app-ink"
                  style={{ fontVariant: ["tabular-nums"] }}
                >
                  {routine.time}
                </Text>
              </View>

              <View className="w-0.5 self-stretch rounded-full bg-app-line" />

              <View className="flex-1">
                <View
                  className={`gap-2.5 rounded-[24px] p-4 ${tone.card}`}
                  style={{ borderCurve: "continuous" }}
                >
                  <View className="flex-row items-center justify-between gap-3">
                    <View className="flex-1 gap-1">
                      <Text selectable className={`text-xs font-bold ${tone.strong}`}>
                        {routine.category}
                      </Text>
                      <Text selectable className="text-lg font-extrabold text-app-ink">
                        {routine.title}
                      </Text>
                    </View>
                    <View className="h-[42px] w-[42px] items-center justify-center rounded-full bg-app-white">
                      <Text selectable className="text-lg">
                        {routine.icon}
                      </Text>
                    </View>
                  </View>

                  <Text selectable className="text-sm leading-5 text-app-ink-soft">
                    {routine.description}
                  </Text>

                  <View
                    className="self-start rounded-full bg-[rgba(255,255,255,0.85)] px-3 py-[7px]"
                    style={{ borderCurve: "continuous" }}
                  >
                    <Text selectable className="text-xs font-bold text-app-ink">
                      {statusLabel[routine.status]}
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          );
        })}
      </View>
    </SurfaceCard>
  );
}
