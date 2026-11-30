import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { PlatformPressable } from "@react-navigation/elements";
import * as Haptics from "expo-haptics";
import { StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const TAB_ACTIVE_COLOR = "#3E3E3E";
const TAB_INACTIVE_COLOR = "#A3A3A3";

export function LuminaTabBar({
  state,
  descriptors,
  navigation,
}: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        { paddingBottom: Math.max(insets.bottom, 8) },
      ]}
    >
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const focused = state.index === index;
        const color = focused ? TAB_ACTIVE_COLOR : TAB_INACTIVE_COLOR;
        const label = options.title ?? route.name;

        const onPress = () => {
          const event = navigation.emit({
            type: "tabPress",
            target: route.key,
            canPreventDefault: true,
          });

          if (!focused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        };

        const onLongPress = () => {
          navigation.emit({
            type: "tabLongPress",
            target: route.key,
          });
        };

        const icon = options.tabBarIcon?.({
          focused,
          color,
          size: 26,
        });

        return (
          <PlatformPressable
            key={route.key}
            accessibilityRole="button"
            accessibilityState={focused ? { selected: true } : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel ?? label}
            onPress={onPress}
            onLongPress={onLongPress}
            style={styles.tab}
            onPressIn={() => {
              if (process.env.EXPO_OS === "ios") {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              }
            }}
          >
            <View style={styles.content}>
              {icon}
              <Text
                numberOfLines={1}
                style={[
                  styles.label,
                  { color },
                  focused && styles.labelFocused,
                ]}
              >
                {label}
              </Text>
            </View>

            {focused ? <View style={styles.indicator} /> : null}
          </PlatformPressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#E8E8E8",
    paddingTop: 8,
  },
  tab: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-end",
    minHeight: 56,
    position: "relative",
  },
  content: {
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
    paddingBottom: 8,
  },
  label: {
    fontSize: 12,
    lineHeight: 16,
    fontFamily: "Poppins_400Regular",
    textAlign: "center",
  },
  labelFocused: {
    fontFamily: "Poppins_600SemiBold",
  },
  indicator: {
    position: "absolute",
    bottom: 0,
    width: 52,
    height: 4,
    borderRadius: 2,
    backgroundColor: TAB_ACTIVE_COLOR,
  },
});
