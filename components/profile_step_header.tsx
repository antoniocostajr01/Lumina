import { ChevronLeft, X } from "lucide-react-native";
import { Pressable, Text, View } from "react-native";

type ProfileStepHeaderProps = {
  currentStep: number;
  totalSteps?: number;
  onBack: () => void;
  onClose: () => void;
};

export function ProfileStepHeader({
  currentStep,
  totalSteps = 4,
  onBack,
  onClose,
}: ProfileStepHeaderProps) {
  return (
    <View className="flex-row items-center justify-between">
      <Pressable
        onPress={onBack}
        className="h-[48px] w-[48px] items-center justify-center rounded-full bg-white"
      >
        <ChevronLeft size={22} color="#C9C9C9" strokeWidth={3} />
      </Pressable>

      <View className="items-center justify-center gap-2">
        <View className="flex-row gap-1">
          {Array.from({ length: totalSteps }, (_, index) => (
            <View
              key={index}
              className={`h-[8px] w-[32px] rounded-full ${
                index < currentStep ? "bg-[#79AEEB]" : "bg-[#D8D8D8]"
              }`}
            />
          ))}
        </View>

        <Text className="font-poppins-regular text-[12px] text-[#717182]">
          Passo {currentStep} de {totalSteps}
        </Text>
      </View>

      <Pressable
        onPress={onClose}
        className="h-[48px] w-[48px] items-center justify-center rounded-full bg-white"
      >
        <X size={22} color="#111111" strokeWidth={3} />
      </Pressable>
    </View>
  );
}
