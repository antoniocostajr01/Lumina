import { MapPin } from "lucide-react-native";
import { KeyboardAvoidingView, Modal, Platform, Pressable, Text, TextInput, View } from "react-native";
import Svg, { Circle, Ellipse, Path } from "react-native-svg";

type NewSafeAreaModalProps = {
    visible: boolean;
    value: string;
    onChangeText: (text: string) => void;
    onClose: () => void;
    onSave: () => void;
};

export function NewSafeAreaModal({
    visible,
    value,
    onChangeText,
    onClose,
    onSave,
}: NewSafeAreaModalProps) {
    return (
        <Modal transparent visible={visible} animationType="fade">
            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : undefined}
                className="flex-1 items-center justify-center bg-black/60 px-8"
            >
                <View className="rounded-[31px] border-[3px] border-[#D9D8E0] bg-white p-6">
                    <View className="gap-6">
                        <View className="items-center gap-4">
                            <MapPin size={67} color="#402855" strokeWidth={2} />

                            <View className="gap-0">
                                <Text className="text-center font-poppins-semibold text-[17px] text-black">
                                    Nova Área Segura
                                </Text>

                                <Text className="text-center font-poppins-regular text-[12px] text-black">
                                    Dê um nome para a área desenhada
                                </Text>
                            </View>

                            <TextInput
                                value={value}
                                onChangeText={onChangeText}
                                placeholder="Exemplo: Casa, Escola..."
                                placeholderTextColor="#C4C4C8"
                                className="h-[52px] w-[313px] rounded-[15px] border-1 border-[#C3D4EC] bg-[#ECEEF280] px-7 font-poppins-medium text-[14px] text-black"
                            />
                        </View>

                        <View className="w-full flex-row justify-between">
                            <Pressable
                                onPress={onClose}
                                className="h-[41px] w-[148px] items-center justify-center rounded-full border-[3px] border-[#AECBEB] bg-white"
                            >
                                <Text className="font-poppins-medium text-[15px] text-[#2D2640]">
                                    Fechar
                                </Text>
                            </Pressable>

                            <Pressable
                                onPress={onSave}
                                className="h-[41px] w-[148px] items-center justify-center rounded-full bg-[#AECBEB]"
                            >
                                <Text className="font-poppins-medium text-[15px] text-[#2D2640]">
                                    Salvar
                                </Text>
                            </Pressable>
                        </View>
                    </View>
                </View>
            </KeyboardAvoidingView>
        </Modal>
    );
}