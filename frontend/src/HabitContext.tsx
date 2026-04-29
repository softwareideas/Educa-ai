import React, { createContext, useContext, useState, ReactNode } from "react";

export type HabitColor =
  | "yellow"
  | "green"
  | "gray"
  | "blue"
  | "pink"
  | "sky";

export const COLOR_MAP: Record<HabitColor, string> = {
  yellow: "#FFD166",
  green: "#06D6A0",
  gray: "#E5E5E5",
  blue: "#118AB2",
  pink: "#EF476F",
  sky: "#4CC9F0",
};

export type Habit = {
  id: string;
  title: string;
  subtitle: string;
  color: HabitColor;
  icon: string; // Ionicons name
  durationMin: number;
  done: boolean;
  size: "tall" | "short"; // for masonry layout
};

type Ctx = {
  habits: Habit[];
  addHabit: (h: Omit<Habit, "id" | "done">) => void;
  toggleHabit: (id: string) => void;
  removeHabit: (id: string) => void;
  selectedDay: number;
  setSelectedDay: (d: number) => void;
};

const HabitContext = createContext<Ctx | null>(null);

const seed: Habit[] = [
  {
    id: "1",
    title: "Reading",
    subtitle: "Read 20 pages",
    color: "yellow",
    icon: "book",
    durationMin: 20,
    done: false,
    size: "tall",
  },
  {
    id: "2",
    title: "Household",
    subtitle: "Make bed in the morning",
    color: "green",
    icon: "home",
    durationMin: 10,
    done: false,
    size: "short",
  },
  {
    id: "3",
    title: "Programming",
    subtitle: "Write mini-games in C#",
    color: "gray",
    icon: "code-slash",
    durationMin: 60,
    done: true,
    size: "short",
  },
  {
    id: "4",
    title: "Positive thinking",
    subtitle: "Write 10 affirmations",
    color: "sky",
    icon: "balloon",
    durationMin: 15,
    done: false,
    size: "tall",
  },
  {
    id: "5",
    title: "Financial literacy",
    subtitle: "Record all expenses",
    color: "pink",
    icon: "wallet",
    durationMin: 10,
    done: false,
    size: "tall",
  },
  {
    id: "6",
    title: "Sleep routine",
    subtitle: "Sleep for 8 hours",
    color: "gray",
    icon: "alarm",
    durationMin: 480,
    done: false,
    size: "short",
  },
  {
    id: "7",
    title: "Meditation",
    subtitle: "Calm your mind",
    color: "green",
    icon: "leaf",
    durationMin: 35,
    done: false,
    size: "tall",
  },
];

export function HabitProvider({ children }: { children: ReactNode }) {
  const [habits, setHabits] = useState<Habit[]>(seed);
  const [selectedDay, setSelectedDay] = useState<number>(new Date().getDay());

  const addHabit: Ctx["addHabit"] = (h) => {
    setHabits((prev) => [
      ...prev,
      {
        ...h,
        id: Date.now().toString(),
        done: false,
        size: prev.length % 2 === 0 ? "tall" : "short",
      },
    ]);
  };

  const toggleHabit = (id: string) => {
    setHabits((prev) =>
      prev.map((h) => (h.id === id ? { ...h, done: !h.done } : h))
    );
  };

  const removeHabit = (id: string) => {
    setHabits((prev) => prev.filter((h) => h.id !== id));
  };

  return (
    <HabitContext.Provider
      value={{
        habits,
        addHabit,
        toggleHabit,
        removeHabit,
        selectedDay,
        setSelectedDay,
      }}
    >
      {children}
    </HabitContext.Provider>
  );
}

export function useHabits() {
  const ctx = useContext(HabitContext);
  if (!ctx) throw new Error("useHabits must be used inside HabitProvider");
  return ctx;
}
