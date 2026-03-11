import { Text, View } from "@/tw";

import { SurfaceCard } from "@/shared/ui/surface-card";

export function HomeHeroCard() {
  return (
    <SurfaceCard className="gap-[18px] border-[#f2c1ac] bg-app-peach">
      <View className="gap-2">
        <Text selectable className="text-sm font-semibold text-app-ink-soft">
          3월 10일 화요일
        </Text>
        <Text selectable className="text-[30px] font-extrabold text-app-ink">
          오늘도 천천히, 하지만 꾸준히
        </Text>
        <Text selectable className="text-[15px] leading-[22px] text-app-ink-soft">
          아침 루틴이 안정적으로 자리 잡고 있어요. 지금 흐름이면 이번 주 목표 달성
          확률이 높습니다.
        </Text>
      </View>

      <View className="flex-row flex-wrap gap-2.5">
        {["아침 리듬", "집중 루틴", "자기 전 회고"].map((tag) => (
          <View
            key={tag}
            className="rounded-full bg-[rgba(255,255,255,0.7)] px-3.5 py-[9px]"
            style={{ borderCurve: "continuous" }}
          >
            <Text selectable className="text-[13px] font-bold text-app-ink">
              {tag}
            </Text>
          </View>
        ))}
      </View>
    </SurfaceCard>
  );
}
