// SafeAreaNameModal.tsx
import { Modal, Pressable, Text, TextInput, View } from "react-native";
import { MapPinned } from "lucide-react-native";

type SafeAreaNameModalProps = {
  visible: boolean;
  value: string;
  onChangeText: (text: string) => void;
  onClose: () => void;
  onSave: () => void;
};

export function SafeAreaNameModal({
  visible,
  value,
  onChangeText,
  onClose,
  onSave,
}: SafeAreaNameModalProps) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View className="flex-1 items-center justify-center bg-black/60 px-6">
        <View className="w-full max-w-[360px] rounded-[32px] border-4 border-[#E7E5EC] bg-white px-6 pb-7 pt-8">
          <View className="items-center">
            <MapPinned size={112} color="#4B2B63" strokeWidth={3.2} />

            <Text className="mt-4 font-poppins-semibold text-[24px] text-black">
              Nova Área Segura
            </Text>

            <Text className="mt-1 text-center font-poppins-regular text-[17px] text-black">
              Dê um nome para a área desenhada
            </Text>
          </View>

          <TextInput
            value={value}
            onChangeText={onChangeText}
            placeholder="Exemplo: Casa, Escola..."
            placeholderTextColor="#C6C6CC"
            className="mt-8 h-[64px] rounded-[20px] border border-[#B8D3F3] bg-[#FAFCFF] px-5 font-poppins-regular text-[18px] text-[#2D2640]"
          />

          <View className="mt-7 flex-row gap-4">
            <Pressable
              onPress={onClose}
              className="h-[54px] flex-1 items-center justify-center rounded-full border-[4px] border-[#B7D4F2] bg-white"
            >
              <Text className="font-poppins-semibold text-[19px] text-[#2D2640]">
                Fechar
              </Text>
            </Pressable>

            <Pressable
              onPress={onSave}
              className="h-[54px] flex-1 items-center justify-center rounded-full bg-[#AECBEB]"
            >
              <Text className="font-poppins-semibold text-[19px] text-[#2D2640]">
                Salvar
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}