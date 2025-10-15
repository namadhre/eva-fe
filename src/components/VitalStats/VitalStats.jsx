import { useSelector } from 'react-redux';
import './VitalStats.css';

const VitalStats = () => {
  const vitalStats = useSelector((state) => state.dashboard.vitalStats);

  const getIcon = (iconName) => {
    switch (iconName) {
      case 'heart':
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        );
      case 'activity':
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
          </svg>
        );
      case 'moon':
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
          </svg>
        );
      case 'droplet':
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"></path>
          </svg>
        );
      case 'steps':
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div className="vital-stats-section">
      <div className="section-header">
        <h3>Latest Vital Stats</h3>
        <p className="section-subtitle">From HeadsUp Health</p>
      </div>
      
      <div className="vital-stats-grid">
        {vitalStats.map((stat) => (
          <div key={stat.id} className="vital-stat-card">
            <div className="stat-icon" style={{ color: stat.color }}>
              {getIcon(stat.icon)}
            </div>
            <div className="stat-info">
              <p className="stat-name">{stat.name}</p>
              <p className="stat-value">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VitalStats;

