import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useHabits } from "../src/HabitContext";

const { width } = Dimensions.get("window");

const TIPS = [
  { icon: "musical-notes", text: "Calm music can help you" },
  { icon: "cloudy-night", text: "Mindful breathing helps you relax" },
  { icon: "water", text: "Water is important" },
];

function fmt(secs: number) {
  const m = Math.floor(secs / 60);
  const s = secs % 60;
  return { m, s };
}

export default function Timer() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { habits, toggleHabit } = useHabits();
  const habit =
    habits.find((h) => h.id === id) ||
    habits.find((h) => h.title === "Meditation") ||
    habits[0];

  const initial = (habit?.durationMin ?? 35) * 60;
  const [remaining, setRemaining] = useState(initial);
  const [running, setRunning] = useState(true);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setRemaining((r) => (r > 0 ? r - 1 : 0));
      }, 1000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [running]);

  const { m, s } = fmt(remaining);

  const handleFinish = () => {
    if (habit && !habit.done) toggleHabit(habit.id);
    router.back();
  };

  return (
    <View style={styles.root}>
      <SafeAreaView style={{ flex: 1 }}>
        {/* Top bar */}
        <View style={styles.topBar}>
          <TouchableOpacity
            style={styles.iconBtn}
            onPress={() => router.back()}
            testID="timer-close-button"
          >
            <Ionicons name="close" size={22} color="#000" />
          </TouchableOpacity>
          <Text style={styles.title} testID="timer-title">
            {habit?.title ?? "Meditation"}
          </Text>
          <TouchableOpacity
            style={styles.iconBtn}
            onPress={() => setRunning((r) => !r)}
            testID="timer-pause-button"
          >
            <Ionicons name={running ? "pause" : "play"} size={20} color="#000" />
          </TouchableOpacity>
        </View>

        {/* Mascot */}
        <View style={styles.mascotWrap}>
          <Image
            source={{
              uri: "https://static.prod-images.emergentagent.com/jobs/a420d124-3f74-4590-a7cf-a7d05cf59cba/images/76c92f3a6bfe1f015cd67eb2599d60bc29a0d1af9a60a6aa2b454d607d3fd507.png",
            }}
            style={styles.mascot}
            resizeMode="contain"
          />
        </View>

        {/* Timer */}
        <View style={styles.timerWrap} testID="timer-display">
          <Text style={styles.timerText}>
            {m}
            <Text style={styles.timerUnit}> min </Text>
            {s.toString().padStart(2, "0")}
            <Text style={styles.timerUnit}> s</Text>
          </Text>
        </View>

        {/* Tips */}
        <View style={styles.tips}>
          {TIPS.map((t, i) => (
            <View key={i} style={styles.tipRow} testID={`tip-${i}`}>
              <Ionicons name={t.icon as any} size={18} color="#000" />
              <Text style={styles.tipText}>{t.text}</Text>
            </View>
          ))}
        </View>

        {/* Finish */}
        <View style={styles.footer}>
          <TouchableOpacity
            style={styles.finishBtn}
            onPress={handleFinish}
            testID="timer-finish-button"
            activeOpacity={0.85}
          >
            <Text style={styles.finishText}>Finish</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#06D6A0" },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 24,
    paddingTop: 8,
  },
  iconBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#fff",
    borderWidth: 2,
    borderColor: "#000",
    alignItems: "center",
    justifyContent: "center",
  },
  title: { fontSize: 20, fontWeight: "900", color: "#000" },
  mascotWrap: { alignItems: "center", justifyContent: "center", marginTop: 12 },
  mascot: { width: width * 0.7, height: width * 0.7 },
  timerWrap: { alignItems: "center", marginTop: 4 },
  timerText: {
    fontSize: 56,
    fontWeight: "900",
    color: "#000",
    letterSpacing: -2,
  },
  timerUnit: { fontSize: 28, fontWeight: "800" },

  tips: {
    paddingHorizontal: 24,
    marginTop: 22,
    gap: 10,
  },
  tipRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "rgba(255,255,255,0.45)",
    borderRadius: 999,
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderWidth: 2,
    borderColor: "#000",
  },
  tipText: { fontSize: 14, fontWeight: "700", color: "#000" },

  footer: {
    position: "absolute",
    left: 24,
    right: 24,
    bottom: 24,
  },
  finishBtn: {
    backgroundColor: "#fff",
    borderRadius: 999,
    paddingVertical: 18,
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#000",
  },
  finishText: { color: "#000", fontWeight: "900", fontSize: 18 },
});
