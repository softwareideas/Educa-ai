import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  Dimensions,
} from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useHabits } from "../src/HabitContext";

const { width } = Dimensions.get("window");

const ACHIEVEMENTS = [
  { icon: "flame", label: "Streaker", color: "#EF476F" },
  { icon: "trophy", label: "Champion", color: "#FFD166" },
  { icon: "rocket", label: "Starter", color: "#118AB2" },
  { icon: "medal", label: "Hero", color: "#06D6A0" },
];

export default function Profile() {
  const router = useRouter();
  const { habits } = useHabits();
  const total = habits.length;
  const done = habits.filter((h) => h.done).length;
  const rate = total === 0 ? 0 : Math.round((done / total) * 100);
  const streak = 12;

  return (
    <View style={styles.root}>
      <SafeAreaView style={{ flex: 1 }}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.iconBtn}
            onPress={() => router.back()}
            testID="profile-back-button"
          >
            <Ionicons name="chevron-back" size={22} color="#000" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Your stats</Text>
          <TouchableOpacity style={styles.iconBtn} testID="profile-settings-button">
            <Ionicons name="settings-outline" size={20} color="#000" />
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
          {/* Mascot card */}
          <View style={styles.mascotCard}>
            <Image
              source={{
                uri: "https://static.prod-images.emergentagent.com/jobs/a420d124-3f74-4590-a7cf-a7d05cf59cba/images/86a359a083569087e014a2dd12485ffdff7acd8d7bc7dfd92047fc7a7a605933.png",
              }}
              style={styles.mascot}
              resizeMode="contain"
            />
            <Text style={styles.name}>Diana</Text>
            <Text style={styles.subtitle}>Crushing your habits</Text>
          </View>

          {/* Stats grid */}
          <View style={styles.statsRow}>
            <View style={[styles.statCard, { backgroundColor: "#EF476F" }]}>
              <Ionicons name="flame" size={22} color="#fff" />
              <Text style={[styles.statNum, { color: "#fff" }]}>{streak}</Text>
              <Text style={[styles.statLabel, { color: "#fff" }]}>Day streak</Text>
            </View>
            <View style={[styles.statCard, { backgroundColor: "#FFD166" }]}>
              <Ionicons name="checkmark-done" size={22} color="#000" />
              <Text style={styles.statNum}>{done}/{total}</Text>
              <Text style={styles.statLabel}>Today</Text>
            </View>
          </View>

          {/* Completion rate */}
          <View style={styles.rateCard} testID="completion-rate-card">
            <View style={{ flex: 1 }}>
              <Text style={styles.rateLabel}>Completion rate</Text>
              <Text style={styles.rateNum}>{rate}%</Text>
            </View>
            <View style={styles.rateBarOuter}>
              <View style={[styles.rateBarInner, { width: `${rate}%` }]} />
            </View>
          </View>

          {/* Achievements */}
          <Text style={styles.sectionTitle}>Achievements</Text>
          <View style={styles.achGrid}>
            {ACHIEVEMENTS.map((a, i) => (
              <View key={i} style={styles.achCard} testID={`achievement-${i}`}>
                <View style={[styles.achIcon, { backgroundColor: a.color }]}>
                  <Ionicons name={a.icon as any} size={24} color="#fff" />
                </View>
                <Text style={styles.achLabel}>{a.label}</Text>
              </View>
            ))}
          </View>

          <View style={{ height: 24 }} />
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#F8F9FA" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 8,
  },
  headerTitle: { fontSize: 20, fontWeight: "900" },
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
  body: { paddingHorizontal: 24 },
  mascotCard: {
    backgroundColor: "#FFE89A",
    borderRadius: 28,
    paddingVertical: 18,
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#000",
    marginTop: 8,
  },
  mascot: { width: width * 0.55, height: width * 0.55 },
  name: { fontSize: 28, fontWeight: "900", color: "#000", marginTop: 4 },
  subtitle: { fontSize: 14, fontWeight: "600", color: "#444", marginBottom: 12 },

  statsRow: { flexDirection: "row", gap: 12, marginTop: 16 },
  statCard: {
    flex: 1,
    borderRadius: 24,
    padding: 18,
    borderWidth: 2,
    borderColor: "#000",
    minHeight: 120,
    justifyContent: "space-between",
  },
  statNum: { fontSize: 30, fontWeight: "900", color: "#000", marginTop: 6 },
  statLabel: { fontSize: 13, fontWeight: "700", color: "#000" },

  rateCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 24,
    padding: 18,
    borderWidth: 2,
    borderColor: "#000",
    marginTop: 14,
    gap: 14,
  },
  rateLabel: { fontSize: 13, fontWeight: "700", color: "#444" },
  rateNum: { fontSize: 28, fontWeight: "900", color: "#000" },
  rateBarOuter: {
    flex: 1.2,
    height: 14,
    backgroundColor: "#E5E5E5",
    borderRadius: 999,
    borderWidth: 2,
    borderColor: "#000",
    overflow: "hidden",
  },
  rateBarInner: {
    height: "100%",
    backgroundColor: "#06D6A0",
  },

  sectionTitle: {
    fontSize: 12,
    fontWeight: "800",
    textTransform: "uppercase",
    letterSpacing: 1,
    color: "#444",
    marginTop: 22,
    marginBottom: 10,
  },
  achGrid: { flexDirection: "row", flexWrap: "wrap", gap: 12 },
  achCard: {
    width: (width - 24 * 2 - 12) / 2,
    backgroundColor: "#fff",
    borderRadius: 22,
    paddingVertical: 18,
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#000",
  },
  achIcon: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#000",
    marginBottom: 8,
  },
  achLabel: { fontSize: 14, fontWeight: "800", color: "#000" },
});
