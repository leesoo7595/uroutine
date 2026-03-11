import { Image } from "expo-image";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { HomeDateStrip } from "@/features/home/components/home-date-strip";
import { HomeRoutineBoard } from "@/features/home/components/home-routine-board";
import { useAppTheme } from "@/shared/theme/app-theme";
import { BottomNavigation } from "@/shared/ui/bottom-navigation";
import { ScrollView, View } from "@/tw";

export function HomeScreen() {
  const insets = useSafeAreaInsets();
  const theme = useAppTheme();

  return (
    <View className="flex-1" style={{ backgroundColor: theme.page }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        className="flex-1"
        style={{ backgroundColor: theme.page }}
        contentContainerStyle={{ paddingTop: insets.top + 6, paddingBottom: 160 }}
      >
        <HomeDateStrip />
        <HomeRoutineBoard />
      </ScrollView>

      <View
        className="absolute items-center justify-center rounded-full"
        style={{
          right: 18,
          bottom: Math.max(insets.bottom + 84, 96),
          width: 64,
          height: 64,
          backgroundColor: theme.accent,
          boxShadow:
            theme.name === "dark"
              ? "0 10px 24px rgba(31, 216, 122, 0.22)"
              : "0 10px 24px rgba(40, 207, 113, 0.24)",
        }}
      >
        <Image
          source="sf:plus"
          style={{ width: 22, height: 22, tintColor: theme.name === "dark" ? theme.accentDeep : "#11411e" }}
        />
      </View>

      <BottomNavigation />
    </View>
  );
}
