import { Image as ExpoImage, type ImageSource } from "expo-image";
import { Pressable, Text, View } from "react-native";
import { ChevronRight } from "lucide-react-native";

/** @rodrigoSandler — BACKEND: `status` e `lastLocation` devem vir da API (conexão do dispositivo + geolocalização). */
type ChildDocumentCardProps = {
  imageUrl?: ImageSource | string;
  name: string;
  status: string;
  lastLocation: string;
  onPress?: () => void;
};

export function ChildDocumentCard({
  imageUrl,
  name,
  status,
  lastLocation,
  onPress,
}: ChildDocumentCardProps) {
  return (
    <Pressable
      onPress={onPress}
      className="flex-row items-center justify-between rounded-[24px] bg-white p-4 h-[96px] w-[361px]"
    >
      <View className="flex-row items-center gap-4">
        <View className="h-[64px] w-[64px] overflow-hidden rounded-full border-[3px] border-[#DDE8BF]">
          <ExpoImage
            source={
              imageUrl
                ? imageUrl
                : require("@/assets/images/mocks/liam.jpg")
            }
            className="h-full w-full"
            contentFit="cover"
          />
        </View>

        <View className="gap-1">
          <Text className="text-[18px] font-poppins-medium text-[#2D2640]">
            {name}
          </Text>

          <Text className={`text-[10px] font-poppins-regular ${status === "Conectado" ? "text-[#008236]" : "text-[#717182]"}`}>
            {status}
          </Text>

          <Text className="text-[10px] font-poppins-regular text-[#717182]">
            Último local: {lastLocation}
          </Text>
        </View>
      </View>

      <ChevronRight size={22} color="#A3A3A3" strokeWidth={3} />
    </Pressable>
  );
}