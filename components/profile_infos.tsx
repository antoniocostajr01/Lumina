import React, { useState } from "react";
import { Alert, Image, Pressable, Text, View } from "react-native";
import * as ImagePicker from "expo-image-picker";

type ProfileInfoCardProps = {
    name: string;
    email: string;
    initialImageUri?: string;
    onImageChange?: (uri: string) => void;
};

export function ProfileInfoCard({
    name,
    email,
    initialImageUri,
    onImageChange,
}: ProfileInfoCardProps) {
    const [imageUri, setImageUri] = useState<string | undefined>(initialImageUri);

    async function handleTakePhoto() {
        const permission = await ImagePicker.requestCameraPermissionsAsync();

        if (!permission.granted) {
            Alert.alert(
                "Permissão necessária",
                "Você precisa permitir o acesso à câmera para adicionar uma foto de perfil."
            );
            return;
        }

        const result = await ImagePicker.launchCameraAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.8,
        });

        if (!result.canceled) {
            const uri = result.assets[0].uri;

            setImageUri(uri);
            // @rodrigoSandler — BACKEND: upload da foto (multipart) e atualizar avatar do usuário na API.
            onImageChange?.(uri);
        }
    }

    return (
        <View className="items-center gap-4">
            <Pressable onPress={handleTakePhoto} className="">
                <View className="h-32 w-32 items-center justify-center rounded-full bg-gray-200">
                    {imageUri ? (
                        <Image
                            source={{ uri: imageUri }}
                            className="h-32 w-32 rounded-full"
                            resizeMode="cover"
                        />
                    ) : (
                        <Text className="text-4xl">📷</Text>
                    )}
                </View>

                <View className="absolute bottom-1 right-1 h-9 w-9 items-center justify-center rounded-full bg-blue-600">
                    <Text className="text-lg text-white">+</Text>
                </View>
            </Pressable>

            <View className="gap-2">
                <Text className="text-center text-[24px] font-poppins-medium text-black">
                    {name}
                </Text>

                <Text className="text-center text-[17px] font-poppins-medium text-[#6B6B6B]">
                   {email}
                </Text>
            </View>
        </View>
    );
}