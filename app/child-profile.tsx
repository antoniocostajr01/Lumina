import { Image as ExpoImage } from "expo-image";
let DocumentPicker: typeof import("expo-document-picker") | null = null;
try { DocumentPicker = require("expo-document-picker"); } catch {}
import QRCode from "react-native-qrcode-svg";
import * as ImagePicker from "expo-image-picker";
import { router, Stack, useLocalSearchParams } from "expo-router";
import {
  BookOpen,
  CheckCircle,
  ChevronDown,
  Lock,
  ChevronLeft,
  ChevronUp,
  Eye,
  FileText,
  MoreHorizontal,
  Pencil,
  Phone,
  Pill,
  RefreshCw,
  Stethoscope,
  Trash2,
  Upload,
  User,
} from "lucide-react-native";
import { cssInterop } from "nativewind";
import { useEffect, useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Linking,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  Share,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChildDocumentProfile, ProfileDocumentFile, ProfileDocuments, saveProfile } from "@/utils/child-profiles";
import { deleteProfile, getProfiles } from "@/utils/child-profiles";

cssInterop(ExpoImage, { className: "style" });

// ─── Edit modal ──────────────────────────────────────────────────────────────

type EditField = { label: string; key: keyof ChildDocumentProfile | string; multiline?: boolean };

type EditModalProps = {
  title: string;
  fields: EditField[];
  values: Record<string, string>;
  visible: boolean;
  onClose: () => void;
  onSave: (values: Record<string, string>) => void;
};

function EditModal({ title, fields, values, visible, onClose, onSave }: EditModalProps) {
  const [draft, setDraft] = useState<Record<string, string>>(values);

  useEffect(() => { setDraft(values); }, [values, visible]);

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        className="flex-1 justify-end bg-black/40"
      >
        <View className="rounded-t-[28px] bg-white px-5 pt-5 pb-8 gap-5">
          <View className="flex-row items-center justify-between">
            <Text className="font-poppins-semibold text-[18px] text-[#2D2640]">{title}</Text>
            <Pressable
              onPress={onClose}
              className="h-10 w-10 items-center justify-center rounded-full bg-[#F0F0F4]"
            >
              <Text className="font-poppins-medium text-[16px] text-[#2D2640]">✕</Text>
            </Pressable>
          </View>

          <View className="gap-3">
            {fields.map((f) => (
              <View key={f.key}>
                <Text className="mb-1 font-poppins-medium text-[13px] text-[#646669]">{f.label}</Text>
                <TextInput
                  value={draft[f.key] ?? ""}
                  onChangeText={(v) => setDraft((d) => ({ ...d, [f.key]: v }))}
                  multiline={f.multiline}
                  textAlignVertical={f.multiline ? "top" : "center"}
                  className={`rounded-[14px] border border-[#C3D4EC] bg-[#F3F8FC] px-4 font-poppins-regular text-[14px] text-[#2F2944] ${f.multiline ? "min-h-[96px] py-3" : "h-[52px]"}`}
                />
              </View>
            ))}
          </View>

          <View className="flex-row gap-3">
            <Pressable
              onPress={onClose}
              className="h-[41px] flex-1 items-center justify-center rounded-full border border-[#79AEEB] bg-white"
            >
              <Text className="font-poppins-medium text-[15px] text-[#79AEEB]">Cancelar</Text>
            </Pressable>
            <Pressable
              onPress={() => onSave(draft)}
              className="h-[41px] flex-1 items-center justify-center rounded-full bg-[#79AEEB]"
            >
              <Text className="font-poppins-medium text-[15px] text-white">Salvar</Text>
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

// ─── Collapsable info card ────────────────────────────────────────────────────

type InfoCardProps = {
  icon: React.ReactNode;
  iconBg: string;
  title: string;
  lines: string[];
  onEdit?: () => void;
  children?: React.ReactNode;
};

function InfoCard({ icon, iconBg, title, lines, onEdit, children }: InfoCardProps) {
  const [expanded, setExpanded] = useState(true);

  return (
    <View className="rounded-[20px] border border-[#E8E8E8] bg-white overflow-hidden">
      <Pressable
        onPress={() => setExpanded((v) => !v)}
        className="flex-row items-center justify-between px-4 py-3"
      >
        <View className="flex-row items-center gap-3 flex-1">
          <View
            className="h-[32px] w-[32px] items-center justify-center rounded-[10px]"
            style={{ backgroundColor: iconBg }}
          >
            {icon}
          </View>
          <Text className="font-poppins-medium text-[15px] text-[#2D2640] flex-1">{title}</Text>
        </View>

        <View className="flex-row items-center gap-2">
          {onEdit && (
            <Pressable
              onPress={onEdit}
              hitSlop={10}
              className="h-8 w-8 items-center justify-center rounded-full bg-[#F0F0F4]"
            >
              <Pencil size={13} color="#2D2640" strokeWidth={2} />
            </Pressable>
          )}
          {expanded ? (
            <ChevronUp size={16} color="#A3A3A3" strokeWidth={2.5} />
          ) : (
            <ChevronDown size={16} color="#A3A3A3" strokeWidth={2.5} />
          )}
        </View>
      </Pressable>

      {expanded && (
        <View className="px-4 pb-4 gap-1">
          {lines.filter(Boolean).map((line, i) => (
            <View key={i} className="flex-row items-start gap-2">
              <Text className="mt-[3px] text-[#AECBEB]">•</Text>
              <Text className="flex-1 font-poppins-regular text-[14px] text-[#2D2640]">{line}</Text>
            </View>
          ))}
          {children}
        </View>
      )}
    </View>
  );
}

// ─── Document category slot ──────────────────────────────────────────────────

const DOC_CATEGORIES: { key: keyof ProfileDocuments; label: string; iconBg: string }[] = [
  { key: "identification", label: "Documentos de Identificação", iconBg: "#E2EEFE" },
  { key: "medicalReports", label: "Laudos Médicos", iconBg: "#E2EEFE" },
  { key: "ciptea", label: "CIPTEA", iconBg: "#E2EEFE" },
];

type DocSlotProps = {
  label: string;
  iconBg: string;
  file: ProfileDocumentFile | null;
  onUpload: (file: ProfileDocumentFile) => void;
  onRemove: () => void;
};

function DocSlot({ label, iconBg, file, onUpload, onRemove }: DocSlotProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  async function handleUpload() {
    if (!DocumentPicker) return;
    const result = await DocumentPicker.getDocumentAsync({
      type: ["image/*", "application/pdf"],
      copyToCacheDirectory: true,
    });
    if (!result.canceled) onUpload({ name: result.assets[0].name, uri: result.assets[0].uri });
  }

  function handleView() {
    setMenuOpen(false);
    if (!file) return;
    Linking.openURL(file.uri).catch(() => Alert.alert("Erro", "Não foi possível abrir o documento."));
  }

  function handleUpdate() {
    setMenuOpen(false);
    handleUpload();
  }

  function handleRemove() {
    setMenuOpen(false);
    onRemove();
  }

  return (
    <>
      <View className="rounded-[14px] bg-[#F6F6F6] overflow-hidden">
        <View className="flex-row items-center px-3 h-[44px]">
          <View className="h-[28px] w-[28px] items-center justify-center rounded-[8px] mr-3" style={{ backgroundColor: iconBg }}>
            {file
              ? <CheckCircle size={15} color="#16A34A" strokeWidth={2} />
              : <FileText size={14} color="#3B82F6" strokeWidth={2} />}
          </View>
          <Text numberOfLines={1} className="flex-1 font-poppins-medium text-[13px] text-[#2D2640]">
            {file ? file.name : label}
          </Text>
          {file ? (
            <Pressable onPress={() => setMenuOpen(true)} hitSlop={10} className="h-8 w-8 items-center justify-center">
              <MoreHorizontal size={16} color="#2D2640" strokeWidth={2.5} />
            </Pressable>
          ) : (
            <Pressable onPress={handleUpload} hitSlop={10} className="flex-row items-center gap-1 px-2 h-8">
              <Upload size={13} color="#79AEEB" strokeWidth={2} />
              <Text className="font-poppins-medium text-[12px] text-[#79AEEB]">Enviar</Text>
            </Pressable>
          )}
        </View>
      </View>

      {/* Three-dots popover */}
      <Modal visible={menuOpen} transparent animationType="fade" onRequestClose={() => setMenuOpen(false)}>
        <Pressable className="flex-1" onPress={() => setMenuOpen(false)}>
          <View className="flex-1 items-end justify-center pr-6">
            <View className="rounded-[16px] bg-white w-[185px] overflow-hidden"
              style={{ shadowColor: "#000", shadowOpacity: 0.12, shadowRadius: 12, shadowOffset: { width: 0, height: 4 }, elevation: 6 }}>
              <Pressable onPress={handleView} className="flex-row items-center gap-3 px-4 h-[44px]">
                <Eye size={13} color="#2D2640" strokeWidth={2} />
                <Text className="font-poppins-medium text-[13px] text-[#2D2640]">Visualizar</Text>
              </Pressable>
              <View className="h-[1px] bg-[#F0F0F0]" />
              <Pressable onPress={handleUpdate} className="flex-row items-center gap-3 px-4 h-[44px]">
                <RefreshCw size={13} color="#2D2640" strokeWidth={2} />
                <Text className="font-poppins-medium text-[13px] text-[#2D2640]">Atualizar Documento</Text>
              </Pressable>
              <View className="h-[1px] bg-[#F0F0F0]" />
              <Pressable onPress={handleRemove} className="flex-row items-center gap-3 px-4 h-[44px]">
                <Trash2 size={13} color="#CF0B0B" strokeWidth={2} />
                <Text className="font-poppins-medium text-[13px] text-[#CF0B0B]">Remover Documento</Text>
              </Pressable>
            </View>
          </View>
        </Pressable>
      </Modal>
    </>
  );
}

// ─── QR payload ──────────────────────────────────────────────────────────────

// Change this once GitHub Pages is live:
const PROFILE_VIEWER_BASE = "https://sandlerrodrigo.github.io/lumina-profile";

function buildQRPayload(p: ChildDocumentProfile): string {
  const payload = {
    name: p.name,
    age: p.age,
    bloodType: p.bloodType,
    supportLevel: p.supportLevel,
    diagnoses: p.diagnoses,
    medications: p.medications,
    sensorySensitivities: p.sensorySensitivities,
    communicationPreferences: p.communicationPreferences,
    contactName: p.contactName,
    contactPhone: p.contactPhone,
    contactRelationship: p.contactRelationship,
  };
  // btoa doesn't handle non-ASCII (e.g. "Lívia") — encode to URI first
  const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
  return `${PROFILE_VIEWER_BASE}/#${encoded}`;
}

// ─── Main screen ──────────────────────────────────────────────────────────────

export default function ChildProfileScreen() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();

  const [profile, setProfile] = useState<ChildDocumentProfile | null>(null);
  const [editModal, setEditModal] = useState<{
    title: string;
    fields: EditField[];
    values: Record<string, string>;
  } | null>(null);

  useEffect(() => {
    getProfiles().then((list) => {
      const found = list.find((p) => p.id === id);
      if (found) setProfile(found);
    });
  }, [id]);

  async function patch(updates: Partial<ChildDocumentProfile>) {
    if (!profile) return;
    const updated = { ...profile, ...updates };
    setProfile(updated);
    await saveProfile(updated);
  }

  function openEdit(
    title: string,
    fields: EditField[],
    values: Record<string, string>
  ) {
    setEditModal({ title, fields, values });
  }

  async function handleSaveEdit(values: Record<string, string>) {
    await patch(values as Partial<ChildDocumentProfile>);
    setEditModal(null);
  }

  function handleDelete() {
    Alert.alert(
      "Excluir perfil de documentos",
      "Isso não afeta o rastreamento no mapa. Deseja continuar?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Excluir",
          style: "destructive",
          onPress: async () => {
            if (profile) await deleteProfile(profile.id);
            router.back();
          },
        },
      ]
    );
  }

  async function handlePickProfilePhoto() {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) return;
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });
    if (!result.canceled) await patch({ imageUri: result.assets[0].uri });
  }

  if (!profile) {
    return (
      <>
        <Stack.Screen options={{ headerShown: false }} />
        <View className="flex-1 items-center justify-center bg-[#F7F7F7]">
          <Text className="font-poppins-regular text-[#717182]">Perfil não encontrado.</Text>
        </View>
      </>
    );
  }


  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />

      <View className="flex-1 bg-[#F7F7F7]">
        <ExpoImage
          source={require("@/assets/images/profile_background.png")}
          className="absolute left-0 top-0 z-0 h-[280px] w-full"
          contentFit="cover"
          pointerEvents="none"
        />

        <View className="z-10 flex-1" style={{ paddingTop: insets.top }}>
          {/* Header row */}
          <View className="flex-row items-center justify-between px-4 py-3">
            <Pressable
              onPress={() => router.back()}
              className="h-[48px] w-[48px] items-center justify-center rounded-full bg-white"
            >
              <ChevronLeft size={22} color="#2D2640" strokeWidth={2.5} />
            </Pressable>

            <Text className="font-poppins-semibold text-[24px] text-[#2D2640]">
              {profile.name}
            </Text>

            <Pressable
              onPress={handleDelete}
              className="h-[48px] w-[48px] items-center justify-center rounded-full bg-white"
            >
              <MoreHorizontal size={22} color="#2D2640" strokeWidth={2.5} />
            </Pressable>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: insets.bottom + 32 }}
            className="flex-1 px-4"
          >
            {/* Profile card */}
            <View className="mb-4 rounded-[24px] bg-white p-4 gap-4">
              <View className="flex-row items-center gap-4">
                <Pressable onPress={handlePickProfilePhoto} className="relative">
                  <View className="h-[64px] w-[64px] overflow-hidden rounded-full border-[3px] border-[#DDE8BF]">
                    <ExpoImage
                      source={
                        profile.imageUri
                          ? { uri: profile.imageUri }
                          : require("@/assets/images/mocks/liam.jpg")
                      }
                      className="h-full w-full"
                      contentFit="cover"
                    />
                  </View>
                  <View className="absolute bottom-0 right-0 h-5 w-5 items-center justify-center rounded-full bg-[#79AEEB]">
                    <Pencil size={10} color="white" strokeWidth={2.5} />
                  </View>
                </Pressable>

                <View className="flex-1">
                  <Text className="font-poppins-semibold text-[16px] text-[#2D2640]">
                    {profile.name}
                  </Text>
                  <Text className="font-poppins-regular text-[12px] text-[#717182]">
                    Perfil de documentos
                  </Text>
                </View>
              </View>

              {/* Stats bar */}
              <View className="flex-row rounded-[14px] bg-[#F0F3F8] overflow-hidden">
                {[
                  { label: "Nível", value: profile.supportLevel || "—" },
                  { label: "Idade", value: profile.age ? `${profile.age} anos` : "—" },
                  { label: "Sangue", value: profile.bloodType || "—" },
                ].map((stat, i) => (
                  <View
                    key={stat.label}
                    className={`flex-1 items-center py-2 ${i < 2 ? "border-r border-[#E0E5EE]" : ""}`}
                  >
                    <Text className="font-poppins-medium text-[15px] text-[#2D2640]">{stat.value}</Text>
                    <Text className="font-poppins-regular text-[11px] text-[#717182]">{stat.label}</Text>
                  </View>
                ))}
              </View>
            </View>

            {/* Section title */}
            <Text className="mb-3 font-poppins-medium text-[15px] text-[#6E6E6E]">
              Informações Clínicas
            </Text>

            <View className="gap-3">
              {/* Informações Básicas */}
              <InfoCard
                icon={<User size={16} color="#3B82F6" strokeWidth={2} />}
                iconBg="#DBEAFE"
                title="Informações Básicas"
                lines={[
                  profile.name && `Nome: ${profile.name}`,
                  profile.age && `Idade: ${profile.age} anos`,
                  profile.bloodType && `Tipo sanguíneo: ${profile.bloodType}`,
                  profile.supportLevel && `Nível de suporte: ${profile.supportLevel}`,
                  profile.diagnoses && `Diagnósticos: ${profile.diagnoses}`,
                ].filter(Boolean) as string[]}
                onEdit={() =>
                  openEdit("Informações Básicas", [
                    { key: "name", label: "Nome completo" },
                    { key: "age", label: "Idade" },
                    { key: "bloodType", label: "Tipo sanguíneo" },
                    { key: "supportLevel", label: "Nível de suporte" },
                    { key: "diagnoses", label: "Diagnósticos", multiline: true },
                  ], {
                    name: profile.name,
                    age: profile.age,
                    bloodType: profile.bloodType,
                    supportLevel: profile.supportLevel,
                    diagnoses: profile.diagnoses,
                  })
                }
              />

              {/* Sensibilidades Sensoriais */}
              <InfoCard
                icon={<BookOpen size={16} color="#D97706" strokeWidth={2} />}
                iconBg="#FEF3C6"
                title="Sensibilidades Sensoriais"
                lines={
                  profile.sensorySensitivities
                    ? profile.sensorySensitivities.split("\n").filter(Boolean)
                    : ["Nenhuma informação adicionada."]
                }
                onEdit={() =>
                  openEdit("Sensibilidades Sensoriais", [
                    { key: "sensorySensitivities", label: "Sensibilidades", multiline: true },
                  ], { sensorySensitivities: profile.sensorySensitivities })
                }
              />

              {/* Preferências de Comunicação */}
              <InfoCard
                icon={<Stethoscope size={16} color="#9333EA" strokeWidth={2} />}
                iconBg="#F3E8FF"
                title="Preferências de Comunicação"
                lines={
                  profile.communicationPreferences
                    ? profile.communicationPreferences.split("\n").filter(Boolean)
                    : ["Nenhuma informação adicionada."]
                }
                onEdit={() =>
                  openEdit("Preferências de Comunicação", [
                    { key: "communicationPreferences", label: "Preferências", multiline: true },
                  ], { communicationPreferences: profile.communicationPreferences })
                }
              />

              {/* Medicamentos & Alergias */}
              <InfoCard
                icon={<Pill size={16} color="#E11D48" strokeWidth={2} />}
                iconBg="#FFE4E6"
                title="Medicamentos & Alergias"
                lines={
                  profile.medications
                    ? profile.medications.split("\n").filter(Boolean)
                    : ["Nenhuma informação adicionada."]
                }
                onEdit={() =>
                  openEdit("Medicamentos & Alergias", [
                    { key: "medications", label: "Medicamentos e alergias", multiline: true },
                  ], { medications: profile.medications })
                }
              />

              {/* Contatos de Emergência */}
              <InfoCard
                icon={<Phone size={16} color="#16A34A" strokeWidth={2} />}
                iconBg="#DCFCE7"
                title="Contatos de Emergência"
                lines={[
                  profile.contactName && `${profile.contactRelationship || "Contato"}: ${profile.contactName}${profile.contactPhone ? ` • ${profile.contactPhone}` : ""}`,
                ].filter(Boolean) as string[]}
                onEdit={() =>
                  openEdit("Contatos de Emergência", [
                    { key: "contactName", label: "Nome do contato" },
                    { key: "contactPhone", label: "Telefone" },
                    { key: "contactRelationship", label: "Parentesco" },
                  ], {
                    contactName: profile.contactName,
                    contactPhone: profile.contactPhone,
                    contactRelationship: profile.contactRelationship,
                  })
                }
              />

              {/* Documentos Vinculados */}
              <InfoCard
                icon={<FileText size={16} color="#0EA5E9" strokeWidth={2} />}
                iconBg="#DFF2FE"
                title="Documentos Vinculados"
                lines={[]}
              >
                <View className="gap-2 mt-1">
                  {DOC_CATEGORIES.map((cat) => (
                    <DocSlot
                      key={cat.key}
                      label={cat.label}
                      iconBg={cat.iconBg}
                      file={profile.documents?.[cat.key] ?? null}
                      onUpload={(file) => patch({ documents: { ...profile.documents, [cat.key]: file } })}
                      onRemove={() => patch({ documents: { ...profile.documents, [cat.key]: null } })}
                    />
                  ))}
                </View>
              </InfoCard>
            </View>

            {/* QR Code section */}
            <Text className="mt-5 mb-3 font-poppins-medium text-[15px] text-[#6E6E6E]">
              QR Code de Emergência
            </Text>
            <View className="rounded-[20px] border border-[#E8E8E8] bg-white p-4 gap-4">
              <View className="flex-row gap-4 items-center">
                <View className="rounded-[12px] overflow-hidden bg-white p-1">
                  <QRCode
                    value={buildQRPayload(profile)}
                    size={100}
                    color="#2D2640"
                    backgroundColor="white"
                  />
                </View>
                <View className="flex-1 flex-row items-start gap-2">
                  <Lock size={13} color="#717182" strokeWidth={2} style={{ marginTop: 2 }} />
                  <Text className="flex-1 font-poppins-regular text-[12px] text-[#717182] leading-[18px]">
                    O QR Code exibe apenas informações essenciais de segurança. Dados sensíveis são protegidos.
                  </Text>
                </View>
              </View>
              <Pressable
                onPress={() => Share.share({ message: buildQRPayload(profile), title: `Perfil de Emergência — ${profile.name}` })}
                className="h-[52px] items-center justify-center rounded-full bg-[#AECBEB]"
              >
                <Text className="font-poppins-medium text-[17px] text-[#2D2640]">
                  Compartilhar QR Code
                </Text>
              </Pressable>
            </View>
          </ScrollView>
        </View>
      </View>

      {editModal && (
        <EditModal
          title={editModal.title}
          fields={editModal.fields}
          values={editModal.values}
          visible
          onClose={() => setEditModal(null)}
          onSave={handleSaveEdit}
        />
      )}
    </>
  );
}
