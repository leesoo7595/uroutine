import Stack from "expo-router/stack";

import { useAppTheme } from "@/shared/theme/app-theme";

export default function HomeStackLayout() {
  const theme = useAppTheme();

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: theme.page },
      }}
    >
      <Stack.Screen name="index" />
    </Stack>
  );
}
