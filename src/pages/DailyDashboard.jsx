import { Link } from "react-router-dom";
import { calculateStreaks, getTodayStr } from "../data/streakUtils";

function DailyDashboard({ habitData }) {
  const { habits, toggleCheckIn } = habitData;
  const today = getTodayStr();

  const doneCount = habits.filter((h) => h.checkIns.includes(today)).length;
  const progress = habits.length === 0 ? 0 : Math.round((doneCount / habits.length) * 100);

  return (
    <div className="dashboard-page">
      <header className="page-header dashboard-header">
        <div>
          <span className="eyebrow">Today</span>
          <h1>My habits</h1>
          <p className="page-intro">
            Keep your daily routine simple and stay consistent with a focused check-in flow.
          </p>
        </div>

        <div className="dashboard-summary">
          <div className="summary-item">
            <span>Completed</span>
            <strong>{doneCount}</strong>
          </div>
          <div className="summary-item">
            <span>Progress</span>
            <strong>{progress}%</strong>
          </div>
        </div>
      </header>

      <section className="dashboard-progress-card">
        <div className="progress-bar-header">
          <span>Today's progress</span>
          <strong>{progress}%</strong>
        </div>
        <div className="progress-bar-container">
          <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
        </div>
        <p className="progress-copy">{doneCount} of {habits.length} habits completed today</p>
      </section>

      <section className="habit-section">
        {habits.length === 0 ? (
          <div className="empty-state">
            <p>No habits yet.</p>
            <Link to="/add-habit" className="primary-button">
              Add a habit
            </Link>
          </div>
        ) : (
          <div className="habit-cards">
            {habits.map((h) => {
              const { current, longest } = calculateStreaks(h.checkIns);
              const checkedToday = h.checkIns.includes(today);
              return (
                <div key={h.id} className={`habit-card ${checkedToday ? "checked" : ""}`}>
                  <div className="habit-card-header">
                    <span className="habit-name">{h.name}</span>
                    <span className={`tag tag-${h.category}`}>{h.category}</span>
                  </div>
                  <div className="habit-meta">
                    <span>Current streak: <strong>{current}</strong></span>
                    <span>Longest streak: <strong>{longest}</strong></span>
                  </div>
                  <label className="checkbox-toggle">
                    <input
                      type="checkbox"
                      checked={checkedToday}
                      onChange={() => toggleCheckIn(h.id, today)}
                    />
                    Mark done today
                  </label>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

export default DailyDashboard;
