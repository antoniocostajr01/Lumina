import {
    Camera,
    GeoJSONSource,
    Layer,
    Map,
    ViewAnnotation,
    type CameraRef,
    type MapRef,
    type ViewStateChangeEvent,
} from "@maplibre/maplibre-react-native";
import {
    forwardRef,
    useCallback,
    useEffect,
    useImperativeHandle,
    useMemo,
    useRef,
    useState,
} from "react";
import {
    Alert,
    StyleSheet,
    View,
    type ImageSourcePropType,
    type NativeSyntheticEvent,
} from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Svg, { Polyline } from "react-native-svg";
import { ChildBatteryCard } from "./hild_battery_card";

export type GeoPoint = {
    latitude: number;
    longitude: number;
};

export type MapViewportPadding = {
    top?: number;
    right?: number;
    bottom?: number;
    left?: number;
};

export type MapChild = {
    id: string;
    name: string;
    batteryPercentage: number;
    image: ImageSourcePropType | string;
    latitude: number;
    longitude: number;
};

export type SafeAreaMapRef = {
    recenter: () => void;
    flyTo: (center: GeoPoint, zoom?: number) => void;
    panTo: (center: GeoPoint) => void;
    fitToPoints: (points: GeoPoint[], padding?: MapViewportPadding) => void;
    clearPoints: () => void;
    clearSessionAreas: () => void;
    undoLastArea: () => void;
    savePoints: () => void;
};

type SafeAreaMapProps = {
    initialCenter?: GeoPoint;
    persistedPolygons?: GeoPoint[][];
    onSave?: (areas: GeoPoint[][]) => void;
    onMapMoved?: () => void;
    drawingEnabled?: boolean;
    childrenMarkers?: MapChild[];
};

type ScreenPoint = { x: number; y: number };

const DEFAULT_CENTER: GeoPoint = {
    latitude: -30.0346,
    longitude: -51.2177,
};

const INITIAL_ZOOM = 14;

// Distância mínima (em pixels) entre pontos consecutivos capturados no traço.
// Evita capturar centenas de pontos durante o desenho.
const MIN_PIXEL_DISTANCE = 4;

// Tolerância do algoritmo de Ramer-Douglas-Peucker em pixels. Quanto maior, menos
// pontos sobram no polígono final.
const SIMPLIFY_TOLERANCE = 8;

function distanceMeters(a: GeoPoint, b: GeoPoint) {
    const R = 6371000;
    const dLat = ((b.latitude - a.latitude) * Math.PI) / 180;
    const dLng = ((b.longitude - a.longitude) * Math.PI) / 180;
    const lat1 = (a.latitude * Math.PI) / 180;
    const lat2 = (b.latitude * Math.PI) / 180;
    const sinDLat = Math.sin(dLat / 2);
    const sinDLng = Math.sin(dLng / 2);

    const x =
        sinDLat * sinDLat + Math.cos(lat1) * Math.cos(lat2) * sinDLng * sinDLng;

    const c = 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));

    return R * c;
}

function pixelDistance(a: ScreenPoint, b: ScreenPoint) {
    const dx = a.x - b.x;
    const dy = a.y - b.y;
    return Math.sqrt(dx * dx + dy * dy);
}

function perpendicularDistance(
    point: ScreenPoint,
    lineStart: ScreenPoint,
    lineEnd: ScreenPoint
) {
    const dx = lineEnd.x - lineStart.x;
    const dy = lineEnd.y - lineStart.y;

    if (dx === 0 && dy === 0) {
        return pixelDistance(point, lineStart);
    }

    const numerator = Math.abs(
        dy * point.x - dx * point.y + lineEnd.x * lineStart.y - lineEnd.y * lineStart.x
    );
    const denominator = Math.sqrt(dx * dx + dy * dy);
    return numerator / denominator;
}

// Algoritmo de Ramer-Douglas-Peucker para reduzir o traço aos seus pontos
// principais (vértices da forma desenhada).
function simplifyPath(points: ScreenPoint[], tolerance: number): ScreenPoint[] {
    if (points.length < 3) {
        return [...points];
    }

    const first = points[0];
    const last = points[points.length - 1];

    let maxDistance = 0;
    let maxIndex = 0;

    for (let i = 1; i < points.length - 1; i++) {
        const d = perpendicularDistance(points[i], first, last);
        if (d > maxDistance) {
            maxDistance = d;
            maxIndex = i;
        }
    }

    if (maxDistance > tolerance) {
        const left = simplifyPath(points.slice(0, maxIndex + 1), tolerance);
        const right = simplifyPath(points.slice(maxIndex), tolerance);
        return [...left.slice(0, -1), ...right];
    }

    return [first, last];
}

const MAP_STYLE = "https://tiles.openfreemap.org/styles/liberty";

const MAP_FIT_PADDING_FALLBACK: MapViewportPadding = {
    top: 120,
    bottom: 280,
    left: 48,
    right: 48,
};

function getBoundsFromPoints(
    points: GeoPoint[]
): [west: number, south: number, east: number, north: number] | null {
    if (points.length === 0) return null;

    const latitudes = points.map((p) => p.latitude);
    const longitudes = points.map((p) => p.longitude);

    const north = Math.max(...latitudes);
    const south = Math.min(...latitudes);
    const east = Math.max(...longitudes);
    const west = Math.min(...longitudes);

    const latSpan = Math.max(north - south, 0.002);
    const lngSpan = Math.max(east - west, 0.002);
    const latPad = latSpan * 0.25;
    const lngPad = lngSpan * 0.25;

    return [west - lngPad, south - latPad, east + lngPad, north + latPad];
}

function toLngLat(point: GeoPoint): [number, number] {
    return [point.longitude, point.latitude];
}

function createAllPolygonsGeoJSON(areas: GeoPoint[][]) {
    return {
        type: "FeatureCollection" as const,
        features: areas
            .filter((area) => area.length >= 3)
            .map((area, index) => {
                const coordinates = area.map(toLngLat);
                coordinates.push(toLngLat(area[0]));
                return {
                    type: "Feature" as const,
                    properties: { index },
                    geometry: {
                        type: "Polygon" as const,
                        coordinates: [coordinates],
                    },
                };
            }),
    };
}

function createAllOutlinesGeoJSON(areas: GeoPoint[][]) {
    return {
        type: "FeatureCollection" as const,
        features: areas
            .filter((area) => area.length >= 2)
            .map((area, index) => {
                const coordinates = area.map(toLngLat);
                if (area.length >= 3) {
                    coordinates.push(toLngLat(area[0]));
                }
                return {
                    type: "Feature" as const,
                    properties: { index },
                    geometry: {
                        type: "LineString" as const,
                        coordinates,
                    },
                };
            }),
    };
}

function AnimatedChildMarker({ child }: { child: MapChild }) {
    const [pos, setPos] = useState({ latitude: child.latitude, longitude: child.longitude });
    const currentRef = useRef({ latitude: child.latitude, longitude: child.longitude });
    const rafRef = useRef<ReturnType<typeof requestAnimationFrame> | null>(null);

    useEffect(() => {
        const from = { ...currentRef.current };
        const to = { latitude: child.latitude, longitude: child.longitude };

        if (from.latitude === to.latitude && from.longitude === to.longitude) return;

        if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);

        const duration = 2000;
        const startTime = Date.now();

        function step() {
            const t = Math.min((Date.now() - startTime) / duration, 1);
            const eased = 1 - (1 - t) * (1 - t);
            const next = {
                latitude: from.latitude + (to.latitude - from.latitude) * eased,
                longitude: from.longitude + (to.longitude - from.longitude) * eased,
            };
            currentRef.current = next;
            setPos({ ...next });
            if (t < 1) {
                rafRef.current = requestAnimationFrame(step);
            } else {
                rafRef.current = null;
            }
        }

        rafRef.current = requestAnimationFrame(step);
        return () => {
            if (rafRef.current !== null) {
                cancelAnimationFrame(rafRef.current);
                rafRef.current = null;
            }
        };
    }, [child.latitude, child.longitude]);

    return (
        <ViewAnnotation id={`child-${child.id}`} lngLat={[pos.longitude, pos.latitude]} anchor="bottom">
            <ChildBatteryCard
                name={child.name}
                batteryPercentage={child.batteryPercentage}
                image={child.image}
            />
        </ViewAnnotation>
    );
}

export const SafeAreaMap = forwardRef<SafeAreaMapRef, SafeAreaMapProps>(
    function SafeAreaMap(
        {
            initialCenter = DEFAULT_CENTER,
            persistedPolygons = [],
            onSave,
            onMapMoved,
            drawingEnabled = false,
            childrenMarkers = [],
        },
        ref
    ) {
        const [sessionAreas, setSessionAreas] = useState<GeoPoint[][]>([]);
        const [drawingScreenPath, setDrawingScreenPath] = useState<ScreenPoint[]>(
            []
        );
        const [overlaySize, setOverlaySize] = useState({ width: 0, height: 0 });

        const cameraRef = useRef<CameraRef>(null);
        const mapNativeRef = useRef<MapRef>(null);
        const mapLoadedRef = useRef(false);
        const isRecenteringRef = useRef(false);
        // Acumula pontos do gesto atual fora do state para evitar re-renders
        // a cada movimento.
        const currentPathRef = useRef<ScreenPoint[]>([]);

        const displayAreas = useMemo(
            () => [...persistedPolygons, ...sessionAreas],
            [persistedPolygons, sessionAreas]
        );

        const polygonsGeoJSON = useMemo(
            () => createAllPolygonsGeoJSON(displayAreas),
            [displayAreas]
        );
        const outlinesGeoJSON = useMemo(
            () => createAllOutlinesGeoJSON(displayAreas),
            [displayAreas]
        );

        useImperativeHandle(
            ref,
            () => ({
                recenter() {
                    isRecenteringRef.current = true;

                    cameraRef.current?.easeTo({
                        center: [initialCenter.longitude, initialCenter.latitude],
                        zoom: INITIAL_ZOOM,
                        duration: 600,
                        easing: "ease",
                    });

                    setTimeout(() => {
                        isRecenteringRef.current = false;
                    }, 800);
                },

                flyTo(center: GeoPoint, zoom = INITIAL_ZOOM) {
                    isRecenteringRef.current = true;

                    cameraRef.current?.easeTo({
                        center: [center.longitude, center.latitude],
                        zoom,
                        duration: 600,
                        easing: "ease",
                    });

                    setTimeout(() => {
                        isRecenteringRef.current = false;
                    }, 800);
                },

                panTo(center: GeoPoint) {
                    isRecenteringRef.current = true;

                    cameraRef.current?.easeTo({
                        center: [center.longitude, center.latitude],
                        duration: 600,
                        easing: "ease",
                    });

                    setTimeout(() => {
                        isRecenteringRef.current = false;
                    }, 800);
                },

                fitToPoints(points: GeoPoint[], padding?: MapViewportPadding) {
                    const bounds = getBoundsFromPoints(points);
                    if (!bounds) return;

                    isRecenteringRef.current = true;

                    cameraRef.current?.fitBounds(bounds, {
                        padding: padding ?? MAP_FIT_PADDING_FALLBACK,
                        duration: 600,
                        easing: "ease",
                    });

                    setTimeout(() => {
                        isRecenteringRef.current = false;
                    }, 800);
                },

                clearPoints() {
                    setSessionAreas([]);
                    setDrawingScreenPath([]);
                    currentPathRef.current = [];
                },

                clearSessionAreas() {
                    setSessionAreas([]);
                },

                undoLastArea() {
                    setSessionAreas((prev) => prev.slice(0, -1));
                },

                savePoints() {
                    if (sessionAreas.length === 0) {
                        Alert.alert(
                            "Nenhuma área desenhada",
                            "Desenhe ao menos uma forma no mapa para salvar."
                        );
                        return;
                    }

                    onSave?.(sessionAreas);
                },
            }),
            [
                initialCenter.latitude,
                initialCenter.longitude,
                sessionAreas,
                onSave,
            ]
        );

        async function finishDrawing(rawPath: ScreenPoint[]) {
            if (rawPath.length < 3) {
                setDrawingScreenPath([]);
                return;
            }

            const simplified = simplifyPath(rawPath, SIMPLIFY_TOLERANCE);

            if (simplified.length < 3) {
                setDrawingScreenPath([]);
                return;
            }

            const map = mapNativeRef.current;
            if (!map) {
                setDrawingScreenPath([]);
                return;
            }

            try {
                const lngLats = await Promise.all(
                    simplified.map((p) => map.unproject([p.x, p.y]))
                );

                const geoPoints: GeoPoint[] = lngLats.map(([longitude, latitude]) => ({
                    latitude,
                    longitude,
                }));

                setSessionAreas((prev) => [...prev, geoPoints]);
            } catch (err) {
                console.warn("Falha ao converter o desenho para coordenadas", err);
            } finally {
                setDrawingScreenPath([]);
            }
        }

        function handleGestureBegin(point: ScreenPoint) {
            currentPathRef.current = [point];
            setDrawingScreenPath([point]);
        }

        function handleGestureMove(point: ScreenPoint) {
            const path = currentPathRef.current;
            const last = path[path.length - 1];

            if (!last || pixelDistance(last, point) >= MIN_PIXEL_DISTANCE) {
                const nextPath = [...path, point];
                currentPathRef.current = nextPath;
                setDrawingScreenPath(nextPath);
            }
        }

        function handleGestureEnd() {
            const path = currentPathRef.current;
            currentPathRef.current = [];
            void finishDrawing(path);
        }

        const drawGesture = useMemo(
            () =>
                Gesture.Pan()
                    .runOnJS(true)
                    .enabled(drawingEnabled)
                    .minDistance(0)
                    .maxPointers(1)
                    .onBegin((e) => {
                        handleGestureBegin({ x: e.x, y: e.y });
                    })
                    .onUpdate((e) => {
                        handleGestureMove({ x: e.x, y: e.y });
                    })
                    .onFinalize(() => {
                        handleGestureEnd();
                    }),
            // os handlers acessam refs/states estáveis via closures
            // eslint-disable-next-line react-hooks/exhaustive-deps
            [drawingEnabled]
        );

        const maybeNotifyMapMoved = useCallback(
            (event: NativeSyntheticEvent<ViewStateChangeEvent>) => {
                if (!onMapMoved || !mapLoadedRef.current || isRecenteringRef.current) {
                    return;
                }

                const ne = event.nativeEvent;

                if (!ne.userInteraction) {
                    return;
                }

                const center = ne.center;

                if (!Array.isArray(center) || center.length < 2) {
                    return;
                }

                const [longitude, latitude] = center;

                if (typeof longitude !== "number" || typeof latitude !== "number") {
                    return;
                }

                const movedMeters = distanceMeters(initialCenter, {
                    latitude,
                    longitude,
                });

                const zoomDelta = Math.abs(ne.zoom - INITIAL_ZOOM);

                if (movedMeters >= 20 || zoomDelta >= 0.12) {
                    onMapMoved();
                }
            },
            [onMapMoved, initialCenter]
        );

        const handleDidFinishLoadingMap = useCallback(() => {
            mapLoadedRef.current = true;
        }, []);

        // Estabiliza objetos passados ao <Map>/<Camera> para evitar re-render do
        // native view (que causa um "piscar" quando entramos/saímos do modo de
        // desenho).
        const initialViewState = useMemo(
            () => ({
                center: [initialCenter.longitude, initialCenter.latitude] as [
                    number,
                    number,
                ],
                zoom: INITIAL_ZOOM,
            }),
            [initialCenter.latitude, initialCenter.longitude]
        );

        const mapStyleSheet = useMemo(
            () => ({ flex: 1, width: "100%" as const, height: "100%" as const }),
            []
        );

        const svgPoints = drawingScreenPath
            .map((p) => `${p.x},${p.y}`)
            .join(" ");

        return (
            <View className="flex-1 w-full h-full bg-[#E9E9EB]">
                <Map
                    ref={mapNativeRef}
                    mapStyle={MAP_STYLE}
                    onDidFinishLoadingMap={handleDidFinishLoadingMap}
                    onRegionIsChanging={maybeNotifyMapMoved}
                    onRegionDidChange={maybeNotifyMapMoved}
                    dragPan={!drawingEnabled}
                    touchZoom={!drawingEnabled}
                    touchRotate={!drawingEnabled}
                    touchPitch={!drawingEnabled}
                    doubleTapZoom={!drawingEnabled}
                    doubleTapHoldZoom={!drawingEnabled}
                    style={mapStyleSheet}
                >
                    <Camera ref={cameraRef} initialViewState={initialViewState} />
                    {childrenMarkers.map((child) => (
                        <AnimatedChildMarker key={child.id} child={child} />
                    ))}

                    {displayAreas.length > 0 && (
                        <>
                            <GeoJSONSource
                                id="safe-area-polygon-source"
                                data={polygonsGeoJSON}
                            >
                                <Layer
                                    id="safe-area-polygon-fill"
                                    type="fill"
                                    source="safe-area-polygon-source"
                                    paint={{
                                        "fill-color": "#7F96C8",
                                        "fill-opacity": 0.22,
                                    }}
                                />
                            </GeoJSONSource>

                            <GeoJSONSource
                                id="safe-area-outline-source"
                                data={outlinesGeoJSON}
                            >
                                <Layer
                                    id="safe-area-outline"
                                    type="line"
                                    source="safe-area-outline-source"
                                    paint={{
                                        "line-color": "#005B87",
                                        "line-width": 3,
                                        "line-opacity": 0.95,
                                    }}
                                />
                            </GeoJSONSource>
                        </>
                    )}
                </Map>

                {drawingEnabled && (
                    <GestureDetector gesture={drawGesture}>
                        <View
                            collapsable={false}
                            style={[
                                StyleSheet.absoluteFill,
                                { backgroundColor: "transparent" },
                            ]}
                            onLayout={(event) => {
                                const { width, height } = event.nativeEvent.layout;
                                setOverlaySize({ width, height });
                            }}
                        >
                            {drawingScreenPath.length > 1 && overlaySize.width > 0 && (
                                <Svg
                                    width={overlaySize.width}
                                    height={overlaySize.height}
                                    pointerEvents="none"
                                >
                                    <Polyline
                                        points={svgPoints}
                                        fill="rgba(127, 150, 200, 0.22)"
                                        stroke="#005B87"
                                        strokeWidth={3}
                                        strokeLinejoin="round"
                                        strokeLinecap="round"
                                    />
                                </Svg>
                            )}
                        </View>
                    </GestureDetector>
                )}
            </View>
        );
    }
);
