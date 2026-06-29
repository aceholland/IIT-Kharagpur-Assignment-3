import { Link } from "react-router-dom";
import { calculateStreaks, getTodayStr } from "../data/streakUtils";

function Home({ habitData }) {
  const { habits } = habitData;
  const today = getTodayStr();

  const totalCheckIns = habits.reduce((sum, h) => sum + h.checkIns.length, 0);

  const bestCurrentStreak = habits.reduce((max, h) => {
    const { current } = calculateStreaks(h.checkIns);
    return Math.max(max, current);
  }, 0);

  const doneToday = habits.filter((h) => h.checkIns.includes(today)).length;
  const completionRate = habits.length === 0 ? 0 : Math.round((doneToday / habits.length) * 100);

  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-left">
          <span className="eyebrow">Consistency made simple</span>
          <h1>Build streaks that stick.</h1>
          <p className="hero-copy">
            Track daily habits, grow consistency, and keep momentum with a clean habit dashboard built for focus.
          </p>

          <div className="hero-summary">
            <div className="hero-summary-card">
              <span>Best streak</span>
              <strong>{bestCurrentStreak} days</strong>
            </div>
            <div className="hero-summary-card">
              <span>Today’s completion</span>
              <strong>{completionRate}%</strong>
            </div>
          </div>

          <Link to="/dashboard" className="primary-button">
            Begin Tracking
          </Link>
        </div>

        <div className="hero-right">
          <div className="hero-visual">
            <svg viewBox="0 0 200 200" width="220" height="220">
              <circle cx="100" cy="100" r="80" fill="#4f8cff33" />
              <circle cx="100" cy="100" r="50" fill="#6ee7b755" />
            </svg>
          </div>
        </div>
      </section>

      <section className="home-cards">
        <div className="stat-card">
          <span className="card-label">Total check-ins</span>
          <strong className="stat-number">{totalCheckIns}</strong>
        </div>
        <div className="stat-card">
          <span className="card-label">Habits tracked</span>
          <strong className="stat-number">{habits.length}</strong>
        </div>
        <div className="stat-card">
          <span className="card-label">Completed today</span>
          <strong className="stat-number">{doneToday}</strong>
        </div>
      </section>
    </div>
  );
}

export default Home;