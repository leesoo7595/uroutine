import { Pressable, ScrollView, Text, View } from "@/tw";

import {
  StatsCategoryId,
  statsCategories,
} from "@/features/stats/model/stats-dummy-data";
import {
  getStatsCategoryChipBackground,
  useAppTheme,
} from "@/shared/theme/app-theme";

export function StatsCategoryChips({
  value,
  onChange,
}: {
  value: StatsCategoryId;
  onChange: (value: StatsCategoryId) => void;
}) {
  const theme = useAppTheme();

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
                backgroundColor: getStatsCategoryChipBackground(theme, category.id, active),
              }}
            >
              <Text
                selectable
                className="text-[12px] font-semibold"
                style={{
                  color:
                    theme.name === "dark"
                      ? active
                        ? "#f2f3ef"
                        : "#8d9198"
                      : active
                        ? theme.textMuted
                        : theme.iconMuted,
                }}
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
