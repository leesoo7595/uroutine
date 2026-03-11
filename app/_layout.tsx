import "../global.css";

import { StatusBar } from "expo-status-bar";
import { NativeTabs } from "expo-router/unstable-native-tabs";

import { SelectedDateProvider } from "@/shared/lib/selected-date-context";
import { useAppTheme } from "@/shared/theme/app-theme";

export default function RootLayout() {
  const theme = useAppTheme();

  return (
    <SelectedDateProvider>
      <StatusBar style={theme.statusBarStyle} />
      <NativeTabs hidden tintColor={theme.accent} minimizeBehavior="onScrollDown">
        <NativeTabs.Trigger name="(home)">
          <NativeTabs.Trigger.Icon
            sf={{ default: "house", selected: "house.fill" }}
            md="home"
          />
          <NativeTabs.Trigger.Label>홈</NativeTabs.Trigger.Label>
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="(stats)">
          <NativeTabs.Trigger.Icon
            sf={{ default: "chart.bar", selected: "chart.bar.fill" }}
            md="bar_chart"
          />
          <NativeTabs.Trigger.Label>통계</NativeTabs.Trigger.Label>
        </NativeTabs.Trigger>
      </NativeTabs>
    </SelectedDateProvider>
  );
}
