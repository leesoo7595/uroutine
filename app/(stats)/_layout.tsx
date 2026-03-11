import Stack from "expo-router/stack";

import { useAppTheme } from "@/shared/theme/app-theme";

export default function StatsStackLayout() {
  const theme = useAppTheme();

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: theme.page },
      }}
    >
      <Stack.Screen name="stats" />
    </Stack>
  );
}
