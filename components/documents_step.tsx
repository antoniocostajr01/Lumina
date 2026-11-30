import { CheckCircle, FileText, Trash2, Upload } from "lucide-react-native";
import { Alert, Pressable, Text, View } from "react-native";
import { ProfileDocumentFile, ProfileDocuments } from "@/utils/child-profiles";

let DocumentPicker: typeof import("expo-document-picker") | null = null;
try { DocumentPicker = require("expo-document-picker"); } catch {}

const DOCUMENT_CATEGORIES: {
  key: keyof ProfileDocuments;
  title: string;
  subtitle: string;
  iconBg: string;
}[] = [
  {
    key: "identification",
    title: "Documentos de Identificação",
    subtitle: "RG, certidão de nascimento, etc",
    iconBg: "#E2EEFE",
  },
  {
    key: "medicalReports",
    title: "Laudos Médicos",
    subtitle: "Relatórios e laudos clínicos",
    iconBg: "#E2EEFE",
  },
  {
    key: "ciptea",
    title: "CIPTEA",
    subtitle: "Carteira de Identificação da Pessoa com TEA",
    iconBg: "#E2EEFE",
  },
];

type DocumentCardProps = {
  title: string;
  subtitle: string;
  iconBg: string;
  file: ProfileDocumentFile | null;
  onUpload: (file: ProfileDocumentFile) => void;
  onRemove: () => void;
};

function DocumentCard({ title, subtitle, iconBg, file, onUpload, onRemove }: DocumentCardProps) {
  async function handleUpload() {
    if (!DocumentPicker) return;
    const result = await DocumentPicker.getDocumentAsync({
      type: ["image/*", "application/pdf"],
      copyToCacheDirectory: true,
    });
    if (!result.canceled) {
      onUpload({ name: result.assets[0].name, uri: result.assets[0].uri });
    }
  }

  function handleRemove() {
    Alert.alert("Remover documento", `Remover "${file?.name}"?`, [
      { text: "Cancelar", style: "cancel" },
      { text: "Remover", style: "destructive", onPress: onRemove },
    ]);
  }

  return (
    <View className="rounded-[20px] border border-[#E8E8E8] bg-white px-4 py-4 gap-4">
      <View className="flex-row items-center gap-3">
        <View
          className="h-[48px] w-[48px] items-center justify-center rounded-[14px]"
          style={{ backgroundColor: iconBg }}
        >
          {file ? (
            <CheckCircle size={22} color="#16A34A" strokeWidth={2} />
          ) : (
            <FileText size={20} color="#3B82F6" strokeWidth={2} />
          )}
        </View>
        <View className="flex-1">
          <Text className="font-poppins-semibold text-[15px] text-[#2D2640]">{title}</Text>
          <Text numberOfLines={2} className="font-poppins-regular text-[13px] text-[#646669]">
            {subtitle}
          </Text>
        </View>
      </View>

      {file ? (
        <View className="flex-row items-center justify-between rounded-[12px] bg-[#F6F6F6] px-3 h-[40px]">
          <Text numberOfLines={1} className="flex-1 font-poppins-medium text-[13px] text-[#2D2640]">
            {file.name}
          </Text>
          <View className="flex-row gap-3 ml-2">
            <Pressable onPress={handleUpload} hitSlop={8}>
              <Upload size={15} color="#79AEEB" strokeWidth={2} />
            </Pressable>
            <Pressable onPress={handleRemove} hitSlop={8}>
              <Trash2 size={15} color="#CF0B0B" strokeWidth={2} />
            </Pressable>
          </View>
        </View>
      ) : (
        <Pressable
          onPress={handleUpload}
          className="h-[48px] flex-row items-center justify-center gap-2 rounded-[14px] border border-dashed border-[#C3C3C3]"
        >
          <Upload size={16} color="#8D8D8D" strokeWidth={2} />
          <Text className="font-poppins-medium text-[14px] text-[#8D8D8D]">Enviar documento</Text>
        </Pressable>
      )}
    </View>
  );
}

type DocumentsStepProps = {
  documents: ProfileDocuments;
  onChangeDocuments: (docs: ProfileDocuments) => void;
};

export function DocumentsStep({ documents, onChangeDocuments }: DocumentsStepProps) {
  return (
    <View className="gap-6">
      <View>
        <Text className="font-poppins-medium text-[17px] text-black">Documentos</Text>
        <Text className="max-w-[320px] font-poppins-regular text-[12px] text-[#646669]">
          Adicione documentos importantes. Você pode adicionar depois.
        </Text>
      </View>

      {DOCUMENT_CATEGORIES.map((cat) => (
        <DocumentCard
          key={cat.key}
          title={cat.title}
          subtitle={cat.subtitle}
          iconBg={cat.iconBg}
          file={documents[cat.key]}
          onUpload={(file) => onChangeDocuments({ ...documents, [cat.key]: file })}
          onRemove={() => onChangeDocuments({ ...documents, [cat.key]: null })}
        />
      ))}
    </View>
  );
}
