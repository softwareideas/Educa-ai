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
              {/* Header */}
              <View style={styles.header}>
                <TouchableOpacity
                  style={styles.iconBtn}
                  onPress={() => router.back()}
                  testID="add-close-button"
                >
                  <Ionicons name="close" size={22} color="#000" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>New habit</Text>
                <View style={{ width: 42 }} />
              </View>

              <ScrollView
                contentContainerStyle={styles.body}
                keyboardShouldPersistTaps="handled"
              >
                {/* Preview */}
                <View
                  style={[
                    styles.preview,
                    { backgroundColor: COLOR_MAP[color] },
                  ]}
                  testID="add-preview"
                >
                  <View style={styles.previewIconWrap}>
                    <Ionicons name={icon as any} size={26} color="#000" />
                  </View>
                  <Text style={styles.previewTitle} numberOfLines={1}>
                    {title.trim() || "Your habit"}
                  </Text>
                  <Text style={styles.previewSub} numberOfLines={1}>
                    {subtitle.trim() || "Short description"}
                  </Text>
                </View>

                {/* Title */}
                <Text style={styles.label}>Title</Text>
                <TextInput
                  value={title}
                  onChangeText={setTitle}
                  placeholder="e.g. Drink water"
                  placeholderTextColor="#9CA3AF"
                  style={styles.input}
                  testID="add-title-input"
                />

                {/* Subtitle */}
                <Text style={styles.label}>Description</Text>
                <TextInput
                  value={subtitle}
                  onChangeText={setSubtitle}
                  placeholder="e.g. 8 glasses a day"
                  placeholderTextColor="#9CA3AF"
                  style={styles.input}
                  testID="add-subtitle-input"
                />

                {/* Duration */}
                <Text style={styles.label}>Duration (minutes)</Text>
                <TextInput
                  value={duration}
                  onChangeText={setDuration}
                  keyboardType="number-pad"
                  style={styles.input}
                  testID="add-duration-input"
                />

                {/* Color picker */}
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
                    />
                  ))}
                </View>

                {/* Icon picker */}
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
                        color={icon === ic ? "#fff" : "#000"}
                      />
                    </TouchableOpacity>
                  ))}
                </View>

                <View style={{ height: 24 }} />
              </ScrollView>

              {/* Save */}
              <View style={styles.footer}>
                <TouchableOpacity
                  style={[styles.save, !canSave && { opacity: 0.4 }]}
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
  body: { paddingHorizontal: 24, paddingTop: 8 },
  preview: {
    height: 130,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: "#000",
    padding: 16,
    justifyContent: "space-between",
    marginBottom: 18,
  },
  previewIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "rgba(0,0,0,0.1)",
    alignItems: "center",
    justifyContent: "center",
  },
  previewTitle: { fontSize: 22, fontWeight: "900", color: "#000" },
  previewSub: { fontSize: 13, fontWeight: "600", color: "rgba(0,0,0,0.7)" },
  label: {
    fontSize: 12,
    fontWeight: "800",
    textTransform: "uppercase",
    letterSpacing: 1,
    color: "#444",
    marginTop: 14,
    marginBottom: 8,
  },
  input: {
    backgroundColor: "#fff",
    borderWidth: 2,
    borderColor: "#000",
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    fontWeight: "600",
    color: "#000",
  },
  row: { flexDirection: "row", gap: 12, flexWrap: "wrap" },
  colorDot: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: "#000",
  },
  colorDotActive: {
    borderWidth: 4,
    transform: [{ scale: 1.1 }],
  },
  iconGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  iconCell: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: "#fff",
    borderWidth: 2,
    borderColor: "#000",
    alignItems: "center",
    justifyContent: "center",
  },
  iconCellActive: { backgroundColor: "#000" },
  footer: {
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 12,
  },
  save: {
    backgroundColor: "#0A2463",
    borderRadius: 999,
    paddingVertical: 18,
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#000",
  },
  saveText: { color: "#fff", fontSize: 17, fontWeight: "800" },
});
