import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useHabits, COLOR_MAP, Habit } from "../src/HabitContext";

const { width } = Dimensions.get("window");
const CARD_W = (width - 28 * 2 - 14) / 2;

const DAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function getWeekDates() {
  const today = new Date();
  const start = new Date(today);
  start.setDate(today.getDate() - today.getDay()); // Sunday
  return Array.from({ length: 7 }).map((_, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    return d;
  });
}

export default function Home() {
  const router = useRouter();
  const { habits, toggleHabit, selectedDay, setSelectedDay } = useHabits();
  const week = getWeekDates();
  const completed = habits.filter((h) => h.done).length;

  return (
    <View style={styles.root}>
      <SafeAreaView style={{ flex: 1 }} edges={["top"]}>
        {/* Header */}
        <View style={styles.headerRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.greetSmall}>Good morning,</Text>
            <Text style={styles.greetBig} testID="home-greeting">
              Diana
            </Text>
          </View>
          <TouchableOpacity
            style={styles.iconBtn}
            onPress={() => router.push("/profile")}
            testID="home-stats-button"
          >
            <Ionicons name="stats-chart" size={20} color="#000" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn} testID="home-bell-button">
            <Ionicons name="notifications-outline" size={20} color="#000" />
            <View style={styles.dot} />
          </TouchableOpacity>
        </View>

        {/* Week selector */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.weekRow}
        >
          {week.map((d, i) => {
            const active = i === selectedDay;
            const isPast = i < new Date().getDay();
            return (
              <TouchableOpacity
                key={i}
                onPress={() => setSelectedDay(i)}
                style={[
                  styles.dayPill,
                  active && styles.dayPillActive,
                  !active && isPast && styles.dayPillPast,
                ]}
                testID={`day-pill-${i}`}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.dayNum,
                    active && styles.dayNumActive,
                  ]}
                >
                  {d.getDate()}
                </Text>
                <Text
                  style={[
                    styles.dayLabel,
                    active && styles.dayLabelActive,
                  ]}
                >
                  {DAY_LABELS[d.getDay()]}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Habit grid */}
        <ScrollView
          contentContainerStyle={styles.grid}
          showsVerticalScrollIndicator={false}
        >
          {habits.map((h) => (
            <HabitCard
              key={h.id}
              habit={h}
              onToggle={() => toggleHabit(h.id)}
              onPress={() => router.push({ pathname: "/timer", params: { id: h.id } })}
            />
          ))}
          <View style={{ height: 120 }} />
        </ScrollView>

        {/* Bottom Nav */}
        <View style={styles.bottomNav} pointerEvents="box-none">
          <View style={styles.navInner}>
            <TouchableOpacity style={styles.navBtn} testID="nav-home">
              <Ionicons name="home" size={26} color="#000" />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.fab}
              onPress={() => router.push("/add-habit")}
              testID="nav-add-button"
              activeOpacity={0.85}
            >
              <Ionicons name="add" size={36} color="#fff" />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.navBtn}
              onPress={() => router.push("/profile")}
              testID="nav-profile"
            >
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{completed}</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}

function HabitCard({
  habit,
  onToggle,
  onPress,
}: {
  habit: Habit;
  onToggle: () => void;
  onPress: () => void;
}) {
  const bg = COLOR_MAP[habit.color];
  const dark = habit.color === "blue" || habit.color === "pink";
  const textColor = dark ? "#FFFFFF" : "#000000";
  const subColor = dark ? "rgba(255,255,255,0.85)" : "rgba(0,0,0,0.65)";

  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: bg, width: CARD_W }]}
      activeOpacity={0.9}
      onPress={onPress}
      testID={`habit-card-${habit.id}`}
    >
      <View style={styles.cardTop}>
        <View
          style={[
            styles.iconBox,
            { backgroundColor: dark ? "rgba(255,255,255,0.18)" : "rgba(0,0,0,0.08)" },
          ]}
        >
          <Ionicons name={habit.icon as any} size={22} color={textColor} />
        </View>
        <TouchableOpacity
          onPress={onToggle}
          style={[
            styles.checkBox,
            habit.done && styles.checkBoxDone,
            { borderColor: textColor },
          ]}
          testID={`habit-toggle-${habit.id}`}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          {habit.done && <Ionicons name="checkmark" size={16} color="#fff" />}
        </TouchableOpacity>
      </View>

      <View>
        <Text style={[styles.cardTitle, { color: textColor }]} numberOfLines={1}>
          {habit.title}
        </Text>
        <Text style={[styles.cardSub, { color: subColor }]} numberOfLines={1}>
          {habit.subtitle}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#F8F9FA" },
  headerRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    paddingHorizontal: 28,
    paddingTop: 12,
    paddingBottom: 16,
    gap: 8,
  },
  greetSmall: { fontSize: 18, fontWeight: "600", color: "#222" },
  greetBig: {
    fontSize: 38,
    fontWeight: "900",
    color: "#000",
    letterSpacing: -1,
    lineHeight: 42,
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
    marginLeft: 6,
  },
  dot: {
    position: "absolute",
    top: 10,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#EF476F",
  },
  weekRow: {
    paddingHorizontal: 28,
    gap: 10,
    paddingBottom: 18,
  },
  dayPill: {
    width: 60,
    height: 78,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
    borderWidth: 2,
    borderColor: "#000",
    alignItems: "center",
    justifyContent: "center",
  },
  dayPillActive: { backgroundColor: "#000" },
  dayPillPast: { backgroundColor: "#06D6A0" },
  dayNum: { fontSize: 22, fontWeight: "900", color: "#000" },
  dayNumActive: { color: "#fff" },
  dayLabel: { fontSize: 11, fontWeight: "700", color: "#000", marginTop: 2 },
  dayLabelActive: { color: "#fff" },

  grid: {
    paddingHorizontal: 28,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 14,
  },
  card: {
    height: CARD_W * 1.05,
    borderRadius: 28,
    padding: 18,
    borderWidth: 2,
    borderColor: "#000",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  checkBox: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  checkBoxDone: { backgroundColor: "#000", borderColor: "#000" },
  cardTitle: { fontSize: 20, fontWeight: "900", letterSpacing: -0.5 },
  cardSub: { fontSize: 13, fontWeight: "600", marginTop: 4 },

  bottomNav: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 28,
    paddingBottom: 24,
  },
  navInner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "transparent",
  },
  navBtn: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
  },
  fab: {
    width: 70,
    height: 70,
    borderRadius: 24,
    backgroundColor: "#5468FF",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#000",
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#EF476F",
    borderWidth: 2,
    borderColor: "#000",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { color: "#fff", fontWeight: "900", fontSize: 16 },
});
