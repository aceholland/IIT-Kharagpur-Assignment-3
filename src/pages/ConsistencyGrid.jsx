import { useState, useMemo } from "react";
import { getTodayStr } from "../data/streakUtils";

function ConsistencyGrid({ habitData }) {
  const { habits } = habitData;
  const [days, setDays] = useState(30);
  const [filter, setFilter] = useState("All");

  const categories = ["All", ...new Set(habits.map((h) => h.category))];

  const filteredHabits = filter === "All" ? habits : habits.filter((h) => h.category === filter);

  const dateList = useMemo(() => {
    const arr = [];
    for (let i = days - 1; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      arr.push(d.toISOString().split("T")[0]);
    }
    return arr;
  }, [days]);

  function countForDate(dateStr) {
    return filteredHabits.filter((h) => h.checkIns.includes(dateStr)).length;
  }

  function levelClass(count, total) {
    if (total === 0 || count === 0) return "level-0";
    const ratio = count / total;
    if (ratio < 0.34) return "level-1";
    if (ratio < 0.67) return "level-2";
    return "level-3";
  }

  return (
    <div className="consistency-page">
      <h1>Consistency Grid</h1>

      <select value={filter} onChange={(e) => setFilter(e.target.value)}>
        {categories.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>
      {" "}
      <select value={days} onChange={(e) => setDays(Number(e.target.value))}>
        <option value={7}>Last 7 days</option>
        <option value={30}>Last 30 days</option>
      </select>

      <div className="heatmap-grid">
        {dateList.map((d) => {
          const count = countForDate(d);
          return (
            <div
              key={d}
              className={`heatmap-cell ${levelClass(count, filteredHabits.length)}`}
              title={`${d}: ${count} habit(s) completed`}
            />
          );
        })}
      </div>

      <p className="motivation-msg">
        {filteredHabits.length === 0
          ? "Add a habit to start your streak!"
          : "Keep showing up — consistency compounds. 🔥"}
      </p>
    </div>
  );
}

export default ConsistencyGrid;