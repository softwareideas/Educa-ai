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
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.iconBtn}
            onPress={() => router.back()}
            testID="profile-back-button"
            activeOpacity={0.8}
          >
            <Ionicons name="chevron-back" size={22} color="#1A1B25" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Your stats</Text>
          <TouchableOpacity
            style={styles.iconBtn}
            testID="profile-settings-button"
            activeOpacity={0.8}
          >
            <Ionicons name="settings-outline" size={20} color="#1A1B25" />
          </TouchableOpacity>
        </View>

        <ScrollView
          contentContainerStyle={styles.body}
          showsVerticalScrollIndicator={false}
        >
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

          <View style={styles.statsRow}>
            <View
              style={[
                styles.statCard,
                { backgroundColor: "#EF476F", shadowColor: "#EF476F" },
              ]}
            >
              <Ionicons name="flame" size={24} color="#fff" />
              <Text style={[styles.statNum, { color: "#fff" }]}>{streak}</Text>
              <Text style={[styles.statLabel, { color: "#fff" }]}>
                Day streak
              </Text>
            </View>
            <View
              style={[
                styles.statCard,
                { backgroundColor: "#FFD166", shadowColor: "#FFD166" },
              ]}
            >
              <Ionicons name="checkmark-done" size={24} color="#1A1B25" />
              <Text style={styles.statNum}>
                {done}/{total}
              </Text>
              <Text style={styles.statLabel}>Today</Text>
            </View>
          </View>

          <View style={styles.rateCard} testID="completion-rate-card">
            <View style={{ flex: 1 }}>
              <Text style={styles.rateLabel}>Completion rate</Text>
              <Text style={styles.rateNum}>{rate}%</Text>
            </View>
            <View style={styles.rateBarOuter}>
              <View
                style={[styles.rateBarInner, { width: `${rate}%` as any }]}
              />
            </View>
          </View>

          <Text style={styles.sectionTitle}>Achievements</Text>
          <View style={styles.achGrid}>
            {ACHIEVEMENTS.map((a, i) => (
              <View
                key={i}
                style={[styles.achCard, { shadowColor: a.color }]}
                testID={`achievement-${i}`}
              >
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
  root: { flex: 1, backgroundColor: "#F4F4F8" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 8,
  },
  headerTitle: { fontSize: 20, fontWeight: "900", color: "#1A1B25" },
  iconBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#1A1B25",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
  },
  body: { paddingHorizontal: 24 },
  mascotCard: {
    backgroundColor: "#FFE89A",
    borderRadius: 32,
    paddingVertical: 18,
    alignItems: "center",
    marginTop: 8,
    shadowColor: "#FFD166",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.35,
    shadowRadius: 20,
    elevation: 8,
  },
  mascot: { width: width * 0.55, height: width * 0.55 },
  name: { fontSize: 28, fontWeight: "900", color: "#1A1B25", marginTop: 4 },
  subtitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "rgba(26,27,37,0.7)",
    marginBottom: 12,
  },

  statsRow: { flexDirection: "row", gap: 14, marginTop: 18 },
  statCard: {
    flex: 1,
    borderRadius: 26,
    padding: 18,
    minHeight: 130,
    justifyContent: "space-between",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 6,
  },
  statNum: {
    fontSize: 32,
    fontWeight: "900",
    color: "#1A1B25",
    marginTop: 6,
    letterSpacing: -1,
  },
  statLabel: { fontSize: 13, fontWeight: "700", color: "#1A1B25" },

  rateCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 26,
    padding: 20,
    marginTop: 14,
    gap: 14,
    shadowColor: "#1A1B25",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 14,
    elevation: 3,
  },
  rateLabel: { fontSize: 13, fontWeight: "700", color: "#5A5C72" },
  rateNum: { fontSize: 30, fontWeight: "900", color: "#1A1B25", letterSpacing: -1 },
  rateBarOuter: {
    flex: 1.2,
    height: 14,
    backgroundColor: "#EFEFF4",
    borderRadius: 999,
    overflow: "hidden",
  },
  rateBarInner: {
    height: "100%",
    backgroundColor: "#06D6A0",
    borderRadius: 999,
  },

  sectionTitle: {
    fontSize: 12,
    fontWeight: "800",
    textTransform: "uppercase",
    letterSpacing: 1,
    color: "#5A5C72",
    marginTop: 24,
    marginBottom: 12,
  },
  achGrid: { flexDirection: "row", flexWrap: "wrap", gap: 14 },
  achCard: {
    width: (width - 24 * 2 - 14) / 2,
    backgroundColor: "#fff",
    borderRadius: 24,
    paddingVertical: 22,
    alignItems: "center",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 4,
  },
  achIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  achLabel: { fontSize: 14, fontWeight: "800", color: "#1A1B25" },
});
