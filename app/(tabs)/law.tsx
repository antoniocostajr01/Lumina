import { Image as ExpoImage } from "expo-image";
import { cssInterop } from "nativewind";
import { useMemo, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { SearchBar } from "@/components/search_bar";
import { LawCompactCard } from "@/components/law_card";
// @rodrigoSandler — BACKEND: buscar leis da API em vez de `lawsMock` (lista + filtros).
import { lawsMock } from "@/utils/mocks/laws";
import { router } from "expo-router";

cssInterop(ExpoImage, {
  className: "style",
});

const searchOptions = [
  "Escola",
  "Saúde",
  "Terapias",
  "BPC",
  "Benefícios",
  "Isenção",
  "Carteirinha",
  "Trabalho",
  "Acessibilidade",
];

function normalizeText(text: string) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function getSearchableText(value: unknown): string {
  if (value === null || value === undefined) {
    return "";
  }

  if (typeof value === "string" || typeof value === "number") {
    return String(value);
  }

  if (Array.isArray(value)) {
    return value.map(getSearchableText).join(" ");
  }

  if (typeof value === "object") {
    return Object.values(value).map(getSearchableText).join(" ");
  }

  return "";
}

export default function TabTwoScreen() {
  const insets = useSafeAreaInsets();

  const [search, setSearch] = useState("");
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);

  function handleToggleOption(option: string) {
    setSelectedOptions((currentOptions) => {
      const alreadySelected = currentOptions.includes(option);

      if (alreadySelected) {
        return currentOptions.filter((item) => item !== option);
      }

      return [...currentOptions, option];
    });
  }

  function handleClearFilters() {
    setSelectedOptions([]);
  }

  const filteredLaws = useMemo(() => {
    const normalizedSearch = normalizeText(search);

    const normalizedSelectedOptions = selectedOptions.map((option) =>
      normalizeText(option)
    );

    // @rodrigoSandler — BACKEND: preferir busca/filtro no servidor (query params) se o volume crescer.
    return lawsMock.direitosAutistas.filter((law) => {
      const lawText = normalizeText(getSearchableText(law));

      const matchesSearch =
        normalizedSearch.length === 0 || lawText.includes(normalizedSearch);

      const matchesAnySelectedFilter =
        normalizedSelectedOptions.length === 0 ||
        normalizedSelectedOptions.some((option) => lawText.includes(option));

      return matchesSearch && matchesAnySelectedFilter;
    });
  }, [search, selectedOptions]);

  return (
    <ScrollView>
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
          <View className="gap-0">
            <Text className="font-poppins-semibold text-[24px]">
              Leis e Direitos
            </Text>

            <Text className="font-poppins-regular text-[14px] text-[#6F6F6F]">
              Saiba como agir em cada situação do dia a dia.
            </Text>
          </View>

          <View className="h-[44px]">
            <SearchBar
              value={search}
              onChangeText={setSearch}
              placeholder="Buscar por tema, direito ou lei"
              onSubmitEditing={() => {
                // @rodrigoSandler — BACKEND: disparar busca na API (ex.: GET /laws?q=) em vez de só filtrar local.
                console.log("Buscar:", search);
              }}
            />
          </View>

          <View className="gap-2">
            <View className="flex-row items-center justify-between">
              <Text className="text-[#2D2640] font-poppins-medium text-[17px]">
                Mais Buscadas
              </Text>

              {selectedOptions.length > 0 && (
                <Pressable onPress={handleClearFilters}>
                  <Text className="font-poppins-medium text-[13px] text-[#7F96C8]">
                    Limpar filtros
                  </Text>
                </Pressable>
              )}
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              className="w-full"
              contentContainerClassName="gap-2"
            >
              {searchOptions.map((option) => {
                const isSelected = selectedOptions.includes(option);

                return (
                  <Pressable
                    key={option}
                    onPress={() => handleToggleOption(option)}
                    className={`self-start rounded-full border-[2px] px-4 py-2 ${
                      isSelected
                        ? "border-[#7F96C8] bg-[#AECBEB]"
                        : "border-[#7F96C8] bg-white"
                    }`}
                  >
                    <Text
                      className={`font-poppins-medium text-[14px] ${
                        isSelected ? "text-[#2D2640]" : "text-[#6F6F6F]"
                      }`}
                    >
                      {option}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>
          </View>

          <View className="gap-2">
            <View className="flex flex-row justify-between">
              <Text className="font-poppins-medium text-[17px] text-[#2D2640]">
                Todas as Leis
              </Text>

              <Text className="text-[#A5A5A5] font-poppins-medium text-[14px]">
                {filteredLaws.length} leis
              </Text>
            </View>

            <View className="gap-2">
              {filteredLaws.length > 0 ? (
                filteredLaws.map((law) => (
                  <LawCompactCard
                    key={law.id}
                    law={law}
                    onPress={() => router.push(`../${law.id}`)}
                  />
                ))
              ) : (
                <Text className="font-poppins-regular text-[14px] text-[#6F6F6F]">
                  Nenhuma lei encontrada para essa busca.
                </Text>
              )}
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}