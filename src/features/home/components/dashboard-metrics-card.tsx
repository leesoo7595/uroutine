import { Text, View } from "@/tw";

import { dashboardMetrics } from "@/entities/routine/model/dummy-routine-data";
import { SurfaceCard } from "@/shared/ui/surface-card";

export function DashboardMetricsCard() {
  return (
    <View className="gap-3">
      {dashboardMetrics.map((metric) => (
        <SurfaceCard key={metric.label} className="gap-1.5">
          <Text selectable className="text-[13px] font-bold text-app-ink-soft">
            {metric.label}
          </Text>
          <Text
            selectable
            className="text-2xl font-extrabold text-app-ink"
            style={{ fontVariant: ["tabular-nums"] }}
          >
            {metric.value}
          </Text>
          <Text selectable className="text-sm leading-5 text-app-ink-soft">
            {metric.caption}
          </Text>
        </SurfaceCard>
      ))}
    </View>
  );
}
