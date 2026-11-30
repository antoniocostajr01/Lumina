import { Phone, Pill } from "lucide-react-native";
import { Text, TextInput, View } from "react-native";

type SecurityStepProps = {
  contactName: string;
  contactPhone: string;
  contactRelationship: string;
  medications: string;
  onChangeContactName: (value: string) => void;
  onChangeContactPhone: (value: string) => void;
  onChangeContactRelationship: (value: string) => void;
  onChangeMedications: (value: string) => void;
};

export function SecurityStep({
  contactName,
  contactPhone,
  contactRelationship,
  medications,
  onChangeContactName,
  onChangeContactPhone,
  onChangeContactRelationship,
  onChangeMedications,
}: SecurityStepProps) {
  return (
    <View className="gap-6">
      <View>
        <Text className="font-poppins-medium text-[17px] text-black">
          Segurança
        </Text>
        <Text className="max-w-[320px] font-poppins-regular text-[12px] text-[#646669]">
          Informações essenciais para emergências. Você pode adicionar depois.
        </Text>
      </View>

      {/* Emergency contact card */}
      <View className="rounded-[20px] border border-[#E8E8E8] bg-white px-4 py-4 gap-4">
        <View className="flex-row items-center gap-3">
          <View className="h-[44px] w-[44px] items-center justify-center rounded-[12px] bg-[#DCFCE7]">
            <Phone size={20} color="#16A34A" strokeWidth={2} />
          </View>
          <View className="flex-1">
            <Text className="font-poppins-semibold text-[15px] text-black">
              Contatos de Emergência
            </Text>
            <Text className="font-poppins-regular text-[12px] text-[#646669]">
              Contato de confiança para emergências
            </Text>
          </View>
        </View>

        <TextInput
          value={contactName}
          onChangeText={onChangeContactName}
          placeholder="Nome do contato"
          placeholderTextColor="#B9BBC2"
          className="h-[52px] rounded-[15px] border border-[#C3D4EC] bg-[#F3F8FC] px-4 font-poppins-regular text-[14px] text-[#2F2944]"
        />

        <View className="flex-row gap-3">
          <TextInput
            value={contactPhone}
            onChangeText={onChangeContactPhone}
            placeholder="Telefone"
            placeholderTextColor="#B9BBC2"
            keyboardType="phone-pad"
            className="h-[52px] flex-1 rounded-[15px] border border-[#C3D4EC] bg-[#F3F8FC] px-4 font-poppins-regular text-[14px] text-[#2F2944]"
          />
          <TextInput
            value={contactRelationship}
            onChangeText={onChangeContactRelationship}
            placeholder="Parentesco"
            placeholderTextColor="#B9BBC2"
            className="h-[52px] w-[130px] rounded-[15px] border border-[#C3D4EC] bg-[#F3F8FC] px-4 font-poppins-regular text-[14px] text-[#2F2944]"
          />
        </View>
      </View>

      {/* Medications card */}
      <View className="rounded-[20px] border border-[#E8E8E8] bg-white px-4 py-4">
        <View className="flex-row items-center gap-3">
          <View className="h-[44px] w-[44px] items-center justify-center rounded-[12px] bg-[#FFE4E6]">
            <Pill size={20} color="#E11D48" strokeWidth={2} />
          </View>
          <View className="flex-1">
            <Text className="font-poppins-semibold text-[15px] text-black">
              Medicamentos e Alergias
            </Text>
            <Text className="font-poppins-regular text-[12px] text-[#646669]">
              Sensibilidades e estímulos
            </Text>
          </View>
        </View>

        <TextInput
          value={medications}
          onChangeText={onChangeMedications}
          placeholder="Ex: Risperidona 0,5mg - manhã e noite..."
          placeholderTextColor="#B9BBC2"
          multiline
          textAlignVertical="top"
          className="mt-4 min-h-[96px] rounded-[15px] border border-[#C3D4EC] bg-[#F3F8FC] px-3 py-3 font-poppins-regular text-[14px] text-[#2F2944]"
        />
      </View>
    </View>
  );
}
