import { Image } from "expo-image";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { HomeDateStrip } from "@/features/home/components/home-date-strip";
import { HomeRoutineBoard } from "@/features/home/components/home-routine-board";
import { BottomNavigation } from "@/shared/ui/bottom-navigation";
import { ScrollView, View } from "@/tw";

export function HomeScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View className="flex-1 bg-[#07090c]">
      <ScrollView
        showsVerticalScrollIndicator={false}
        className="flex-1 bg-[#07090c]"
        contentContainerStyle={{ paddingTop: insets.top + 6, paddingBottom: 160 }}
      >
        <HomeDateStrip />
        <HomeRoutineBoard />
      </ScrollView>

      <View
        className="absolute items-center justify-center rounded-full bg-[#1fd87a]"
        style={{
          right: 18,
          bottom: Math.max(insets.bottom + 84, 96),
          width: 64,
          height: 64,
          boxShadow: "0 10px 24px rgba(31, 216, 122, 0.22)",
        }}
      >
        <Image source="sf:plus" style={{ width: 22, height: 22, tintColor: "#10311a" }} />
      </View>

      <BottomNavigation />
    </View>
  );
}
