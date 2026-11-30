import { ArrowLeft } from "lucide-react-native";
import { router, Stack, useLocalSearchParams } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { cssInterop } from "nativewind";
import { LawExpandedCard } from "@/components/law_card";
// @rodrigoSandler — BACKEND: GET /laws/:id (ou equivalente) usando o param `id` da rota.
import { lawsMock } from "@/utils/mocks/laws";
import { Image as ExpoImage } from "expo-image";

cssInterop(ExpoImage, {
  className: "style",
});

export default function LawDetailsScreen() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();

  // @rodrigoSandler — BACKEND: remover lookup no mock; tratar loading/404 da API.
  const law = lawsMock.direitosAutistas.find((item) => item.id === id);

  if (!law) {
    return (
      <>
        <Stack.Screen options={{ headerShown: false }} />

        {/* <ScrollView> */}
          <View className="flex-1 bg-[#F7F7F7]">
            <ExpoImage
              source={require("@/assets/images/profile_background.png")}
              className="absolute left-0 top-0 z-0 h-[320px] w-full"
              contentFit="cover"
              pointerEvents="none"
            />

            <View
              className="z-10 flex-1 gap-8 px-4"
              style={{
                paddingTop: insets.top + 32,
                paddingBottom: insets.bottom,
              }}
            >
              <Pressable
                onPress={() => router.back()}
                className="mb-6 h-10 w-10 items-center justify-center rounded-full bg-white"
              >
                <ArrowLeft size={22} color="#29243D" />
              </Pressable>

              <Text className="font-poppins-semibold text-[22px] text-[#29243D]">
                Lei não encontrada
              </Text>

              <Text className="mt-2 font-poppins-regular text-[15px] text-[#6F6F6F]">
                Não encontramos nenhuma lei com esse identificador.
              </Text>
            </View>
          </View>
        {/* </ScrollView> */}
      </>
    );
  }

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />

      <View className="flex-1 bg-[#F7F7F7]">
        <ExpoImage
          source={require("@/assets/images/profile_background.png")}
          className="absolute left-0 top-0 z-0 h-[320px] w-full"
          contentFit="cover"
          pointerEvents="none"
        />

        <View
          className="z-10 flex-1 px-4"
          style={{ paddingTop: insets.top + 24 }}
        >
          <View className="flex flex-row items-center justify-between pb-8">
            <Pressable
              onPress={() => router.back()}
              className="h-12 w-12 items-center justify-center rounded-full bg-white"
            >
              <ArrowLeft size={22} color="#29243D" />
            </Pressable>
            <Text className="text-[#2D2640] font-poppins-semibold text-[24px]">
              Leis e Direitos
            </Text>

            <View className="h-12 w-12" />
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            className="flex-1"
            contentContainerClassName="gap-4 pb-4"
            contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}
          >
            <LawExpandedCard law={law} />
          </ScrollView>
        </View>
      </View>
    </>
  );
}