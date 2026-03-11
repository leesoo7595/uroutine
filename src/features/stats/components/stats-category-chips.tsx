import { Pressable, ScrollView, Text, View } from "@/tw";

import {
  StatsCategoryId,
  statsCategories,
} from "@/features/stats/model/stats-dummy-data";

export function StatsCategoryChips({
  value,
  onChange,
}: {
  value: StatsCategoryId;
  onChange: (value: StatsCategoryId) => void;
}) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
      <View className="flex-row gap-2">
        {statsCategories.map((category) => {
          const active = category.id === value;

          return (
            <Pressable
              key={category.id}
              className="rounded-full px-3.5 py-2"
              onPress={() => onChange(category.id)}
              style={{
                borderCurve: "continuous",
                backgroundColor: active ? category.activeColor : "#292d35",
              }}
            >
              <Text
                selectable
                className={active ? "text-[12px] font-semibold text-[#f2f3ef]" : "text-[12px] font-semibold text-[#8d9198]"}
              >
                {category.icon} {category.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </ScrollView>
  );
}
