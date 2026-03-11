import { useState } from "react";
import { Image } from "expo-image";
import { useWindowDimensions } from "react-native";

import {
  HomeCategoryKey,
  HomeModeKey,
  homeCategories,
} from "@/features/home/model/home-dummy-data";
import {
  getHomeCategoryChipBackground,
  useAppTheme,
} from "@/shared/theme/app-theme";
import { Pressable, ScrollView, Text, View } from "@/tw";

export function HomeRoutineBoard() {
  const [selectedCategory, setSelectedCategory] = useState<HomeCategoryKey>("health");
  const [selectedMode, setSelectedMode] = useState<HomeModeKey>("basic");
  const { width } = useWindowDimensions();
  const theme = useAppTheme();

  const category = homeCategories.find((item) => item.key === selectedCategory) ?? homeCategories[0];
  const rows = category.rowsByMode[selectedMode];
  const contentWidth = width - 42;
  const numberWidth = 24;
  const laneWidth = Math.max(66, Math.floor(contentWidth * 0.19));
  const rightWidth = Math.max(62, Math.floor(contentWidth * 0.16));
  const middleWidth = Math.max(120, contentWidth - numberWidth - laneWidth - rightWidth - 8);
  const rowHeight = rows.length > 4 ? 54 : 60;

  return (
    <View
      className="mx-4 mt-3 rounded-t-[30px] pb-5"
      style={{ backgroundColor: theme.surface, borderTopWidth: 1, borderColor: theme.border }}
    >
      <View className="flex-row items-center px-4 pt-4">
        <Image source="sf:line.3.horizontal" style={{ width: 20, height: 20, tintColor: theme.heading }} />
        <View className="ml-4 flex-row gap-7">
          <Pressable onPress={() => setSelectedMode("basic")} className="items-center gap-1">
            <Text
              className="text-[16px] font-bold"
              style={{ color: selectedMode === "basic" ? theme.heading : theme.textMuted }}
            >
              기본 모드
            </Text>
            <View
              className="h-0.5 w-[64px] rounded-full"
              style={{ backgroundColor: selectedMode === "basic" ? theme.heading : "transparent" }}
            />
          </Pressable>
          <Pressable onPress={() => setSelectedMode("todo")} className="items-center gap-1">
            <Text
              className="text-[16px] font-bold"
              style={{ color: selectedMode === "todo" ? theme.heading : theme.textMuted }}
            >
              투두
            </Text>
            <View
              className="h-0.5 w-[40px] rounded-full"
              style={{ backgroundColor: selectedMode === "todo" ? theme.heading : "transparent" }}
            />
          </Pressable>
        </View>
      </View>

      <View className="mt-3 flex-row items-center gap-2 px-4" style={{ paddingRight: 16 }}>
        <View className="rounded-full px-4 py-2.5" style={{ backgroundColor: theme.darkCapsule }}>
          <Text className="text-[15px] font-bold" style={{ color: theme.darkCapsuleText }}>
            하루 ⌄
          </Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="flex-1"
          contentContainerStyle={{ gap: 8, paddingRight: 8 }}
        >
          {homeCategories.map((item) => {
            const isSelected = item.key === selectedCategory;

            return (
              <Pressable
                key={item.key}
                onPress={() => setSelectedCategory(item.key)}
                className="rounded-full px-3.5 py-2.5"
                style={{
                  backgroundColor: getHomeCategoryChipBackground(theme, item.key, isSelected),
                }}
              >
                <Text
                  className="text-[12px] font-bold"
                  style={{
                    color:
                      theme.name === "dark"
                        ? isSelected
                          ? "#f7f9fb"
                          : "#7e838c"
                        : isSelected
                          ? theme.textMuted
                          : theme.iconMuted,
                  }}
                >
                  {item.icon} {item.label}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <View
          className="h-[44px] w-[44px] items-center justify-center rounded-[10px] border"
          style={{ borderColor: theme.borderStrong, backgroundColor: theme.surface }}
        >
          <Image
            source="sf:list.bullet.rectangle"
            style={{ width: 18, height: 18, tintColor: theme.name === "dark" ? "#f5f5f7" : "#52575e" }}
          />
        </View>
      </View>

      <View className="mt-4 flex-row px-4">
        <View style={{ width: numberWidth }}>
          {rows.map((row, index) => (
            <View
              key={`${row.index}-index`}
              className="items-center justify-center"
              style={{
                height: rowHeight,
              }}
            >
              <Text className="text-[11px]" style={{ color: theme.heading }}>
                {row.index}
              </Text>
            </View>
          ))}
        </View>

        <View
          className="overflow-hidden rounded-l-[8px] border border-r-0"
          style={{ width: laneWidth, borderColor: theme.borderStrong }}
        >
          {rows.map((row, index) => (
            <View
              key={`${row.index}-lane`}
              className="justify-center px-2.5"
              style={{
                height: rowHeight,
                borderBottomWidth: index === rows.length - 1 ? 0 : 1,
                borderBottomColor: theme.borderStrong,
              }}
            >
              <Text
                className="text-[12px] leading-[15px]"
                style={{ color: theme.name === "dark" ? "#eef0f4" : "#4f5359" }}
              >
                {row.lane || " "}
              </Text>
            </View>
          ))}
        </View>

        <View
          className="overflow-hidden rounded-[8px] border-[2px]"
          style={{ width: middleWidth, borderColor: theme.accentSoft }}
        >
          {rows.map((row, index) => (
            <View
              key={row.title}
              className="flex-row items-center justify-between px-3"
              style={{
                height: rowHeight,
                borderBottomWidth: index === rows.length - 1 ? 0 : 1,
                borderBottomColor: theme.borderStrong,
              }}
            >
              <Text
                className="flex-1 pr-2 text-[12px] font-medium leading-[16px]"
                style={{ color: theme.name === "dark" ? "#f5f6f8" : "#31353a" }}
              >
                {row.icon} {row.title}
              </Text>
              {row.flameCount ? (
                <View
                  className="rounded-full px-2 py-1"
                  style={{ backgroundColor: theme.name === "dark" ? theme.flameBg : "#f6eae0" }}
                >
                  <Text className="text-[11px] font-bold" style={{ color: theme.flameText }}>
                    🔥 {row.flameCount}
                  </Text>
                </View>
              ) : null}
            </View>
          ))}
        </View>

        <View
          className="overflow-hidden rounded-r-[8px] border border-l-0"
          style={{ width: rightWidth, borderColor: theme.borderStrong }}
        >
          {rows.map((row, index) => (
            <View
              key={`${row.index}-right`}
              className="items-center justify-center gap-1"
              style={{
                height: rowHeight,
                borderBottomWidth: index === rows.length - 1 ? 0 : 1,
                borderBottomColor: theme.borderStrong,
              }}
            >
              <Text className="text-[18px]">{row.rightPrimary}</Text>
              {row.rightSecondary ? (
                <Text
                  className="text-[11px]"
                  style={{ color: theme.name === "dark" ? "#e2e7ea" : "#4e5359" }}
                >
                  {row.rightSecondary}
                </Text>
              ) : null}
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}
