


function AboutPage() {
  return (
    <div className="about-page">
      <header className="page-header">
        <div>
          <span className="eyebrow">About</span>
          <h1>HabitTracker in a nutshell</h1>
          <p className="page-intro">
            A simple planner for building daily routines, tracking streaks, and seeing your progress at a glance.
          </p>
        </div>
      </header>

      <section className="about-intro">
        <p>
          HabitTracker helps users build better habits through daily check-ins,
          streak tracking, progress insights, and consistency visualization.
        </p>
      </section>

      <section className="feature-grid">
        <div className="feature-card">
          <h3>Daily habits</h3>
          <p>Log habits quickly each day and keep your routine visible.</p>
        </div>
        <div className="feature-card">
          <h3>Streak tracking</h3>
          <p>See your current streak and longest streak in one place.</p>
        </div>
        <div className="feature-card">
          <h3>Progress dashboard</h3>
          <p>Monitor completion rate and habits checked off today.</p>
        </div>
        <div className="feature-card">
          <h3>Heatmap insights</h3>
          <p>Spot consistency patterns and stay motivated over time.</p>
        </div>
        <div className="feature-card">
          <h3>LocalStorage ready</h3>
          <p>Your progress is saved in the browser for fast local access.</p>
        </div>
        <div className="feature-card">
          <h3>Responsive layout</h3>
          <p>Works smoothly on desktop and mobile screens alike.</p>
        </div>
      </section>

      <p className="tech-stack">Built with React, JavaScript, and modern CSS.</p>
    </div>
  );
}

export default AboutPage;