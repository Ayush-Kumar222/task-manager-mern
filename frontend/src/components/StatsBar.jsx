import { useEffect } from 'react';
import { useTasks } from '../context/TaskContext';

const StatCard = ({ label, value, color, icon }) => (
  <div className={`stat-card stat-card--${color}`}>
    <div className="stat-icon">{icon}</div>
    <div className="stat-value">{value ?? '—'}</div>
    <div className="stat-label">{label}</div>
  </div>
);

const StatsBar = () => {
  const { stats, loadStats } = useTasks();

  useEffect(() => {
    loadStats();
  }, []);

  return (
    <div className="stats-grid">
      <StatCard label="Total Tasks" value={stats?.total} color="blue" icon="📋" />
      <StatCard label="Completed" value={stats?.completed} color="green" icon="✅" />
      <StatCard label="Pending" value={stats?.pending} color="yellow" icon="⏳" />
      <StatCard label="Overdue" value={stats?.overdue} color="red" icon="🔥" />
      {stats?.total > 0 && (
        <div className="stat-card stat-card--purple stat-card--wide">
          <div className="stat-icon">📊</div>
          <div className="stat-progress-label">
            <span>Completion Rate</span>
            <span className="stat-value">{stats.completionRate}%</span>
          </div>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${stats.completionRate}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default StatsBar;
