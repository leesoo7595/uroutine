import { Link, Stack } from "expo-router";
import { Text, View } from "@/tw";

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: "찾을 수 없음" }} />
      <View className="flex-1 items-center justify-center gap-3 bg-app-bg px-6">
        <Text selectable className="text-2xl font-bold text-app-ink">
          페이지를 찾을 수 없어요
        </Text>
        <Link href="/" style={{ color: "#6e8b64", fontSize: 16, fontWeight: "600" }}>
          홈으로 돌아가기
        </Link>
      </View>
    </>
  );
}
