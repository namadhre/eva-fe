import { useSelector } from 'react-redux';
import './HeadsUpHealth.css';

const HeadsUpHealth = () => {
  const headsUpHealth = useSelector((state) => state.dashboard.headsUpHealth);

  return (
    <div className="headsup-card">
      <div className="card-header">
        <h3>HeadsUp Health</h3>
        <p className="card-subtitle">Sync status</p>
      </div>
      
      <div className="sync-status">
        <div className="status-indicator">
          <span className="status-dot connected"></span>
          <div className="status-text">
            <p className="status-label">Connected</p>
            <p className="status-time">Last sync: {headsUpHealth.lastSync}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeadsUpHealth;

