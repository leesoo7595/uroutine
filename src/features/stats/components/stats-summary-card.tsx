import { Text, View } from "@/tw";

import { SurfaceCard } from "@/shared/ui/surface-card";

export function StatsSummaryCard() {
  return (
    <SurfaceCard className="gap-[18px] border-[#c6d8bc] bg-app-olive-soft">
      <View className="gap-1.5">
        <Text selectable className="text-[13px] font-bold text-app-ink-soft">
          3월 누적 성과
        </Text>
        <Text selectable className="text-[30px] font-extrabold text-app-ink">
          84% 완료율
        </Text>
        <Text selectable className="text-[15px] leading-[22px] text-app-ink-soft">
          아침 루틴과 회고 루틴이 전체 성과를 끌어올리고 있어요. 주말 리듬만 보완하면
          더 좋아집니다.
        </Text>
      </View>

      <View className="flex-row gap-3">
        {[
          { label: "성공한 날", value: "21일" },
          { label: "최장 연속", value: "24일" },
          { label: "베스트 시간", value: "07-09시" },
        ].map((item) => (
          <View
            key={item.label}
            className="flex-1 gap-1.5 rounded-[22px] bg-[rgba(255,255,255,0.72)] p-[14px]"
            style={{ borderCurve: "continuous" }}
          >
            <Text selectable className="text-xs font-bold text-app-ink-soft">
              {item.label}
            </Text>
            <Text
              selectable
              className="text-lg font-extrabold text-app-ink"
              style={{ fontVariant: ["tabular-nums"] }}
            >
              {item.value}
            </Text>
          </View>
        ))}
      </View>
    </SurfaceCard>
  );
}
