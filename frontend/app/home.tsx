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
const H_PAD = 24;
const COL_GAP = 14;
const COL_W = (width - H_PAD * 2 - COL_GAP) / 2;

const DAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function getWeekDates() {
  const today = new Date();
  const start = new Date(today);
  start.setDate(today.getDate() - today.getDay());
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

  // Split habits into 2 columns alternately for masonry
  const colA: Habit[] = [];
  const colB: Habit[] = [];
  habits.forEach((h, i) => (i % 2 === 0 ? colA.push(h) : colB.push(h)));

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
            activeOpacity={0.8}
          >
            <Ionicons name="stats-chart" size={20} color="#1A1B25" />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.iconBtn}
            testID="home-bell-button"
            activeOpacity={0.8}
          >
            <Ionicons name="notifications-outline" size={20} color="#1A1B25" />
            <View style={styles.dot} />
          </TouchableOpacity>
        </View>

        {/* Week selector */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.weekScroll}
          contentContainerStyle={styles.weekRow}
        >
          {week.map((d, i) => {
            const active = i === selectedDay;
            const todayIdx = new Date().getDay();
            const isPast = i < todayIdx && !active;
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
                activeOpacity={0.85}
              >
                <Text
                  style={[
                    styles.dayNum,
                    active && styles.dayNumActive,
                    !active && isPast && styles.dayNumPast,
                  ]}
                >
                  {d.getDate()}
                </Text>
                <Text
                  style={[
                    styles.dayLabel,
                    active && styles.dayLabelActive,
                    !active && isPast && styles.dayLabelPast,
                  ]}
                >
                  {DAY_LABELS[d.getDay()]}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Habit masonry grid */}
        <ScrollView
          contentContainerStyle={styles.scrollBody}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.masonry}>
            <View style={styles.col}>
              {colA.map((h) => (
                <HabitCard
                  key={h.id}
                  habit={h}
                  onToggle={() => toggleHabit(h.id)}
                  onPress={() =>
                    router.push({ pathname: "/timer", params: { id: h.id } })
                  }
                />
              ))}
            </View>
            <View style={styles.col}>
              {colB.map((h) => (
                <HabitCard
                  key={h.id}
                  habit={h}
                  onToggle={() => toggleHabit(h.id)}
                  onPress={() =>
                    router.push({ pathname: "/timer", params: { id: h.id } })
                  }
                />
              ))}
            </View>
          </View>
          <View style={{ height: 130 }} />
        </ScrollView>

        {/* Bottom Nav */}
        <View style={styles.bottomNav} pointerEvents="box-none">
          <View style={styles.navBar}>
            <TouchableOpacity
              style={styles.navBtn}
              testID="nav-home"
              activeOpacity={0.7}
            >
              <Ionicons name="home" size={24} color="#1A1B25" />
            </TouchableOpacity>

            <View style={{ width: 78 }} />

            <TouchableOpacity
              style={styles.navBtn}
              onPress={() => router.push("/profile")}
              testID="nav-profile"
              activeOpacity={0.7}
            >
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{completed}</Text>
              </View>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.fab}
            onPress={() => router.push("/add-habit")}
            testID="nav-add-button"
            activeOpacity={0.85}
          >
            <Ionicons name="add" size={36} color="#fff" />
          </TouchableOpacity>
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
  const textColor = dark ? "#FFFFFF" : "#1A1B25";
  const subColor = dark ? "rgba(255,255,255,0.85)" : "rgba(26,27,37,0.65)";
  const isTall = habit.size === "tall";
  const cardHeight = isTall ? 200 : 140;

  return (
    <TouchableOpacity
      style={[
        styles.card,
        {
          backgroundColor: bg,
          height: cardHeight,
          shadowColor: bg,
        },
      ]}
      activeOpacity={0.92}
      onPress={onPress}
      testID={`habit-card-${habit.id}`}
    >
      <View style={styles.cardTop}>
        <View
          style={[
            styles.iconBox,
            {
              backgroundColor: dark
                ? "rgba(255,255,255,0.22)"
                : "rgba(255,255,255,0.55)",
            },
          ]}
        >
          <Ionicons name={habit.icon as any} size={22} color={textColor} />
        </View>
        <TouchableOpacity
          onPress={onToggle}
          style={[
            styles.checkBox,
            {
              backgroundColor: habit.done
                ? "#1A1B25"
                : dark
                ? "rgba(255,255,255,0.25)"
                : "rgba(255,255,255,0.6)",
            },
          ]}
          testID={`habit-toggle-${habit.id}`}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          {habit.done && <Ionicons name="checkmark" size={16} color="#fff" />}
        </TouchableOpacity>
      </View>

      <View>
        <Text
          style={[styles.cardTitle, { color: textColor }]}
          numberOfLines={1}
        >
          {habit.title}
        </Text>
        <Text
          style={[styles.cardSub, { color: subColor }]}
          numberOfLines={2}
        >
          {habit.subtitle}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#F4F4F8" },
  headerRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    paddingHorizontal: H_PAD,
    paddingTop: 12,
    paddingBottom: 18,
    gap: 8,
  },
  greetSmall: { fontSize: 17, fontWeight: "600", color: "#5A5C72" },
  greetBig: {
    fontSize: 38,
    fontWeight: "900",
    color: "#1A1B25",
    letterSpacing: -1,
    lineHeight: 42,
  },
  iconBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 6,
    shadowColor: "#1A1B25",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
  },
  dot: {
    position: "absolute",
    top: 11,
    right: 11,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#EF476F",
  },
  weekScroll: {
    flexGrow: 0,
    flexShrink: 0,
    height: 110,
  },
  weekRow: {
    paddingHorizontal: H_PAD,
    gap: 10,
    paddingTop: 6,
    paddingBottom: 20,
    alignItems: "center",
  },
  dayPill: {
    width: 60,
    height: 80,
    borderRadius: 22,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#1A1B25",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  dayPillActive: {
    backgroundColor: "#1A1B25",
    shadowColor: "#1A1B25",
    shadowOpacity: 0.25,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },
  dayPillPast: { backgroundColor: "#06D6A0" },
  dayNum: { fontSize: 22, fontWeight: "900", color: "#1A1B25" },
  dayNumActive: { color: "#fff" },
  dayNumPast: { color: "#1A1B25" },
  dayLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: "#5A5C72",
    marginTop: 2,
  },
  dayLabelActive: { color: "#fff" },
  dayLabelPast: { color: "#1A1B25" },

  scrollBody: { paddingHorizontal: H_PAD },
  masonry: {
    flexDirection: "row",
    gap: COL_GAP,
  },
  col: {
    flex: 1,
    gap: COL_GAP,
  },

  card: {
    width: "100%",
    borderRadius: 28,
    padding: 18,
    justifyContent: "space-between",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.18,
    shadowRadius: 18,
    elevation: 6,
  },
  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  checkBox: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  cardTitle: {
    fontSize: 19,
    fontWeight: "900",
    letterSpacing: -0.5,
  },
  cardSub: { fontSize: 13, fontWeight: "600", marginTop: 4, lineHeight: 17 },

  bottomNav: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: H_PAD,
    paddingBottom: 22,
    alignItems: "center",
  },
  navBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FFFFFF",
    borderRadius: 999,
    paddingHorizontal: 22,
    paddingVertical: 10,
    width: "100%",
    shadowColor: "#1A1B25",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 8,
  },
  navBtn: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
  },
  fab: {
    position: "absolute",
    bottom: 6,
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "#5468FF",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#5468FF",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.45,
    shadowRadius: 18,
    elevation: 12,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#EF476F",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { color: "#fff", fontWeight: "900", fontSize: 15 },
});
