import { useState, useEffect } from "react";

const STORAGE_KEY = "habit-tracker-data";

export function useHabits() {
  const [habits, setHabits] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setHabits(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
  }, [habits]);

  function addHabit(habit) {
    setHabits((prev) => [
      ...prev,
      { ...habit, id: Date.now().toString(), checkIns: [] },
    ]);
  }

  function deleteHabit(id) {
    setHabits((prev) => prev.filter((h) => h.id !== id));
  }

  function editHabit(id, updates) {
    setHabits((prev) =>
      prev.map((h) => (h.id === id ? { ...h, ...updates } : h))
    );
  }

  function toggleCheckIn(id, dateStr) {
    setHabits((prev) =>
      prev.map((h) => {
        if (h.id !== id) return h;
        const hasToday = h.checkIns.includes(dateStr);
        const checkIns = hasToday
          ? h.checkIns.filter((d) => d !== dateStr)
          : [...h.checkIns, dateStr];
        return { ...h, checkIns };
      })
    );
  }

  return { habits, addHabit, deleteHabit, editHabit, toggleCheckIn };
}