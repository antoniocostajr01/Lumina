import BottomSheet from "@gorhom/bottom-sheet";
import { forwardRef, ReactNode, useMemo } from "react";
import { StyleSheet } from "react-native";
import type { SharedValue } from "react-native-reanimated";

/** Índices dos snap points do bottom sheet do mapa. */
export const MAP_SHEET_MINI_INDEX = 0;
export const MAP_SHEET_MEDIUM_INDEX = 1;
export const MAP_SHEET_FULL_INDEX = 2;

type MapChildrenBottomSheetProps = {
  children: ReactNode;
  /** Altura mínima (mini) — só o handle + um vislumbre, ao inspecionar o mapa. */
  miniHeight?: number;
  /** Altura de descanso padrão — mostra o filtro de crianças. */
  collapsedHeight?: number;
  /** Fração da tela quando expandido (0–1) — para rolar as Áreas Seguras. */
  expandedRatio?: number;
  /** Recebe a posição (Y do topo) animada do sheet, para ancorar elementos acima dele. */
  animatedPosition?: SharedValue<number>;
};

/**
 * Bottom sheet persistente do mapa, com 3 posições de descanso:
 *   index 0 → mini ({@link miniHeight}px)
 *   index 1 → médio ({@link collapsedHeight}px) — posição inicial
 *   index 2 → cheio ({@link expandedRatio} da tela)
 *
 * Controlado externamente via ref (snapToIndex). Construído sobre
 * @gorhom/bottom-sheet para ter arraste do corpo, momentum e snaps reais.
 */
export const MapChildrenBottomSheet = forwardRef<
  BottomSheet,
  MapChildrenBottomSheetProps
>(function MapChildrenBottomSheet(
  {
    children,
    miniHeight = 92,
    collapsedHeight = 240,
    expandedRatio = 0.72,
    animatedPosition,
  },
  ref
) {
  const snapPoints = useMemo(
    () => [miniHeight, collapsedHeight, `${Math.round(expandedRatio * 100)}%`],
    [miniHeight, collapsedHeight, expandedRatio]
  );

  return (
    <BottomSheet
      ref={ref}
      index={MAP_SHEET_MEDIUM_INDEX}
      snapPoints={snapPoints}
      animatedPosition={animatedPosition}
      enableDynamicSizing={false}
      handleIndicatorStyle={styles.handleIndicator}
      backgroundStyle={styles.background}
      style={styles.sheet}
    >
      {children}
    </BottomSheet>
  );
});

const styles = StyleSheet.create({
  sheet: {
    // Sombra suave para destacar do mapa.
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 8,
  },
  background: {
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: "#D9D8E0",
  },
  handleIndicator: {
    width: 40,
    height: 4,
    borderRadius: 999,
    backgroundColor: "#D9D8E0",
  },
});
