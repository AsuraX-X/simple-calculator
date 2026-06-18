import { Pressable, Text, View } from "react-native";

import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import CalculatorButton from "./components/CalculatorButton";
import "./global.css";

export default function App() {
  const [eq, setEq] = useState("");
  const [tmp, setTmp] = useState("");
  const [sol, setSol] = useState("");

  const replacements: Record<string, string> = {
    "×": "*",
    "÷": "/",
    "%": "/100",
  };

  const toggleSign = (value: string) => {
    if (value.includes("+")) {
      return value.replace("+", "-");
    } else if (value.includes("-")) {
      return value.replace("-", "+");
    } else {
      return "-" + value;
    }
  };

  const regex = new RegExp(`([${Object.keys(replacements).join("")}])`, "g");

  const solve = () => {
    const equation = eq.replace(regex, (match) => replacements[match]);
    try {
      const tmp = `${eval(equation).toFixed(2)}`.replace(".00", "");
      setSol(tmp);
    } catch (error) {}
  };

  const equal = () => {
    setEq(sol);
    setTmp(sol);
    setSol("");
  };

  useEffect(() => {
    /(?<=.)[+\-×÷]/.test(eq) && solve();
  }, [eq]);

  return (
    <View className="flex-1 bg-[#0f0f0f]">
      <StatusBar style="light" />
      <View className="h-1/3 flex justify-end items-end px-8">
        <Text className="text-gray-500 text-5xl">{eq}</Text>
        {sol ? <Text className="text-white text-8xl">{sol}</Text> : null}
      </View>
      <View className="h-2/3 flex justify-between px-8 pt-16 pb-8">
        <View className="flex flex-row justify-between">
          <CalculatorButton
            value={"AC"}
            variant="1st"
            action={() => {
              setEq("");
              setSol("");
              setTmp("");
            }}
          />
          <CalculatorButton
            value={"+/-"}
            variant="1st"
            action={() => {
              const toggledTmp = toggleSign(tmp);
              setEq(eq.replace(tmp, "") + toggledTmp);
              setTmp(toggledTmp);
            }}
          />
          <CalculatorButton
            variant="1st"
            value={"%"}
            action={(val?: string) => {
              setEq(eq + val);
              setTmp(tmp + val);
            }}
          />
          <CalculatorButton
            value={"÷"}
            variant="operator"
            action={(val?: string) => {
              setEq(eq + val);
              setTmp(tmp + val);
            }}
          />
        </View>
        <View className="flex flex-row justify-between">
          <CalculatorButton
            value={"7"}
            action={(val?: string) => {
              setEq(eq + val);
              setTmp(tmp + val);
            }}
          />
          <CalculatorButton
            value={"8"}
            action={(val?: string) => {
              setEq(eq + val);
              setTmp(tmp + val);
            }}
          />
          <CalculatorButton
            value={"9"}
            action={(val?: string) => {
              setEq(eq + val);
              setTmp(tmp + val);
            }}
          />
          <CalculatorButton
            value={"×"}
            variant="operator"
            action={(val?: string) => {
              setEq(eq + val);
              setTmp("");
            }}
          />
        </View>
        <View className="flex flex-row justify-between">
          <CalculatorButton
            value={"4"}
            action={(val?: string) => {
              setEq(eq + val);
              setTmp(tmp + val);
            }}
          />
          <CalculatorButton
            value={"5"}
            action={(val?: string) => {
              setEq(eq + val);
              setTmp(tmp + val);
            }}
          />
          <CalculatorButton
            value={"6"}
            action={(val?: string) => {
              setEq(eq + val);
              setTmp(tmp + val);
            }}
          />
          <CalculatorButton
            value={"-"}
            variant="operator"
            action={(val?: string) => {
              setEq(eq + val);
              setTmp("-");
            }}
          />
        </View>
        <View className="flex flex-row justify-between">
          <CalculatorButton
            value={"1"}
            action={(val?: string) => {
              setEq(eq + val);
              setTmp(tmp + val);
            }}
          />
          <CalculatorButton
            value={"2"}
            action={(val?: string) => {
              setEq(eq + val);
              setTmp(tmp + val);
            }}
          />
          <CalculatorButton
            value={"3"}
            action={(val?: string) => {
              setEq(eq + val);
              setTmp(tmp + val);
            }}
          />
          <CalculatorButton
            value={"+"}
            variant="operator"
            action={(val?: string) => {
              setEq(eq + val);
              setTmp("+");
            }}
          />
        </View>
        <View className="flex flex-row justify-between">
          <Pressable
            onPress={() => setEq(eq + "0")}
            className="bg-[#242326] flex-1 max-w-48 size-23 justify-center items-center rounded-full"
          >
            <Text className="text-white text-5xl">0</Text>
          </Pressable>
          <CalculatorButton
            value={"."}
            action={(val?: string) => {
              setEq(eq + val);
              setTmp(tmp + val);
            }}
          />
          <CalculatorButton
            value={"="}
            variant="operator"
            action={() => {
              equal();
            }}
          />
        </View>
      </View>
    </View>
  );
}
