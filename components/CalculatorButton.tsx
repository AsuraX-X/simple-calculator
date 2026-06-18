import * as Haptics from "expo-haptics";
import React from "react";
import { Pressable, Text } from "react-native";

const CalculatorButton = ({
  value,
  action,
  variant,
}: {
  value: string;
  action: (val?: string) => void;
  variant?: "1st" | "operator";
}) => {
  const classNames = [
    "bg-[#242326] ",
    "size-23 ",
    "justify-center ",
    "items-center ",
    "rounded-full ",
  ];

  if (variant === "1st") {
    classNames.splice(0, 1, "bg-[#3a3a3c] ");
  }
  if (variant === "operator") {
    classNames.splice(0, 1, "bg-[#f68612] ");
  }

  return (
    <Pressable
      onPress={() => {
        action(value);
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }}
      className={classNames.join("")}
      android_ripple={{ color: "rgba(0, 0, 0, 0.1)", foreground: true }}
    >
      <Text className="text-white text-5xl">{value}</Text>
    </Pressable>
  );
};

export default CalculatorButton;
