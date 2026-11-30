import { Ear, MessageCircle } from "lucide-react-native";
import { ReactNode } from "react";
import { Text, TextInput, View } from "react-native";

export type ClinicalInfoData = {
  sensorySensitivities: string;
  communicationPreferences: string;
};

type ClinicalFieldProps = {
  icon: ReactNode;
  iconBackgroundColor: string;
  title: string;
  subtitle: string;
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
};

function ClinicalField({
  icon,
  iconBackgroundColor,
  title,
  subtitle,
  placeholder,
  value,
  onChangeText,
}: ClinicalFieldProps) {
  return (
    <View className="rounded-[20px] border border-[#E8E8E8] bg-white px-4 py-4">
      <View className="flex-row items-center gap-3">
        <View
          className="h-[44px] w-[44px] items-center justify-center rounded-[12px]"
          style={{ backgroundColor: iconBackgroundColor }}
        >
          {icon}
        </View>

        <View className="flex-1">
          <Text className="font-poppins-semibold text-[15px] text-black">
            {title}
          </Text>
          <Text className="font-poppins-regular text-[12px] text-[#646669]">
            {subtitle}
          </Text>
        </View>
      </View>

      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#B9BBC2"
        multiline
        textAlignVertical="top"
        className="mt-4 min-h-[96px] rounded-[15px] border border-[#C3D4EC] bg-[#F3F8FC] px-3 py-3 font-poppins-regular text-[14px] text-[#2F2944]"
      />
    </View>
  );
}

type ClinicalInfoStepProps = {
  sensorySensitivities: string;
  communicationPreferences: string;
  onChangeSensorySensitivities: (value: string) => void;
  onChangeCommunicationPreferences: (value: string) => void;
};

export function ClinicalInfoStep({
  sensorySensitivities,
  communicationPreferences,
  onChangeSensorySensitivities,
  onChangeCommunicationPreferences,
}: ClinicalInfoStepProps) {
  return (
    <View className="gap-6">
      <View>
        <Text className="font-poppins-medium text-[17px] text-black">
          Informações Clínicas
        </Text>
        <Text className="max-w-[320px] font-poppins-regular text-[12px] text-[#646669]">
          Essas informações ajudam em situações de emergência. Você pode
          adicionar depois.
        </Text>
      </View>

      <ClinicalField
        icon={<Ear size={22} color="#E8A849" strokeWidth={2.2} />}
        iconBackgroundColor="#FFF4DC"
        title="Sensibilidades Sensoriais"
        subtitle="Sensibilidades e estímulos"
        placeholder="Ex: Sensibilidade a sons altos, luzes fortes, toque..."
        value={sensorySensitivities}
        onChangeText={onChangeSensorySensitivities}
      />

      <ClinicalField
        icon={<MessageCircle size={22} color="#9B7FD4" strokeWidth={2.2} />}
        iconBackgroundColor="#F3EBFF"
        title="Preferências de Comunicação"
        subtitle="Como se comunica melhor"
        placeholder="Ex: Comunica-se por gestos, usa AAC"
        value={communicationPreferences}
        onChangeText={onChangeCommunicationPreferences}
      />
    </View>
  );
}
