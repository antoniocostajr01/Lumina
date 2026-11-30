import { Image as ExpoImage } from "expo-image";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import { Camera, ChevronDown } from "lucide-react-native";
import { cssInterop } from "nativewind";
import { useEffect, useState } from "react";
import {
  Keyboard,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ClinicalInfoStep } from "@/components/clinical_info_step";
import { ProfileStepHeader } from "@/components/profile_step_header";
import { SecurityStep } from "@/components/security_step";
import { DocumentsStep } from "@/components/documents_step";
import type { ProfileDocuments } from "@/utils/child-profiles";
import { makeId, saveProfile } from "@/utils/child-profiles";

cssInterop(ExpoImage, {
  className: "style",
});

const bloodTypes = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

export default function AddProfileDocumentScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [supportLevel, setSupportLevel] = useState("");
  const [age, setAge] = useState("");
  const [bloodType, setBloodType] = useState("");
  const [diagnoses, setDiagnoses] = useState("");
  const [sensorySensitivities, setSensorySensitivities] = useState("");
  const [communicationPreferences, setCommunicationPreferences] = useState("");
  const [contactName, setContactName] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactRelationship, setContactRelationship] = useState("");
  const [medications, setMedications] = useState("");
  const [documents, setDocuments] = useState<ProfileDocuments>({
    identification: null,
    medicalReports: null,
    ciptea: null,
  });
  const [bloodTypeModalVisible, setBloodTypeModalVisible] = useState(false);
  const [keyboardVisible, setKeyboardVisible] = useState(false);

  // Acompanha a visibilidade do teclado para encostar o rodapé (botões) logo
  // acima dele, sem o vão da safe area quando o teclado está aberto.
  useEffect(() => {
    const showEvent = Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow";
    const hideEvent = Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide";
    const showSub = Keyboard.addListener(showEvent, () => setKeyboardVisible(true));
    const hideSub = Keyboard.addListener(hideEvent, () => setKeyboardVisible(false));
    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  const canContinueStep1 =
    name.trim().length > 0 &&
    supportLevel.trim().length > 0 &&
    age.trim().length > 0 &&
    bloodType.trim().length > 0 &&
    diagnoses.trim().length > 0;

  async function handlePickImage() {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  }

  function handleContinueStep1() {
    if (!canContinueStep1) {
      return;
    }

    setStep(2);
  }

  function handleSkipStep2() {
    setStep(3);
  }

  function handleContinueStep2() {
    setStep(3);
  }

  function handleSkipStep3() {
    setStep(4);
  }

  function handleContinueStep3() {
    setStep(4);
  }

  async function persistAndFinish() {
    await saveProfile({
      id: makeId(),
      name: name.trim(),
      imageUri,
      supportLevel: supportLevel.trim(),
      age: age.trim(),
      bloodType,
      diagnoses: diagnoses.trim(),
      sensorySensitivities: sensorySensitivities.trim(),
      communicationPreferences: communicationPreferences.trim(),
      contactName: contactName.trim(),
      contactPhone: contactPhone.trim(),
      contactRelationship: contactRelationship.trim(),
      medications: medications.trim(),
      documents,
      createdAt: new Date().toISOString(),
    });
    router.back();
  }

  function handleSkipStep4() { persistAndFinish(); }
  function handleContinueStep4() { persistAndFinish(); }

  function handleBack() {
    if (step === 4) { setStep(3); return; }
    if (step === 3) { setStep(2); return; }
    if (step === 2) { setStep(1); return; }
    router.back();
  }

  return (
    <View className="flex-1 bg-[#F7F7F7]">
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
          <View className="flex-1 justify-between px-4 pt-9">
            <ScrollView
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
              contentContainerClassName="gap-8 pb-4"
            >
              <ProfileStepHeader
                currentStep={step}
                onBack={handleBack}
                onClose={() => router.back()}
              />

              {step === 1 ? (
                <>
                  <View>
                    <Text className="font-poppins-medium text-[17px] text-black">
                      Identificação
                    </Text>

                    <Text className="max-w-[300px] font-poppins-regular text-[12px] text-[#646669]">
                      Adicione uma foto e um nome para facilitar o
                      reconhecimento.
                    </Text>
                  </View>

                  <View className="items-center">
                    <View className="relative">
                      <View className="h-[124px] w-[124px] overflow-hidden rounded-full bg-[#E8EEF5]">
                        <ExpoImage
                          source={
                            imageUri
                              ? { uri: imageUri }
                              : require("@/assets/images/empty-state-kid.png")
                          }
                          className="h-full w-full"
                          contentFit="cover"
                        />
                      </View>

                      <Pressable
                        onPress={handlePickImage}
                        className="absolute bottom-0 right-0 h-[35px] w-[35px] items-center justify-center rounded-full border-[2px] border-[#A9CEF7] bg-white"
                      >
                        <Camera size={25} color="white" fill="#2D2640" />
                      </Pressable>
                    </View>
                  </View>

                  <View className="gap-6">
                    <View className="flex-row justify-between">
                      <View>
                        <Text className="font-poppins-semibold text-[17px] text-[#000000]">
                          Nome Completo
                        </Text>

                        <TextInput
                          value={name}
                          onChangeText={setName}
                          placeholder="Ex: Luiza Menezes Rebello"
                          placeholderTextColor="#B9BBC2"
                          className="pl-1 h-[52px] w-[213px] rounded-[15px] border border-[#C3D4EC] bg-[#F3F8FC] font-poppins-medium text-[15px] text-[#2F2944]"
                        />
                      </View>

                      <View>
                        <Text
                          numberOfLines={1}
                          className="font-poppins-semibold text-[17px] text-[#000000]"
                        >
                          Nível de Suporte
                        </Text>

                        <TextInput
                          value={supportLevel}
                          onChangeText={setSupportLevel}
                          placeholder="Ex: 2"
                          placeholderTextColor="#B9BBC2"
                          keyboardType="number-pad"
                          className="pl-1 h-[52px] w-[132px] rounded-[15px] border border-[#C3D4EC] bg-[#F3F8FC] font-poppins-medium text-[14px] text-[#2F2944]"
                        />
                      </View>
                    </View>

                    <View className="flex-row justify-between">
                      <View className="flex-1">
                        <Text
                          numberOfLines={1}
                          className="font-poppins-semibold text-[17px] text-[#000000]"
                        >
                          Idade
                        </Text>

                        <TextInput
                          value={age}
                          onChangeText={setAge}
                          placeholder="Ex: 8"
                          placeholderTextColor="#B9BBC2"
                          keyboardType="number-pad"
                          className="pl-1 h-[52px] w-[170px] rounded-[15px] border border-[#C3D4EC] bg-[#F3F8FC] font-poppins-medium text-[14px] text-[#2F2944]"
                        />
                      </View>

                      <View>
                        <Text
                          numberOfLines={1}
                          className="font-poppins-semibold text-[17px] text-[#000000]"
                        >
                          Tipo sanguíneo
                        </Text>

                        <Pressable
                          onPress={() => setBloodTypeModalVisible(true)}
                          className="pl-1 h-[52px] w-[170px] rounded-[15px] border border-[#C3D4EC] bg-[#F3F8FC] font-poppins-medium text-[15px] text-[#2F2944] justify-center"
                        >
                          <View className="px-4 flex flex-row justify-between">
                            <Text
                              className={`font-poppins-medium text-[14px] ${
                                bloodType
                                  ? "text-[#2F2944]"
                                  : "text-[#B9BBC2]"
                              }`}
                            >
                              {bloodType || "Selecionar"}
                            </Text>

                            <ChevronDown
                              size={20}
                              color="#999999"
                              strokeWidth={2}
                            />
                          </View>
                        </Pressable>
                      </View>
                    </View>

                    <View>
                      <Text
                        numberOfLines={1}
                        className="font-poppins-semibold text-[17px] text-[#000000]"
                      >
                        Diagnósticos
                      </Text>

                      <TextInput
                        value={diagnoses}
                        onChangeText={setDiagnoses}
                        placeholder="Ex: Transtorno do Espectro Autista (TEA), TDAH..."
                        placeholderTextColor="#B9BBC2"
                        className="pl-1 h-[52px] w-full rounded-[15px] border border-[#C3D4EC] bg-[#F3F8FC] font-poppins-medium text-[14px] text-[#2F2944]"
                      />
                    </View>
                  </View>
                </>
              ) : step === 2 ? (
                <ClinicalInfoStep
                  sensorySensitivities={sensorySensitivities}
                  communicationPreferences={communicationPreferences}
                  onChangeSensorySensitivities={setSensorySensitivities}
                  onChangeCommunicationPreferences={setCommunicationPreferences}
                />
              ) : step === 3 ? (
                <SecurityStep
                  contactName={contactName}
                  contactPhone={contactPhone}
                  contactRelationship={contactRelationship}
                  medications={medications}
                  onChangeContactName={setContactName}
                  onChangeContactPhone={setContactPhone}
                  onChangeContactRelationship={setContactRelationship}
                  onChangeMedications={setMedications}
                />
              ) : (
                <DocumentsStep
                  documents={documents}
                  onChangeDocuments={setDocuments}
                />
              )}
            </ScrollView>

            <View
              className={step !== 1 ? "flex-row gap-4" : "items-center"}
              style={{ paddingBottom: keyboardVisible ? 12 : Math.max(insets.bottom, 16) }}
            >
              {step === 2 ? (
                <>
                  <Pressable
                    onPress={handleSkipStep2}
                    className="h-[41px] flex-1 items-center justify-center rounded-[24px] border border-[#79AEEB] bg-white"
                  >
                    <Text className="font-poppins-medium text-[17px] text-[#79AEEB]">
                      Pular
                    </Text>
                  </Pressable>

                  <Pressable
                    onPress={handleContinueStep2}
                    className="h-[41px] flex-1 items-center justify-center rounded-[24px] bg-[#79AEEB]"
                  >
                    <Text className="font-poppins-medium text-[17px] text-white">
                      Continuar
                    </Text>
                  </Pressable>
                </>
              ) : step === 3 ? (
                <>
                  <Pressable
                    onPress={handleSkipStep3}
                    className="h-[41px] flex-1 items-center justify-center rounded-[24px] border border-[#79AEEB] bg-white"
                  >
                    <Text className="font-poppins-medium text-[17px] text-[#79AEEB]">
                      Pular
                    </Text>
                  </Pressable>

                  <Pressable
                    onPress={handleContinueStep3}
                    className="h-[41px] flex-1 items-center justify-center rounded-[24px] bg-[#79AEEB]"
                  >
                    <Text className="font-poppins-medium text-[17px] text-white">
                      Continuar
                    </Text>
                  </Pressable>
                </>
              ) : step === 4 ? (
                <>
                  <Pressable
                    onPress={handleSkipStep4}
                    className="h-[41px] flex-1 items-center justify-center rounded-[24px] border border-[#79AEEB] bg-white"
                  >
                    <Text className="font-poppins-medium text-[17px] text-[#79AEEB]">
                      Pular
                    </Text>
                  </Pressable>

                  <Pressable
                    onPress={handleContinueStep4}
                    className="h-[41px] flex-1 items-center justify-center rounded-[24px] bg-[#79AEEB]"
                  >
                    <Text className="font-poppins-medium text-[17px] text-white">
                      Continuar
                    </Text>
                  </Pressable>
                </>
              ) : (
                <Pressable
                  onPress={handleContinueStep1}
                  disabled={!canContinueStep1}
                  className="h-[41px] w-[148px] items-center justify-center rounded-[24px]"
                  style={{
                    backgroundColor: canContinueStep1 ? "#79AEEB" : "#CFE2F5",
                  }}
                >
                  <Text
                    className="font-poppins-medium text-[17px]"
                    style={{
                      color: canContinueStep1 ? "#FFFFFF" : "#959595",
                    }}
                  >
                    Continuar
                  </Text>
                </Pressable>
              )}
            </View>
          </View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>

      <Modal
        visible={bloodTypeModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setBloodTypeModalVisible(false)}
      >
        <Pressable
          onPress={() => setBloodTypeModalVisible(false)}
          className="flex-1 items-center justify-center bg-black/40 px-8"
        >
          <View className="w-full rounded-[28px] bg-white p-5">
            <Text className="mb-4 font-poppins-semibold text-[22px] text-[#2F2944]">
              Selecione o tipo sanguíneo
            </Text>

            <View className="flex-row flex-wrap gap-3">
              {bloodTypes.map((type) => (
                <Pressable
                  key={type}
                  onPress={() => {
                    setBloodType(type);
                    setBloodTypeModalVisible(false);
                  }}
                  className="h-[54px] min-w-[72px] items-center justify-center rounded-2xl bg-[#F3F8FC] px-5"
                >
                  <Text className="font-poppins-semibold text-[18px] text-[#2F2944]">
                    {type}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}
