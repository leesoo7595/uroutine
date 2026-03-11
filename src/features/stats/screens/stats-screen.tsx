import { Stack } from "expo-router";
import { useState } from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ScrollView, Text, View } from "@/tw";

import { GreenballStatsView } from "@/features/stats/components/greenball-stats-view";
import { MonthlyStatsView } from "@/features/stats/components/monthly-stats-view";
import { StatsCategoryChips } from "@/features/stats/components/stats-category-chips";
import { StatsPeriodTabs } from "@/features/stats/components/stats-period-tabs";
import { WeeklyStatsView } from "@/features/stats/components/weekly-stats-view";
import {
  StatsCategoryId,
  StatsPeriod,
  getMonthlyStatsPanel,
  greenballStats,
  monthlyNavigationKeys,
  weeklyStatsByCategory,
} from "@/features/stats/model/stats-dummy-data";
import { useAppTheme } from "@/shared/theme/app-theme";
import { BottomNavigation } from "@/shared/ui/bottom-navigation";

export function StatsScreen() {
  const [period, setPeriod] = useState<StatsPeriod>("weekly");
  const [category, setCategory] = useState<StatsCategoryId>("health");
  const [selectedMonthKey, setSelectedMonthKey] = useState("2026-03");
  const insets = useSafeAreaInsets();
  const monthIndex = monthlyNavigationKeys.indexOf(selectedMonthKey);
  const selectedMonth = getMonthlyStatsPanel(selectedMonthKey);
  const theme = useAppTheme();

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <View className="flex-1" style={{ backgroundColor: theme.page }}>
        <View className="px-6 pb-4" style={{ paddingTop: insets.top + 10, backgroundColor: theme.headerSurface }}>
          <Text selectable className="text-[28px] font-bold" style={{ color: theme.heading }}>
            통계
          </Text>
        </View>

        <StatsPeriodTabs period={period} onChange={setPeriod} />

        <ScrollView
          showsVerticalScrollIndicator={false}
          className="flex-1"
          style={{ backgroundColor: theme.page }}
          contentContainerClassName="px-5 pb-40 pt-7 gap-5"
          contentContainerStyle={{ backgroundColor: theme.page }}
        >
          {period === "monthly" ? (
            <>
              <StatsCategoryChips value={category} onChange={setCategory} />
              <MonthlyStatsView
                data={selectedMonth}
                onPrev={() =>
                  setSelectedMonthKey(monthlyNavigationKeys[Math.max(monthIndex - 1, 0)])
                }
                onNext={() =>
                  setSelectedMonthKey(
                    monthlyNavigationKeys[
                      Math.min(monthIndex + 1, monthlyNavigationKeys.length - 1)
                    ],
                  )
                }
                canGoPrev={monthIndex > 0}
                canGoNext={monthIndex < monthlyNavigationKeys.length - 1}
              />
            </>
          ) : null}

          {period === "weekly" ? (
            <>
              <StatsCategoryChips value={category} onChange={setCategory} />
              <WeeklyStatsView data={weeklyStatsByCategory[category]} />
            </>
          ) : null}

          {period === "greenball" ? (
            <GreenballStatsView data={greenballStats} />
          ) : null}
        </ScrollView>

        <BottomNavigation />
      </View>
    </>
  );
}
