import { BottomSheetScrollView } from "@gorhom/bottom-sheet";
import { MoreHorizontal } from "lucide-react-native";
import {
  ImageSourcePropType,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";

import { PersonFilterCard, type PersonColorTheme } from "@/components/person_filter_card";
import { SmallLocationCard } from "./smallLocationCard";

export type ChildOption = {
  id: string;
  name: string;
  image: ImageSourcePropType;
  colorTheme?: PersonColorTheme;
};

export type SafeAreaOption = {
  id: string;
  title: string;
};

type MapChildrenSelectorCardProps = {
  childrenOptions: ChildOption[];
  selectedChildId: string | null;
  onSelectChild: (childId: string | null) => void;
  safeAreas: SafeAreaOption[];
  onSafeAreaPress?: (safeAreaId: string) => void;
  onSafeAreaMenuPress?: (safeAreaId: string) => void;
  onOptionsPress?: () => void;
};

export function MapChildrenSelectorCard({
  childrenOptions,
  selectedChildId,
  onSelectChild,
  safeAreas,
  onSafeAreaPress,
  onSafeAreaMenuPress,
  onOptionsPress,
}: MapChildrenSelectorCardProps) {
  const isAllSelected = selectedChildId === null;

  return (
    <View className="flex-1 w-full gap-4 px-6 pb-4">
      <BottomSheetScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        nestedScrollEnabled
        contentContainerClassName="gap-2 pb-2"
      >
        <View className="flex-row items-start justify-between">
          <View className="flex-1 gap-1">
            <Text className="font-poppins-medium text-[20px] text-[#2D2640]">
              Mapa
            </Text>

            <Text className="font-poppins-regular text-[12px] text-[#A5A5A5]">
              Acompanhe as localizações em tempo real
            </Text>
          </View>

          <Pressable
            onPress={onOptionsPress}
            className="h-10 w-10 items-center justify-center"
          >
            <MoreHorizontal size={25} color="#29243D" strokeWidth={3} />
          </Pressable>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="w-full"
          contentContainerClassName="gap-5 pr-2"
        >
          <PersonFilterCard
            name="Todos"
            selected={isAllSelected}
            onPress={() => onSelectChild(null)}
          />

          {childrenOptions.map((child) => (
            <PersonFilterCard
              key={child.id}
              name={child.name}
              image={child.image}
              selected={selectedChildId === child.id}
              colorTheme={child.colorTheme}
              onPress={() => onSelectChild(child.id)}
            />
          ))}
        </ScrollView>

        <Text className="text-[#2D2640] text-[17px] font-poppins-medium">
          Áreas Seguras
        </Text>
        {safeAreas.map((area) => (
          <SmallLocationCard
            key={area.id}
            title={area.title}
            onPress={() => onSafeAreaPress?.(area.id)}
            onMenuPress={() => onSafeAreaMenuPress?.(area.id)}
          />
        ))}
      </BottomSheetScrollView>
    </View>
  );
}