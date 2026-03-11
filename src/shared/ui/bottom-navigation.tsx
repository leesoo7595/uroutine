import { usePathname, useRouter } from "expo-router";
import { Image } from "expo-image";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useAppTheme } from "@/shared/theme/app-theme";
import { Pressable, Text, View } from "@/tw";

const items = [
  { key: "home", label: "홈", icon: "house.fill", href: "/" },
  { key: "stats", label: "통계", icon: "chart.bar.fill", href: "/stats" },
  { key: "recommend", label: "추천", icon: "magnifyingglass", href: null },
  { key: "social", label: "소셜", icon: "person.2.fill", href: null },
  { key: "membership", label: "멤버십", icon: null, href: null },
  { key: "profile", label: "내정보", icon: "person.fill", href: null },
] as const;

export function BottomNavigation() {
  const router = useRouter();
  const pathname = usePathname();
  const insets = useSafeAreaInsets();
  const theme = useAppTheme();

  return (
    <View
      className="absolute inset-x-0 bottom-0 border-t"
      style={{ paddingBottom: Math.max(insets.bottom, 10), borderColor: theme.border, backgroundColor: theme.bottomBar }}
    >
      <View className="flex-row items-start justify-between px-2.5 pt-2">
        {items.map((item) => {
          const isActive =
            item.key === "home"
              ? pathname === "/"
              : item.key === "stats"
                ? pathname === "/stats"
                : false;

          if (item.key === "membership") {
            return (
              <View key={item.key} className="w-[54px] items-center gap-1">
                <View className="rounded-[10px] px-2.5 py-1" style={{ backgroundColor: theme.membership }}>
                  <Text className="text-[13px] font-black text-[#f7f8fa]">PRO</Text>
                </View>
                <Text
                  className="text-[12px] font-semibold"
                  style={{ color: isActive ? theme.accent : theme.bottomIcon }}
                >
                  멤버십
                </Text>
              </View>
            );
          }

          return (
            <Pressable
              key={item.key}
              onPress={() => {
                if (item.href) {
                  router.push(item.href);
                }
              }}
              className="w-[54px] items-center gap-1"
            >
              <View className="relative">
                <Image
                  source={`sf:${item.icon}`}
                  style={{
                    width: 22,
                    height: 22,
                    tintColor: isActive ? theme.accent : theme.bottomIcon,
                  }}
                />
                {item.key === "stats" && pathname === "/" ? (
                  <View className="absolute -right-1 top-0 h-2.5 w-2.5 rounded-full bg-[#d92929]" />
                ) : null}
              </View>
              <Text
                className="text-[12px] font-semibold"
                style={{ color: isActive ? theme.accent : theme.bottomIcon }}
              >
                {item.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
