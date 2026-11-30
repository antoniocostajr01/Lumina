import { AddressSearchCard } from "@/components/address_search_card";
import { ChildOutOfRangeAlertModal } from "@/components/ChildOutOfRangeAlertModal";
import {
  MapChildrenBottomSheet,
  MAP_SHEET_MEDIUM_INDEX,
  MAP_SHEET_MINI_INDEX,
} from "@/components/map_children_bottom_sheet";
import { MapChildrenSelectorCard } from "@/components/map_children_selector_card";
import { NewSafeAreaModal } from "@/components/NewSafeAreaModal";
import { PencilSquareAnimation } from "@/components/PencilSquareAnimation";
import { GeoPoint, SafeAreaMap, SafeAreaMapRef, type MapViewportPadding } from "@/components/safe_area_map";
import { useAlarmSound } from "@/hooks/useAlarmSound";
import { useGeofenceAlerts } from "@/hooks/useGeofenceAlerts";
import { useMapData } from "@/hooks/useMapData";
import { useSafeAreas } from "@/hooks/useSafeAreas";
import { searchAddressSuggestions, type GeocodeSuggestion } from "@/utils/geocode_address";
import BottomSheet from "@gorhom/bottom-sheet";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { useNavigation } from "expo-router";
import { ChevronLeft, LocateFixed, Plus } from "lucide-react-native";
import { useEffect, useMemo, useRef, useState } from "react";
import { Alert, Image, Pressable, StyleSheet, Text, View } from "react-native";
import Animated, { useAnimatedStyle, useSharedValue } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const MAP_BOTTOM_SHEET_COLLAPSED_HEIGHT = 240;
const MAP_BOTTOM_SHEET_MINI_HEIGHT = 92;
const MAP_OVERLAY_TOP_OFFSET = 32;
const MAP_SEARCH_ROW_HEIGHT = 48;
const MAP_MARKER_HEIGHT = 96;
const MAP_EDGE_CLEARANCE = 20;
const MAP_HORIZONTAL_PADDING = 48;
const RECENTER_BUTTON_SIZE = 48;
const RECENTER_BUTTON_GAP = 16;

const INITIAL_MAP_CENTER = {
  latitude: -30.108545759534405,
  longitude: -51.229910030463095,
};

function getSafeAreaCenter(polygons: GeoPoint[][]): GeoPoint | null {
  const points = polygons.flat();
  if (points.length === 0) return null;
  const totals = points.reduce(
    (acc, p) => ({ latitude: acc.latitude + p.latitude, longitude: acc.longitude + p.longitude }),
    { latitude: 0, longitude: 0 }
  );
  return { latitude: totals.latitude / points.length, longitude: totals.longitude / points.length };
}

let hasShownPencilAnimation = false;

export default function HomeScreen() {
  const navigation = useNavigation();
  const mapRef = useRef<SafeAreaMapRef>(null);
  const sheetRef = useRef<BottomSheet>(null);
  const sheetPosition = useSharedValue(0);
  const insets = useSafeAreaInsets();

  // Mantém o botão de recentralizar flutuando logo acima do topo do bottom sheet,
  // qualquer que seja o snap (mini, médio ou cheio).
  const recenterButtonStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: sheetPosition.value - RECENTER_BUTTON_SIZE - RECENTER_BUTTON_GAP },
    ],
  }));

  const tabBarHeight = useBottomTabBarHeight();
  const { childrenMarkers, childrenOptions } = useMapData();
  const { areas: savedSafeAreas, saveAreas, deleteArea } = useSafeAreas();

  // ── Auto-follow ────────────────────────────────────────────────────────────
  const userMovedRef = useRef(false);
  const hasInitialSnappedRef = useRef(false);
  const liviaPosition = childrenMarkers[0] ?? null;
  const liviaGeoPoint = liviaPosition
    ? { latitude: liviaPosition.latitude, longitude: liviaPosition.longitude }
    : null;
  const { alert: geofenceAlert, dismissAlert } = useGeofenceAlerts(savedSafeAreas, liviaGeoPoint);
  useAlarmSound(geofenceAlert !== null);

  useEffect(() => {
    if (!liviaPosition) return;
    if (!hasInitialSnappedRef.current) {
      // First fix: zoom in to 17 so the user starts close to the kid.
      hasInitialSnappedRef.current = true;
      mapRef.current?.flyTo({ latitude: liviaPosition.latitude, longitude: liviaPosition.longitude }, 17);
      return;
    }
    // Subsequent updates: just pan to the new position, preserve whatever zoom the user is at.
    if (!userMovedRef.current) {
      mapRef.current?.panTo({ latitude: liviaPosition.latitude, longitude: liviaPosition.longitude });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [liviaPosition?.latitude, liviaPosition?.longitude]);

  // ── UI state ───────────────────────────────────────────────────────────────
  const [address, setAddress] = useState("");
  const [selectedChildId, setSelectedChildId] = useState<string | null>("ba14b217-5b6c-47af-a1d3-fafd60afbbf5");
  const [mapMoved, setMapMoved] = useState(false);
  const [animationTrigger, setAnimationTrigger] = useState(0);
  const [isDrawingMode, setIsDrawingMode] = useState(false);
  const [addressResultsLoading, setAddressResultsLoading] = useState(false);
  const [addressSuggestions, setAddressSuggestions] = useState<GeocodeSuggestion[]>([]);
  const [isSafeAreaModalVisible, setIsSafeAreaModalVisible] = useState(false);
  const [safeAreaName, setSafeAreaName] = useState("");

  // ── Viewport helpers ──────────────────────────────────────────────────────
  function getMapViewportPadding(bottomSheetHeight: number): MapViewportPadding {
    return {
      top: insets.top + MAP_OVERLAY_TOP_OFFSET + MAP_SEARCH_ROW_HEIGHT + MAP_MARKER_HEIGHT + MAP_EDGE_CLEARANCE,
      bottom: bottomSheetHeight + tabBarHeight + MAP_EDGE_CLEARANCE,
      left: MAP_HORIZONTAL_PADDING,
      right: MAP_HORIZONTAL_PADDING,
    };
  }

  function fitAllChildrenOnMap(bottomSheetHeight = MAP_BOTTOM_SHEET_COLLAPSED_HEIGHT) {
    const points = childrenMarkers.map(({ latitude, longitude }) => ({ latitude, longitude }));
    if (points.length === 0) return;
    mapRef.current?.fitToPoints(points, getMapViewportPadding(bottomSheetHeight));
  }

  // ── Tab bar in drawing mode ────────────────────────────────────────────────
  useEffect(() => {
    navigation.setOptions({ tabBarStyle: isDrawingMode ? { display: "none" } : undefined });
    return () => navigation.setOptions({ tabBarStyle: undefined });
  }, [navigation, isDrawingMode]);

  // ── Bottom sheet follows map interaction ────────────────────────────────────
  // Moving the map shrinks the sheet to the mini sliver so the map stays visible;
  // recentering / selecting a child brings it back to the medium resting state.
  useEffect(() => {
    sheetRef.current?.snapToIndex(mapMoved ? MAP_SHEET_MINI_INDEX : MAP_SHEET_MEDIUM_INDEX);
  }, [mapMoved]);

  // ── Handlers ───────────────────────────────────────────────────────────────
  function handleStartAnimation() {
    setIsDrawingMode(true);
    if (!hasShownPencilAnimation) {
      hasShownPencilAnimation = true;
      setAnimationTrigger((c) => c + 1);
    }
  }

  function handleRecenterMap() {
    if (selectedChildId) {
      const child = childrenMarkers.find((c) => c.id === selectedChildId);
      if (child) mapRef.current?.flyTo({ latitude: child.latitude, longitude: child.longitude }, 17);
    } else if (liviaPosition) {
      mapRef.current?.flyTo({ latitude: liviaPosition.latitude, longitude: liviaPosition.longitude }, 17);
    } else {
      fitAllChildrenOnMap();
    }
    userMovedRef.current = false;
    setMapMoved(false);
  }

  function handleClearArea() { mapRef.current?.clearPoints(); }
  function handleUndoLastArea() { mapRef.current?.undoLastArea(); }
  function handleCloseDrawingMode() { handleClearArea(); setIsDrawingMode(false); }
  function handleSaveArea() { setIsSafeAreaModalVisible(true); }

  function handleConfirmSaveArea() {
    if (!safeAreaName.trim()) {
      Alert.alert("Nome obrigatório", "Digite um nome para a área segura.");
      return;
    }
    mapRef.current?.savePoints();
    setIsSafeAreaModalVisible(false);
    setSafeAreaName("");
  }

  function handleDismissAddressSuggestions() {
    setAddressSuggestions([]);
    setAddressResultsLoading(false);
  }

  function handleSelectAddressSuggestion(suggestion: GeocodeSuggestion) {
    mapRef.current?.flyTo(suggestion);
    userMovedRef.current = true;
    setMapMoved(true);
    setAddress(suggestion.label);
    handleDismissAddressSuggestions();
  }

  function handleSafeAreaPress(safeAreaId: string) {
    const area = savedSafeAreas.find((a) => a.id === safeAreaId);
    if (!area) return;
    const center = getSafeAreaCenter(area.polygons);
    if (!center) return;
    mapRef.current?.flyTo(center);
    userMovedRef.current = true;
    setMapMoved(true);
  }

  function handleSafeAreaMenuPress(safeAreaId: string) {
    const area = savedSafeAreas.find((a) => a.id === safeAreaId);
    Alert.alert(
      area?.title ?? "Área Segura",
      "O que deseja fazer?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Excluir",
          style: "destructive",
          onPress: () => deleteArea(safeAreaId),
        },
      ]
    );
  }

  function handleSelectChild(childId: string | null) {
    setSelectedChildId(childId);
    userMovedRef.current = false;
    setMapMoved(false);
    if (childId === null) {
      fitAllChildrenOnMap();
      return;
    }
    const target = childrenMarkers.find((c) => c.id === childId);
    if (target) {
      mapRef.current?.flyTo({ latitude: target.latitude, longitude: target.longitude }, 17);
    }
  }

  // ── Derived ────────────────────────────────────────────────────────────────
  const persistedPolygons = useMemo(
    () => savedSafeAreas.flatMap((a) => a.polygons),
    [savedSafeAreas]
  );

  const safeAreaListItems = useMemo(
    () => savedSafeAreas.map((a) => ({ id: a.id, title: a.title })),
    [savedSafeAreas]
  );

  const visibleChildrenMarkers = useMemo(() => {
    if (selectedChildId === null) return childrenMarkers;
    return childrenMarkers.filter((c) => c.id === selectedChildId);
  }, [selectedChildId, childrenMarkers]);

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <View className="flex-1">
      <SafeAreaMap
        ref={mapRef}
        drawingEnabled={isDrawingMode}
        initialCenter={INITIAL_MAP_CENTER}
        persistedPolygons={persistedPolygons}
        childrenMarkers={visibleChildrenMarkers}
        onMapMoved={() => { userMovedRef.current = true; setMapMoved(true); }}
        onSave={(areas) => {
          const title = safeAreaName.trim();
          saveAreas(title, areas);
          mapRef.current?.clearSessionAreas();
          setIsDrawingMode(false);
        }}
      />

      {!isDrawingMode && (
        <View pointerEvents="box-none" className="absolute inset-0 z-10" style={{ paddingTop: insets.top + 32 }}>
          <View className="px-4 flex-row justify-between gap-6">
            <View className="flex-1">
              <AddressSearchCard
                value={address}
                onChangeText={setAddress}
                suggestions={addressSuggestions}
                suggestionsLoading={addressResultsLoading}
                onSelectSuggestion={handleSelectAddressSuggestion}
                onDismissSuggestions={handleDismissAddressSuggestions}
                onSubmitEditing={async () => {
                  const q = address.trim();
                  if (!q) return;
                  setAddressResultsLoading(true);
                  setAddressSuggestions([]);
                  try {
                    const suggestions = await searchAddressSuggestions(q);
                    setAddressSuggestions(suggestions);
                    if (suggestions.length === 0) {
                      handleDismissAddressSuggestions();
                      Alert.alert("Endereço não encontrado", "Tente outro termo ou um endereço mais completo.");
                    }
                  } catch {
                    handleDismissAddressSuggestions();
                    Alert.alert("Erro na busca", "Não foi possível buscar o endereço. Verifique sua conexão.");
                  } finally {
                    setAddressResultsLoading(false);
                  }
                }}
              />
            </View>

            <Pressable
              className="h-[48px] w-[48px] bg-[#FFFFFF] rounded-full items-center justify-center"
              onPress={handleStartAnimation}
            >
              <Plus size={19} color="#2D2640" />
            </Pressable>
          </View>

        </View>
      )}

      {!isDrawingMode && (
        <MapChildrenBottomSheet
          ref={sheetRef}
          animatedPosition={sheetPosition}
          collapsedHeight={MAP_BOTTOM_SHEET_COLLAPSED_HEIGHT}
          miniHeight={MAP_BOTTOM_SHEET_MINI_HEIGHT}
          expandedRatio={0.72}
        >
          <MapChildrenSelectorCard
            childrenOptions={childrenOptions}
            selectedChildId={selectedChildId}
            onSelectChild={handleSelectChild}
            safeAreas={safeAreaListItems}
            onSafeAreaPress={handleSafeAreaPress}
            onSafeAreaMenuPress={handleSafeAreaMenuPress}
          />
        </MapChildrenBottomSheet>
      )}

      {!isDrawingMode && mapMoved && (
        <Animated.View
          pointerEvents="box-none"
          className="absolute left-0 right-0 top-0 flex-row justify-end px-4"
          style={recenterButtonStyle}
        >
          <Pressable
            className="h-12 w-12 items-center justify-center rounded-full bg-white border border-[#8B7FC826]"
            onPress={handleRecenterMap}
          >
            <LocateFixed size={24} color="#2D2640" />
          </Pressable>
        </Animated.View>
      )}

      <PencilSquareAnimation trigger={animationTrigger} style={styles.animation} />

      {isDrawingMode && (
        <View
          pointerEvents="box-none"
          className="absolute inset-0 z-20 px-4 justify-between"
          style={{ paddingTop: insets.top + 20, paddingBottom: insets.bottom + 30 }}
        >
          <View pointerEvents="box-none" className="flex-row items-center justify-between">
            <Pressable
              onPress={handleCloseDrawingMode}
              className="bg-white p-2 rounded-full w-[48px] h-[48px] items-center justify-center"
            >
              <ChevronLeft size={30} color="#2D2640" />
            </Pressable>

            <Image source={require("@/assets/images/safetyAreaTitle.png")} resizeMode="contain" />

            <View className="p-2 rounded-full w-[48px] h-[48px] items-center justify-center" />
          </View>

          <View pointerEvents="box-none" className="flex-row gap-4 justify-center">
            <Pressable
              className="flex-1 bg-white border border-gray-200 rounded-full py-4 items-center"
              onPress={handleClearArea}
            >
              <Text className="font-poppins-medium text-gray-600">Limpar</Text>
            </Pressable>

            <Pressable
              className="flex-1 bg-[#AECBEB] rounded-full py-4 items-center shadow-md"
              onPress={handleSaveArea}
            >
              <Text className="font-poppins-medium text-[#2D2640]">Salvar Área</Text>
            </Pressable>
          </View>
        </View>
      )}

      <NewSafeAreaModal
        visible={isSafeAreaModalVisible}
        value={safeAreaName}
        onChangeText={setSafeAreaName}
        onClose={() => { setIsSafeAreaModalVisible(false); setSafeAreaName(""); }}
        onSave={handleConfirmSaveArea}
      />

      <ChildOutOfRangeAlertModal
        visible={geofenceAlert !== null}
        safeAreaName={geofenceAlert?.safeAreaName}
        lastUpdatedAt={geofenceAlert?.occurredAt ? new Date(geofenceAlert.occurredAt).toLocaleTimeString("pt-BR") : undefined}
        onConfirm={dismissAlert}
        onCallPolice={() => dismissAlert()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  animation: {
    position: "absolute",
    top: 220,
    alignSelf: "center",
  },
});
