import { TriangleAlert } from "lucide-react-native";
import { Modal, Pressable, Text, View } from "react-native";

type ChildOutOfRangeAlertModalProps = {
  visible: boolean;
  /** @rodrigoSandler — BACKEND: nome da área segura violada (ex.: alert.safeAreaName). */
  safeAreaName?: string;
  /** @rodrigoSandler — BACKEND: timestamp formatado da última posição (ex.: alert.updatedAt). */
  lastUpdatedAt?: string;
  onCallPolice?: () => void;
  onConfirm?: () => void;
};

export function ChildOutOfRangeAlertModal({
  visible,
  safeAreaName = "Família Costa",
  lastUpdatedAt = "Agora",
  onCallPolice,
  onConfirm,
}: ChildOutOfRangeAlertModalProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={() => {}}
    >
      <View className="flex-1 items-center justify-center bg-black/60 px-8">
        <View className="w-full max-w-[361px] rounded-[31px] border-[3px] border-[#E8A5A5] bg-white p-[24px]">
          <View className="items-center gap-[16px]">
            <TriangleAlert size={56} color="#C62828" strokeWidth={2.2} />

            <View className="gap-0">
              <Text
                numberOfLines={1}
                adjustsFontSizeToFit
                minimumFontScale={0.85}
                className="w-full text-center font-poppins-semibold text-[15px] text-black"
              >
                A criança está fora do alcance definido.
              </Text>

              <Text className="text-center font-poppins-regular text-[12px] text-black">
                O alerta sonoro só para quando você confirmar.
              </Text>
            </View>

            <View className="w-full gap-0 px-2 items-start">
              <Text className="text-center font-poppins-regular text-[14px] text-black">
                <Text className="font-poppins-semibold">Área segura: </Text>
                {safeAreaName}
              </Text>

              <Text className="text-center font-poppins-regular text-[14px] text-black">
                <Text className="font-poppins-semibold">Última atualização: </Text>
                {lastUpdatedAt}
              </Text>
            </View>

            <View className="w-full flex-row gap-[16px]">
              <Pressable
                onPress={onCallPolice}
                className="h-[41px] items-center justify-center rounded-full border-[3px] border-[#AECBEB] bg-white px-2"
              >
                <Text className="text-center font-poppins-medium text-[13px] text-[#2D2640]">
                  Ligar para a Polícia
                </Text>
              </Pressable>

              <Pressable
                onPress={onConfirm}
                className="h-[41px] flex-1 items-center justify-center rounded-full bg-[#AECBEB]"
              >
                <Text className="text-center font-poppins-medium text-[13px] text-[#2D2640]">
                  Confirmar
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
}
