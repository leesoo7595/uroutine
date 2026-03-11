import Stack from "expo-router/stack";

export default function StatsStackLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: "#07090c" },
      }}
    >
      <Stack.Screen name="stats" />
    </Stack>
  );
}
