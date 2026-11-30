import { AddProfileDocumentsCard } from "@/components/AddProfileDocumentsCard";
import { ChildDocumentCard } from "@/components/ChildDocumentCard";
import { useChildProfiles } from "@/hooks/useChildProfiles";
import { Image as ExpoImage } from "expo-image";
import { router, useFocusEffect } from "expo-router";
import { cssInterop } from "nativewind";
import { useCallback } from "react";
import { ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

cssInterop(ExpoImage, { className: "style" });

export default function DocumentsScreen() {
    const insets = useSafeAreaInsets();
    const { profiles, reload } = useChildProfiles();

    // Reload whenever this tab comes back into focus (e.g. after finishing onboarding)
    useFocusEffect(useCallback(() => { reload(); }, [reload]));

    return (
        <ScrollView
            className="flex-1 bg-[#F7F7F7]"
            contentContainerStyle={{ flexGrow: 1 }}
            showsVerticalScrollIndicator={false}
        >
            <View className="flex-1 bg-[#F7F7F7] items-center">
                <ExpoImage
                    source={require("@/assets/images/profile_background.png")}
                    className="absolute left-0 top-0 z-0 h-[320px] w-full"
                    contentFit="cover"
                    pointerEvents="none"
                />
                <View
                    className="z-10 flex-1 gap-8 px-4"
                    style={{ paddingTop: insets.top + 32, paddingBottom: insets.bottom }}
                >
                    <View className="gap-0">
                        <Text className="font-poppins-semibold text-[24px]">
                            Documentos
                        </Text>
                        <Text className="font-poppins-regular text-[14px] text-[#6F6F6F]">
                            Informações importantes para situações de emergência.
                        </Text>
                    </View>

                    <View className="gap-6 pt-6">
                        <AddProfileDocumentsCard
                            onPress={() => router.push("/add-profile-document")}
                        />

                        {profiles.length > 0 ? (
                            <View className="gap-2">
                                {profiles.map((profile) => (
                                    <ChildDocumentCard
                                        key={profile.id}
                                        name={profile.name}
                                        imageUrl={
                                            profile.imageUri
                                                ? { uri: profile.imageUri }
                                                : undefined
                                        }
                                        status="Conectado"
                                        lastLocation="Família Costa"
                                        onPress={() =>
                                            router.push({
                                                pathname: "/child-profile",
                                                params: { id: profile.id },
                                            })
                                        }
                                    />
                                ))}
                            </View>
                        ) : (
                            <View className="items-center py-8 gap-2">
                                <Text className="font-poppins-regular text-[14px] text-[#B0B0B8]">
                                    Nenhum perfil adicionado ainda.
                                </Text>
                                <Text className="font-poppins-regular text-[12px] text-[#C8C8D0]">
                                    Toque em "Adicionar Perfil" para começar.
                                </Text>
                            </View>
                        )}
                    </View>
                </View>
            </View>
        </ScrollView>
    );
}