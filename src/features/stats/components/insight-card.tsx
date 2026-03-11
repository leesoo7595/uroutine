import { Text, View } from "@/tw";

import { SurfaceCard } from "@/shared/ui/surface-card";

export function InsightCard() {
  return (
    <SurfaceCard className="gap-3">
      <View className="gap-1">
        <Text selectable className="text-[13px] font-bold text-app-ink-soft">
          인사이트
        </Text>
        <Text selectable className="text-2xl font-extrabold text-app-ink">
          주말 리듬만 다듬으면 완성도 상승
        </Text>
      </View>

      <Text selectable className="text-[15px] leading-[23px] text-app-ink-soft">
        토요일과 일요일의 완료율이 평일보다 평균 24% 낮습니다. 아침 루틴 시간을 30분
        늦추고, 회고 루틴을 체크리스트형으로 바꾸면 주간 편차를 줄이기 좋습니다.
      </Text>

      <View
        className="gap-2 rounded-[20px] bg-app-surface-alt p-[14px]"
        style={{ borderCurve: "continuous" }}
      >
        <Text selectable className="text-[13px] font-bold text-app-ink">
          추천 액션
        </Text>
        <Text selectable className="text-sm leading-[21px] text-app-ink-soft">
          주말용 루틴 세트를 별도로 두고, 목표 수를 7개에서 4개로 줄여서 성공 체감을
          먼저 확보하세요.
        </Text>
      </View>
    </SurfaceCard>
  );
}
