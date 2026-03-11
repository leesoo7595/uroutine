import Stack from "expo-router/stack";

export default function HomeStackLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: "#07090c" },
      }}
    >
      <Stack.Screen name="index" />
    </Stack>
  );
}
