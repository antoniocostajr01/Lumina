import { Pressable, Text, View } from "react-native";
import { MapPin, MoreHorizontal } from "lucide-react-native";

type LocationCardProps = {
  title: string;
  onPress?: () => void;
  onMenuPress?: () => void;
};

export function SmallLocationCard({
  title,
  onPress,
  onMenuPress,
}: LocationCardProps) {
  return (
    <Pressable
      onPress={onPress}
      className="w-full h-[37px] flex-row items-center justify-between rounded-[10px] border border-[#E4E4E4] bg-[#FAFAFA] px-4"
    >
      <View className="flex-row items-center gap-2">
        <View className="h-[21px] w-[21px] items-center justify-center rounded-[18px] bg-[#AECBEB]">
          <MapPin size={15} color="#111111" strokeWidth={2.4} />
        </View>

        <Text
          numberOfLines={1}
          className="font-poppins-regular text-[14px] text-[#302942]"
        >
          {title}
        </Text>
      </View>

      <Pressable
        onPress={onMenuPress}
        hitSlop={12}
        className="items-center justify-center"
      >
        <MoreHorizontal size={17} color="#000000" strokeWidth={3} />
      </Pressable>
    </Pressable>
  );
}