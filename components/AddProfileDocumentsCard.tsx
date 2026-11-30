import { Pressable, Text, View } from "react-native";
import { Plus } from "lucide-react-native";

type AddProfileDocumentsCardProps = {
    onPress?: () => void;
};

export function AddProfileDocumentsCard({ onPress }: AddProfileDocumentsCardProps) {
    return (
        <Pressable
            onPress={onPress}
            className="flex-row items-center rounded-[24px] border-2 border-dashed border-[#BDBEC7] bg-white p-4 h-[98px] w-[361px]"
        >
            <View
                className="h-[64px] w-[64px] items-center justify-center rounded-full bg-[#B7D3F2]"
            >
                <Plus size={24} color="#2D2640" strokeWidth={2.4} />
            </View>

            <View className="ml-4 flex-1">
                <Text className="text-[16px] font-poppins-medium text-[#2D2640]">
                    Adicionar Perfil
                </Text>

                <Text className="text-[12px] text-[#717182] font-poppins-regular">
                    Adicione um novo perfil e as suas informações
                </Text>
            </View>
        </Pressable>
    );
}