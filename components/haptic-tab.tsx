import { BottomTabBarButtonProps } from "@react-navigation/bottom-tabs";
import { PlatformPressable } from "@react-navigation/elements";
import * as Haptics from "expo-haptics";
import { StyleSheet, View } from "react-native";

const TAB_INDICATOR_COLOR = "#3E3E3E";

export function HapticTab({
  accessibilityState,
  style,
  ...props
}: BottomTabBarButtonProps) {
  const focused = accessibilityState?.selected ?? false;

  return (
    <PlatformPressable
      {...props}
      accessibilityState={accessibilityState}
      style={[style, styles.tabButton]}
      onPressIn={(ev) => {
        if (process.env.EXPO_OS === "ios") {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        }
        props.onPressIn?.(ev);
      }}
    >
      {props.children}
      {focused ? <View style={styles.indicator} /> : null}
    </PlatformPressable>
  );
}

const styles = StyleSheet.create({
  tabButton: {
    position: "relative",
  },
  indicator: {
    position: "absolute",
    bottom: 0,
    alignSelf: "center",
    width: 52,
    height: 4,
    borderRadius: 2,
    backgroundColor: TAB_INDICATOR_COLOR,
  },
});
