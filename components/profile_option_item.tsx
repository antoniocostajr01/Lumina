import { ChevronRight, LucideProps } from "lucide-react-native";
import React from "react";
import { Pressable, Switch, Text, View } from "react-native";
import type { LucideIcon } from "lucide-react-native";

type ProfileOptionItemProps = {
    icon: LucideIcon;
    text: string;
    type: "toggle" | "navigation";
    value?: boolean;
    onValueChange?: (value: boolean) => void;
    onPress?: () => void;
    showTopBorder?: boolean;
    className?: string;
};

export function ProfileOptionItem({
    icon: Icon,
    text,
    type,
    value = false,
    onValueChange,
    onPress,
    showTopBorder = false,
    className = "",
}: ProfileOptionItemProps) {
    const isToggle = type === "toggle";

    function handlePress() {
        if (isToggle) {
            onValueChange?.(!value);
            return;
        }

        onPress?.();
    }

    return (
        <Pressable
            onPress={handlePress}
            className={`w-full min-h-[57px] justify-center overflow-hidden rounded-[17px] border border-[#D9D8E0] bg-white px-4 ${className}`}
        >
            {showTopBorder && <View className="ml-8 mr-2 h-px bg-[#E5E7EB]" />}

            <View className="min-h-[57px] w-full h-full flex-row items-center justify-between">
                <View className="flex-1 flex-row items-center gap-[10px]">
                    <View className="w-[34px] items-center justify-center">
                        <Icon size={20} color={"#000000"} strokeWidth={2.5} />
                    </View>

                    <Text className="flex-1 text-[17px] font-poppins-medium text-black">
                        {text}
                    </Text>
                </View>

                <View className="h-[58px] items-center justify-center">
                    {isToggle ? (
                        <View pointerEvents="none">
                            <Switch
                                value={value}
                                trackColor={{
                                    false: "#D1D5DB",
                                    true: "#34C759",
                                }}
                                thumbColor="#FFFFFF"
                                ios_backgroundColor="#D1D5DB"
                                style={{
                                    transform: [{ scaleX: 0.85 }, { scaleY: 0.85 }],
                                }}
                            />
                        </View>
                    ) : (
                        <ChevronRight size={25} color="#000000" />
                    )}
                </View>
            </View>
        </Pressable>
    );
}