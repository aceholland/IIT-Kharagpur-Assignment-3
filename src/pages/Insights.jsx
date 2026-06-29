function Insights({ habitData }) {
  const { habits } = habitData;

  const totalHabits = habits.length;
  const totalCheckIns = habits.reduce(
    (sum, h) => sum + h.checkIns.length,
    0
  );

  const bestHabit =
    habits.length > 0
      ? habits.reduce((a, b) =>
          a.checkIns.length > b.checkIns.length ? a : b
        )
      : null;

  const categoryCount = {};
  habits.forEach((h) => {
    categoryCount[h.category] = (categoryCount[h.category] || 0) + 1;
  });

  return (
    <div className="insights-page">
      <h1>Insights</h1>

      <div className="stats-grid">
        <div className="stat-card">
          <h2>{totalHabits}</h2>
          <p>Total Habits</p>
        </div>

        <div className="stat-card">
          <h2>{totalCheckIns}</h2>
          <p>Total Check-ins</p>
        </div>

        <div className="stat-card">
          <h2>{bestHabit ? bestHabit.name : "-"}</h2>
          <p>Most Consistent Habit</p>
        </div>
      </div>

      <h2>Categories</h2>

      <ul>
        {Object.entries(categoryCount).map(([cat, count]) => (
          <li key={cat}>
            {cat}: {count}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Insights;