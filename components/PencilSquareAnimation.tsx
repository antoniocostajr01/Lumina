import React, { useEffect, useRef, useState } from "react";
import {
    Animated,
    Easing,
    StyleProp,
    StyleSheet,
    View,
    ViewStyle,
    Image,
} from "react-native";
import Svg, { Defs, G, Mask, Path } from "react-native-svg";

const AnimatedPath = Animated.createAnimatedComponent(Path);

type Props = {
    trigger: number;
    style?: StyleProp<ViewStyle>;
};

const TOTAL_PATH_LENGTH = 445;

const INPUT_RANGE = [0, 0.276, 0.576, 0.757, 1];

const POINTS_X = [92, 214, 187, 108, 92];
const POINTS_Y = [69, 58, 189, 176, 69];

const PENCIL_TIP_X = 16;
const PENCIL_TIP_Y = 49;

// cores parecidas com a imagem
const STROKE_COLOR = "#B8E9D9";
const FILL_COLOR = "#B8E9D9";
const OVERLAY_COLOR = "rgba(0, 0, 0, 0.55)";

export function PencilSquareAnimation({ trigger, style }: Props) {
    const [visible, setVisible] = useState(false);

    const drawProgress = useRef(new Animated.Value(0)).current;
    const fillOpacity = useRef(new Animated.Value(0)).current;
    const pencilOpacity = useRef(new Animated.Value(0)).current;
    const overlayOpacity = useRef(new Animated.Value(0)).current;

    const maskId = useRef(
        `draw-mask-${Math.random().toString(36).slice(2)}`
    ).current;

    useEffect(() => {
        if (trigger === 0) return;

        setVisible(true);

        drawProgress.setValue(0);
        fillOpacity.setValue(0);
        pencilOpacity.setValue(1);
        overlayOpacity.setValue(0);

        Animated.sequence([
            Animated.parallel([
                Animated.timing(overlayOpacity, {
                    toValue: 1,
                    duration: 180,
                    easing: Easing.out(Easing.ease),
                    useNativeDriver: false,
                }),
                Animated.timing(drawProgress, {
                    toValue: 1,
                    duration: 2200,
                    easing: Easing.linear,
                    useNativeDriver: false,
                }),
            ]),

            Animated.timing(fillOpacity, {
                toValue: 1,
                duration: 350,
                easing: Easing.out(Easing.ease),
                useNativeDriver: false,
            }),

            Animated.delay(500),

            Animated.parallel([
                Animated.timing(pencilOpacity, {
                    toValue: 0,
                    duration: 200,
                    easing: Easing.out(Easing.ease),
                    useNativeDriver: false,
                }),
                Animated.timing(overlayOpacity, {
                    toValue: 0,
                    duration: 250,
                    easing: Easing.out(Easing.ease),
                    useNativeDriver: false,
                }),
            ]),
        ]).start(() => {
            setVisible(false);
        });
    }, [trigger, drawProgress, fillOpacity, pencilOpacity, overlayOpacity]);

    const maskOffset = drawProgress.interpolate({
        inputRange: [0, 1],
        outputRange: [TOTAL_PATH_LENGTH, 0],
    });

    const pencilX = drawProgress.interpolate({
        inputRange: INPUT_RANGE,
        outputRange: POINTS_X.map((x) => x - PENCIL_TIP_X),
    });

    const pencilY = drawProgress.interpolate({
        inputRange: INPUT_RANGE,
        outputRange: POINTS_Y.map((y) => y - PENCIL_TIP_Y),
    });

    const shapePath = "M 92 69 L 214 58 L 187 189 L 108 176 Z";

    if (!visible) return null;

    return (
        <View pointerEvents="none" style={styles.fullscreen}>
            <Animated.View
                style={[
                    styles.overlay,
                    {
                        opacity: overlayOpacity,
                    },
                ]}
            />

            <View style={[styles.animationWrapper, style]}>
                <Svg width={280} height={240} viewBox="0 0 280 240">
                    <Defs>
                        <Mask id={maskId} x="0" y="0" width="280" height="240">
                            <AnimatedPath
                                d={shapePath}
                                fill="none"
                                stroke="#FFFFFF"
                                strokeWidth={18}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeDasharray={`${TOTAL_PATH_LENGTH} ${TOTAL_PATH_LENGTH}`}
                                strokeDashoffset={maskOffset as unknown as number}
                            />
                        </Mask>
                    </Defs>

                    <AnimatedPath
                        d={shapePath}
                        fill={FILL_COLOR}
                        opacity={fillOpacity.interpolate({
                            inputRange: [0, 1],
                            outputRange: [0, 0.35],
                        }) as unknown as number}
                    />

                    <G mask={`url(#${maskId})`}>
                        <Path
                            d={shapePath}
                            fill="none"
                            stroke={STROKE_COLOR}
                            strokeWidth={8}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeDasharray="18 14"
                        />
                    </G>
                </Svg>

                <Animated.View
                    style={[
                        styles.pencil,
                        {
                            opacity: pencilOpacity,
                            transform: [
                                { translateX: pencilX },
                                { translateY: pencilY },
                                { rotate: "-4deg" },
                            ],
                        },
                    ]}
                >
                    <Image
                        source={require("@/assets/images/pencil.png")}
                        className="h-full w-full"
                        resizeMode="cover"
                    />
                </Animated.View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    fullscreen: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: "center",
        alignItems: "center",
        zIndex: 999,
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: OVERLAY_COLOR,
    },
    animationWrapper: {
        width: 280,
        height: 240,
        justifyContent: "center",
        alignItems: "center",
    },
    pencil: {
        position: "absolute",
        left: 0,
        top: 0,
        width: 68,
        height: 60,
    },
});