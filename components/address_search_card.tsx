import type { GeocodeSuggestion } from "@/utils/geocode_address";
import { X } from "lucide-react-native";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  Text,
  useWindowDimensions,
  View,
} from "react-native";

import { SearchBar } from "@/components/search_bar";

type AddressSearchCardProps = {
  value: string;
  onChangeText: (text: string) => void;
  onSubmitEditing?: () => void;
  onMicPress?: () => void;
  suggestions?: GeocodeSuggestion[];
  suggestionsLoading?: boolean;
  onSelectSuggestion?: (item: GeocodeSuggestion) => void;
  onDismissSuggestions?: () => void;
};

export function AddressSearchCard({
  value,
  onChangeText,
  onSubmitEditing,
  onMicPress,
  suggestions = [],
  suggestionsLoading = false,
  onSelectSuggestion,
  onDismissSuggestions,
}: AddressSearchCardProps) {
  const { height: windowHeight } = useWindowDimensions();

  const showResults =
    suggestionsLoading || suggestions.length > 0;

  return (
    <View className="w-full gap-2">
      <View className="h-[44px]">
        <SearchBar
          value={value}
          onChangeText={onChangeText}
          placeholder="Pesquise a área segura"
          onSubmitEditing={onSubmitEditing}
          rightIcon={true}
        />
      </View>

      {showResults ? (
        <View className="gap-2 overflow-hidden rounded-[16px] border border-[#D9D8E0] bg-white px-4 py-2 shadow-md">
          <View className="flex-row items-center justify-between">
            <Text className="font-poppins-medium text-[15px] text-[#727272]">
              {suggestionsLoading ? "Buscando…" : "Toque no endereço"}
            </Text>
            {!suggestionsLoading && suggestions.length > 0 ? (
              <Pressable
                onPress={onDismissSuggestions}
                className="h-9 w-9 items-center justify-center rounded-full bg-[#F2F2F5]"
                hitSlop={10}
              >
                <X size={18} color="#2D2640" />
              </Pressable>
            ) : null}
          </View>

          {suggestionsLoading ? (
            <View className="items-center py-6">
              <ActivityIndicator size="small" color="#005B87" />
            </View>
          ) : (
            <FlatList
              data={suggestions}
              keyExtractor={(item) => item.id}
              scrollEnabled={suggestions.length > 3}
              keyboardShouldPersistTaps="handled"
              style={{ maxHeight: windowHeight * 0.28, backgroundColor: "#FFFFFF" }}
              renderItem={({ item }) => (
                <Pressable
                  onPress={() => onSelectSuggestion?.(item)}
                  className="border-b border-[#ECECEF] py-2.5 active:bg-[#F7F7F9]"
                >
                  <Text
                    className="font-poppins-regular text-[14px] text-[#2D2640]"
                    numberOfLines={3}
                  >
                    {item.label}
                  </Text>
                </Pressable>
              )}
            />
          )}
        </View>
      ) : null}
    </View>
  );
}
