import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
  TouchableWithoutFeedback,
} from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useHabits, COLOR_MAP, HabitColor } from "../src/HabitContext";

const COLOR_OPTIONS: HabitColor[] = [
  "yellow",
  "green",
  "gray",
  "blue",
  "pink",
  "sky",
];

const ICON_OPTIONS = [
  "book",
  "barbell",
  "water",
  "leaf",
  "moon",
  "fast-food",
  "musical-notes",
  "bicycle",
  "pencil",
  "heart",
  "flame",
  "code-slash",
];

export default function AddHabit() {
  const router = useRouter();
  const { addHabit } = useHabits();
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [color, setColor] = useState<HabitColor>("yellow");
  const [icon, setIcon] = useState("book");
  const [duration, setDuration] = useState("20");

  const canSave = title.trim().length > 0;

  const handleSave = () => {
    if (!canSave) return;
    addHabit({
      title: title.trim(),
      subtitle: subtitle.trim() || "New habit",
      color,
      icon,
      durationMin: parseInt(duration, 10) || 10,
      size: "tall",
    });
    router.back();
  };

  return (
    <View style={styles.root}>
      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
          <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <View style={{ flex: 1 }}>
              <View style={styles.header}>
                <TouchableOpacity
                  style={styles.iconBtn}
                  onPress={() => router.back()}
                  testID="add-close-button"
                  activeOpacity={0.8}
                >
                  <Ionicons name="close" size={22} color="#1A1B25" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>New habit</Text>
                <View style={{ width: 44 }} />
              </View>

              <ScrollView
                contentContainerStyle={styles.body}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
              >
                {/* Preview */}
                <View
                  style={[
                    styles.preview,
                    {
                      backgroundColor: COLOR_MAP[color],
                      shadowColor: COLOR_MAP[color],
                    },
                  ]}
                  testID="add-preview"
                >
                  <View style={styles.previewIconWrap}>
                    <Ionicons name={icon as any} size={26} color="#1A1B25" />
                  </View>
                  <View>
                    <Text style={styles.previewTitle} numberOfLines={1}>
                      {title.trim() || "Your habit"}
                    </Text>
                    <Text style={styles.previewSub} numberOfLines={1}>
                      {subtitle.trim() || "Short description"}
                    </Text>
                  </View>
                </View>

                <Text style={styles.label}>Title</Text>
                <TextInput
                  value={title}
                  onChangeText={setTitle}
                  placeholder="e.g. Drink water"
                  placeholderTextColor="#9CA3AF"
                  style={styles.input}
                  testID="add-title-input"
                />

                <Text style={styles.label}>Description</Text>
                <TextInput
                  value={subtitle}
                  onChangeText={setSubtitle}
                  placeholder="e.g. 8 glasses a day"
                  placeholderTextColor="#9CA3AF"
                  style={styles.input}
                  testID="add-subtitle-input"
                />

                <Text style={styles.label}>Duration (minutes)</Text>
                <TextInput
                  value={duration}
                  onChangeText={setDuration}
                  keyboardType="number-pad"
                  style={styles.input}
                  testID="add-duration-input"
                />

                <Text style={styles.label}>Color</Text>
                <View style={styles.row}>
                  {COLOR_OPTIONS.map((c) => (
                    <TouchableOpacity
                      key={c}
                      onPress={() => setColor(c)}
                      style={[
                        styles.colorDot,
                        { backgroundColor: COLOR_MAP[c] },
                        color === c && styles.colorDotActive,
                      ]}
                      testID={`color-${c}`}
                    >
                      {color === c && (
                        <Ionicons name="checkmark" size={20} color="#fff" />
                      )}
                    </TouchableOpacity>
                  ))}
                </View>

                <Text style={styles.label}>Icon</Text>
                <View style={styles.iconGrid}>
                  {ICON_OPTIONS.map((ic) => (
                    <TouchableOpacity
                      key={ic}
                      onPress={() => setIcon(ic)}
                      style={[
                        styles.iconCell,
                        icon === ic && styles.iconCellActive,
                      ]}
                      testID={`icon-${ic}`}
                    >
                      <Ionicons
                        name={ic as any}
                        size={22}
                        color={icon === ic ? "#fff" : "#1A1B25"}
                      />
                    </TouchableOpacity>
                  ))}
                </View>

                <View style={{ height: 40 }} />
              </ScrollView>

              <View style={styles.footer}>
                <TouchableOpacity
                  style={[styles.save, !canSave && { opacity: 0.45 }]}
                  onPress={handleSave}
                  disabled={!canSave}
                  testID="add-save-button"
                  activeOpacity={0.85}
                >
                  <Text style={styles.saveText}>Save habit</Text>
                </TouchableOpacity>
              </View>
            </View>
          </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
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
  body: { paddingHorizontal: 24, paddingTop: 8 },
  preview: {
    height: 140,
    borderRadius: 28,
    padding: 18,
    justifyContent: "space-between",
    marginBottom: 18,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.25,
    shadowRadius: 18,
    elevation: 8,
  },
  previewIconWrap: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: "rgba(255,255,255,0.5)",
    alignItems: "center",
    justifyContent: "center",
  },
  previewTitle: { fontSize: 22, fontWeight: "900", color: "#1A1B25" },
  previewSub: {
    fontSize: 13,
    fontWeight: "600",
    color: "rgba(26,27,37,0.7)",
    marginTop: 2,
  },
  label: {
    fontSize: 12,
    fontWeight: "800",
    textTransform: "uppercase",
    letterSpacing: 1,
    color: "#5A5C72",
    marginTop: 18,
    marginBottom: 10,
  },
  input: {
    backgroundColor: "#fff",
    borderRadius: 18,
    paddingHorizontal: 18,
    paddingVertical: 16,
    fontSize: 16,
    fontWeight: "600",
    color: "#1A1B25",
    shadowColor: "#1A1B25",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  row: { flexDirection: "row", gap: 14, flexWrap: "wrap" },
  colorDot: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#1A1B25",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 3,
  },
  colorDotActive: { transform: [{ scale: 1.12 }] },
  iconGrid: { flexDirection: "row", flexWrap: "wrap", gap: 12 },
  iconCell: {
    width: 54,
    height: 54,
    borderRadius: 18,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#1A1B25",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  iconCellActive: {
    backgroundColor: "#1A1B25",
    shadowOpacity: 0.18,
  },
  footer: {
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 12,
  },
  save: {
    backgroundColor: "#5468FF",
    borderRadius: 999,
    paddingVertical: 20,
    alignItems: "center",
    shadowColor: "#5468FF",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.4,
    shadowRadius: 18,
    elevation: 10,
  },
  saveText: { color: "#fff", fontSize: 17, fontWeight: "800", letterSpacing: 0.3 },
});
