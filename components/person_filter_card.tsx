import { Users } from "lucide-react-native";
import {
  Image,
  ImageSourcePropType,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

export type PersonColorTheme = {
  selectedBackground: string;
  selectedRing: string;
};

export const TODOS_COLOR_THEME: PersonColorTheme = {
  selectedBackground: "#DCEEFF",
  selectedRing: "#AFCDED",
};

type PersonFilterCardProps = {
  name: string;
  image?: ImageSourcePropType;
  selected?: boolean;
  onPress?: () => void;
  colorTheme?: PersonColorTheme;
};

export function PersonFilterCard({
  name,
  image,
  selected = false,
  onPress,
  colorTheme = TODOS_COLOR_THEME,
}: PersonFilterCardProps) {
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.card,
        selected && { backgroundColor: colorTheme.selectedBackground },
      ]}
    >
      <View
        style={[
          styles.avatarRing,
          selected
            ? { backgroundColor: colorTheme.selectedRing }
            : styles.avatarRingDefault,
        ]}
      >
        <View
          style={[
            styles.avatarInner,
            selected
              ? { backgroundColor: colorTheme.selectedBackground }
              : styles.avatarInnerDefault,
          ]}
        >
          {image ? (
            <Image source={image} style={styles.avatarImage} resizeMode="cover" />
          ) : (
            <Users size={30} color="#29243D" strokeWidth={2.4} />
          )}
        </View>
      </View>

      <Text numberOfLines={1} style={styles.name}>
        {name}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    height: 114,
    width: 81,
    gap: 4,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 18,
    backgroundColor: "transparent",
  },
  avatarRing: {
    height: 71,
    width: 71,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 999,
  },
  avatarRingDefault: {
    backgroundColor: "#EEF2E8",
  },
  avatarInner: {
    height: 56,
    width: 56,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    borderRadius: 999,
  },
  avatarInnerDefault: {
    backgroundColor: "#FFFFFF",
  },
  avatarImage: {
    height: "100%",
    width: "100%",
  },
  name: {
    fontFamily: "Poppins_500Medium",
    fontSize: 14,
    color: "#2D2640",
  },
});
