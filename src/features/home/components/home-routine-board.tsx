import { useState } from "react";
import { Image } from "expo-image";
import { useWindowDimensions } from "react-native";

import {
  HomeCategoryKey,
  HomeModeKey,
  homeCategories,
} from "@/features/home/model/home-dummy-data";
import { Pressable, ScrollView, Text, View } from "@/tw";

export function HomeRoutineBoard() {
  const [selectedCategory, setSelectedCategory] = useState<HomeCategoryKey>("health");
  const [selectedMode, setSelectedMode] = useState<HomeModeKey>("basic");
  const { width } = useWindowDimensions();

  const category = homeCategories.find((item) => item.key === selectedCategory) ?? homeCategories[0];
  const rows = category.rowsByMode[selectedMode];
  const contentWidth = width - 42;
  const numberWidth = 24;
  const laneWidth = Math.max(66, Math.floor(contentWidth * 0.19));
  const rightWidth = Math.max(62, Math.floor(contentWidth * 0.16));
  const middleWidth = Math.max(120, contentWidth - numberWidth - laneWidth - rightWidth - 8);
  const rowHeight = rows.length > 4 ? 54 : 60;

  return (
    <View className="mx-4 mt-3 rounded-t-[30px] bg-[#171b22] pb-5">
      <View className="flex-row items-center px-4 pt-4">
        <Image source="sf:line.3.horizontal" style={{ width: 20, height: 20, tintColor: "#bfd0c2" }} />
        <View className="ml-4 flex-row gap-7">
          <Pressable onPress={() => setSelectedMode("basic")} className="items-center gap-1">
            <Text className={selectedMode === "basic" ? "text-[16px] font-bold text-[#c8d7c7]" : "text-[16px] font-bold text-[#888d98]"}>
              기본 모드
            </Text>
            <View className={selectedMode === "basic" ? "h-0.5 w-[64px] rounded-full bg-[#c8d7c7]" : "h-0.5 w-[64px] bg-transparent"} />
          </Pressable>
          <Pressable onPress={() => setSelectedMode("todo")} className="items-center gap-1">
            <Text className={selectedMode === "todo" ? "text-[16px] font-bold text-[#c8d7c7]" : "text-[16px] font-bold text-[#888d98]"}>
              투두
            </Text>
            <View className={selectedMode === "todo" ? "h-0.5 w-[40px] rounded-full bg-[#c8d7c7]" : "h-0.5 w-[40px] bg-transparent"} />
          </Pressable>
        </View>
      </View>

      <View className="mt-3 flex-row items-center gap-2 px-4">
        <View className="rounded-full bg-[#d7dbe0] px-4 py-2.5">
          <Text className="text-[15px] font-bold text-[#1a1d22]">하루 ⌄</Text>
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
                style={{ backgroundColor: isSelected ? item.chipColor : "#0f1217" }}
              >
                <Text className={isSelected ? "text-[12px] font-bold text-[#f7f9fb]" : "text-[12px] font-bold text-[#7e838c]"}>
                  {item.icon} {item.label}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <View className="h-[44px] w-[44px] items-center justify-center rounded-[10px] border border-[#3a4048] bg-[#171b22]">
          <Image source="sf:list.bullet.rectangle" style={{ width: 18, height: 18, tintColor: "#f5f5f7" }} />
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
              <Text className="text-[11px] text-[#98b69f]">{row.index}</Text>
            </View>
          ))}
        </View>

        <View className="overflow-hidden rounded-l-[8px] border border-r-0 border-[#384048]" style={{ width: laneWidth }}>
          {rows.map((row, index) => (
            <View
              key={`${row.index}-lane`}
              className="justify-center px-2.5"
              style={{
                height: rowHeight,
                borderBottomWidth: index === rows.length - 1 ? 0 : 1,
                borderBottomColor: "#384048",
              }}
            >
              <Text className="text-[12px] leading-[15px] text-[#eef0f4]">{row.lane || " "}</Text>
            </View>
          ))}
        </View>

        <View className="overflow-hidden rounded-[8px] border-[2px] border-[#36d48b]" style={{ width: middleWidth }}>
          {rows.map((row, index) => (
            <View
              key={row.title}
              className="flex-row items-center justify-between px-3"
              style={{
                height: rowHeight,
                borderBottomWidth: index === rows.length - 1 ? 0 : 1,
                borderBottomColor: "#384048",
              }}
            >
              <Text className="flex-1 pr-2 text-[12px] font-medium leading-[16px] text-[#f5f6f8]">
                {row.icon} {row.title}
              </Text>
              {row.flameCount ? (
                <View className="rounded-full bg-[#4d0d0b] px-2 py-1">
                  <Text className="text-[11px] font-bold text-[#ff9d1d]">🔥 {row.flameCount}</Text>
                </View>
              ) : null}
            </View>
          ))}
        </View>

        <View className="overflow-hidden rounded-r-[8px] border border-l-0 border-[#384048]" style={{ width: rightWidth }}>
          {rows.map((row, index) => (
            <View
              key={`${row.index}-right`}
              className="items-center justify-center gap-1"
              style={{
                height: rowHeight,
                borderBottomWidth: index === rows.length - 1 ? 0 : 1,
                borderBottomColor: "#384048",
              }}
            >
              <Text className="text-[18px]">{row.rightPrimary}</Text>
              {row.rightSecondary ? (
                <Text className="text-[11px] text-[#e2e7ea]">{row.rightSecondary}</Text>
              ) : null}
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}
