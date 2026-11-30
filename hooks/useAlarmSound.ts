let Audio: typeof import("expo-av").Audio | null = null;
try {
  // expo-av requires a native module — silently skip if not yet linked.
  Audio = require("expo-av").Audio;
} catch {}

import { useEffect, useRef } from "react";

const ALARM_ASSET = require("@/assets/sounds/alarm.m4a");

export function useAlarmSound(active: boolean) {
  const soundRef = useRef<Audio.Sound | null>(null);

  useEffect(() => {
    if (active) {
      startAlarm();
    } else {
      stopAlarm();
    }
    return () => { stopAlarm(); };
  }, [active]);

  async function startAlarm() {
    if (!Audio) return;
    try {
      await Audio.setAudioModeAsync({
        playsInSilentModeIOS: true,
        staysActiveInBackground: false,
      });

      if (soundRef.current) {
        await soundRef.current.stopAsync();
        await soundRef.current.unloadAsync();
      }

      const { sound } = await Audio!.Sound.createAsync(ALARM_ASSET, {
        isLooping: true,
        volume: 1.0,
        shouldPlay: true,
      });
      soundRef.current = sound;
    } catch (e) {
      console.warn("[useAlarmSound] failed to start:", e);
    }
  }

  async function stopAlarm() {
    if (!soundRef.current) return;
    try {
      await soundRef.current.stopAsync();
      await soundRef.current.unloadAsync();
      soundRef.current = null;
    } catch {
      // already unloaded
    }
  }
}
