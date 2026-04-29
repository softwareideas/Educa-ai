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
        <View style={styles.topBar}>
          <TouchableOpacity
            style={styles.iconBtn}
            onPress={() => router.back()}
            testID="timer-close-button"
            activeOpacity={0.8}
          >
            <Ionicons name="close" size={22} color="#1A1B25" />
          </TouchableOpacity>
          <Text style={styles.title} testID="timer-title">
            {habit?.title ?? "Meditation"}
          </Text>
          <TouchableOpacity
            style={styles.iconBtn}
            onPress={() => setRunning((r) => !r)}
            testID="timer-pause-button"
            activeOpacity={0.8}
          >
            <Ionicons
              name={running ? "pause" : "play"}
              size={20}
              color="#1A1B25"
            />
          </TouchableOpacity>
        </View>

        <View style={styles.mascotWrap}>
          <Image
            source={{
              uri: "https://static.prod-images.emergentagent.com/jobs/a420d124-3f74-4590-a7cf-a7d05cf59cba/images/76c92f3a6bfe1f015cd67eb2599d60bc29a0d1af9a60a6aa2b454d607d3fd507.png",
            }}
            style={styles.mascot}
            resizeMode="contain"
          />
        </View>

        <View style={styles.timerWrap} testID="timer-display">
          <Text style={styles.timerText}>
            {m}
            <Text style={styles.timerUnit}> min </Text>
            {s.toString().padStart(2, "0")}
            <Text style={styles.timerUnit}> s</Text>
          </Text>
        </View>

        <View style={styles.tips}>
          {TIPS.map((t, i) => (
            <View key={i} style={styles.tipRow} testID={`tip-${i}`}>
              <View style={styles.tipIcon}>
                <Ionicons name={t.icon as any} size={18} color="#1A1B25" />
              </View>
              <Text style={styles.tipText}>{t.text}</Text>
            </View>
          ))}
        </View>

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
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#0B5D45",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.18,
    shadowRadius: 12,
    elevation: 4,
  },
  title: { fontSize: 20, fontWeight: "900", color: "#1A1B25" },
  mascotWrap: { alignItems: "center", justifyContent: "center", marginTop: 8 },
  mascot: { width: width * 0.7, height: width * 0.7 },
  timerWrap: { alignItems: "center", marginTop: 4 },
  timerText: {
    fontSize: 56,
    fontWeight: "900",
    color: "#1A1B25",
    letterSpacing: -2,
  },
  timerUnit: { fontSize: 28, fontWeight: "800" },

  tips: {
    paddingHorizontal: 24,
    marginTop: 22,
    gap: 12,
  },
  tipRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "rgba(255,255,255,0.55)",
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  tipIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  tipText: { fontSize: 14, fontWeight: "700", color: "#1A1B25" },

  footer: {
    position: "absolute",
    left: 24,
    right: 24,
    bottom: 24,
  },
  finishBtn: {
    backgroundColor: "#1A1B25",
    borderRadius: 999,
    paddingVertical: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 18,
    elevation: 10,
  },
  finishText: { color: "#fff", fontWeight: "900", fontSize: 18, letterSpacing: 0.3 },
});
