import { PropsWithChildren } from "react";
import { StyleProp, ViewStyle } from "react-native";

import { cn } from "@/shared/lib/cn";
import { View } from "@/tw";

type SurfaceCardProps = PropsWithChildren<{
  className?: string;
  style?: StyleProp<ViewStyle>;
}>;

export function SurfaceCard({ children, className, style }: SurfaceCardProps) {
  return (
    <View
      className={cn("rounded-[28px] border border-app-line bg-app-surface p-[18px]", className)}
      style={[
        {
          borderCurve: "continuous",
          boxShadow: "0 12px 30px rgba(49, 43, 40, 0.07)",
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}
