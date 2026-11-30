import { Battery, BatteryFull, BatteryLow, BatteryMedium } from "lucide-react-native";
import {
    Image,
    ImageSourcePropType,
    StyleSheet,
    Text,
    View,
} from "react-native";

type ChildBatteryCardProps = {
    name: string;
    batteryPercentage: number;
    image: ImageSourcePropType | string;
};

export function ChildBatteryCard({
    name,
    batteryPercentage,
    image,
}: ChildBatteryCardProps) {
    const battery = Math.max(0, Math.min(100, batteryPercentage));

    const imageSource = typeof image === "string" ? { uri: image } : image;

    return (
        <View className="items-center">
            <View className="h-[64px] w-[64px] items-center justify-center rounded-full border-[4px] border-white bg-[#CAD9B7]">
                <View className="h-[47px] w-[47px] overflow-hidden rounded-full bg-white">
                    <Image
                        source={imageSource}
                        className="h-full w-full"
                        resizeMode="cover"
                    />
                </View>
            </View>

            <View
                className="z-10 -mt-5 min-w-[86px] items-center justify-center rounded-[24px] border border-[#EEEAF5] bg-white/95 px-4 py-2"
                style={styles.infoCard}
            >
                <Text
                    numberOfLines={1}
                    className="font-poppins-medium text-[14px] text-[#2D2640]"
                >
                    {name}
                </Text>

                <View className="mt-1 flex-row items-center justify-center gap-1">
                    {battery <= 20 ? (
                        <Battery size={18} color="#E57373" strokeWidth={2} />
                    ) : battery <= 50 ? (
                        <BatteryLow size={18} color="#E57373" strokeWidth={2} />

                    ) : battery <= 80 ? (
                        <BatteryMedium size={18} color="#FFB74D" strokeWidth={2} />

                    ) : <BatteryFull size={18} color="#4CAF50" strokeWidth={2} />
                    }

                    <Text className="font-poppins-regular text-[12px] text-[#6B5F8C]">
                        {battery}%
                    </Text>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    infoCard: {
        shadowColor: "#2D2640",
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.12,
        shadowRadius: 10,
        elevation: 5,
    },
});