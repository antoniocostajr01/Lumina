import { useState } from "react";
import { View, Text } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Image as ExpoImage } from "expo-image";
import { cssInterop } from "nativewind";
import { router } from "expo-router";

import { ProfileInfoCard } from "@/components/profile_infos";
import { ProfileOptionItem } from "@/components/profile_option_item";
import {
    Mail,
    MessageCircle,
    RadioTower,
    Share,
    Volume2,
} from "lucide-react-native";

cssInterop(ExpoImage, {
    className: "style",
});

export default function ProfileScreen() {
    const insets = useSafeAreaInsets();

    // @rodrigoSandler — BACKEND: carregar preferências do usuário (GET) e persistir ao alternar (PATCH).
    const [deviceDistance, setDeviceDistance] = useState(false);
    const [notifications, setNotifications] = useState(true);
    const [audioMonitoring, setAudioMonitoring] = useState(true);

    return (
        <View className="flex-1 bg-[#F7F7F7]">
            <ExpoImage
                source={require("@/assets/images/profile_background.png")}
                className="absolute left-0 top-0 z-0 h-[320px] w-full"
                contentFit="cover"
                pointerEvents="none"
            />

            <View
                className="z-10 flex-1 items-center justify-center gap-8 px-4"
                style={{
                    paddingTop: insets.top + 32,
                    paddingBottom: insets.bottom,
                }}
            >
                {/* @rodrigoSandler — BACKEND: GET usuário logado (nome, email, avatar) e passar para ProfileInfoCard. */}
                <ProfileInfoCard
                    name="Maristela Silva"
                    email="maristelasilva@gmail.com"
                />

                <View className="gap-6">
                    <View className="gap-2">
                        <Text className="font-poppins-medium text-[14px] text-[#6B6B6B]">
                            Ativações
                        </Text>

                        <View className="gap-1">
                            <View className="h-[57px] w-[361px]">
                                <ProfileOptionItem
                                    icon={RadioTower}
                                    text="Distância do dispositivo"
                                    type="toggle"
                                    value={deviceDistance}
                                    onValueChange={setDeviceDistance}
                                />
                            </View>

                            <View className="h-[57px] w-[361px]">
                                <ProfileOptionItem
                                    icon={MessageCircle}
                                    text="Notificações"
                                    type="toggle"
                                    value={notifications}
                                    onValueChange={setNotifications}
                                />
                            </View>

                            <View className="h-[57px] w-[361px]">
                                <ProfileOptionItem
                                    icon={Volume2}
                                    text="Monitoramento de Áudio"
                                    type="toggle"
                                    value={audioMonitoring}
                                    onValueChange={setAudioMonitoring}
                                />
                            </View>
                        </View>
                    </View>

                    <View className="gap-2">
                        <Text className="font-poppins-medium text-[14px] text-[#6B6B6B]">
                            Compartilhar
                        </Text>

                        <View className="h-[57px] w-[361px]">
                            <ProfileOptionItem
                                icon={Share}
                                text="Compartilhar Aplicativo"
                                type="navigation"
                                // @rodrigoSandler — BACKEND: fluxo de compartilhamento (deep link / invite) — hoje só navega para home.
                                onPress={() => router.push("/")}
                            />
                        </View>
                    </View>

                    <View className="gap-2">
                        <Text className="font-poppins-medium text-[14px] text-[#6B6B6B]">
                            Contato
                        </Text>

                        <View className="h-[57px] w-[361px]">
                            <ProfileOptionItem
                                icon={Mail}
                                text="Enviar Feedback"
                                type="navigation"
                                // @rodrigoSandler — BACKEND: abrir formulário/modal e POST feedback (ex.: POST /feedback).
                                onPress={() => router.push("/")}
                            />
                        </View>
                    </View>
                </View>
            </View>
        </View>
    );
}