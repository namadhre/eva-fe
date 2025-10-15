import { useSelector } from 'react-redux';
import { HeartIcon, ActivityIcon, MoonIcon, DropletIcon } from '../../assets/icons';
import './VitalStats.css';

const VitalStats = () => {
  const vitalStats = useSelector((state) => state.dashboard.vitalStats);

  const getIcon = (iconName) => {
    switch (iconName) {
      case 'heart':
        return <HeartIcon />;
      case 'activity':
        return <ActivityIcon />;
      case 'moon':
        return <MoonIcon />;
      case 'droplet':
        return <DropletIcon />;
      case 'steps':
        return <ActivityIcon />;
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

