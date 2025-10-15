import { useSelector } from 'react-redux';
import './MyCases.css';

const MyCases = () => {
  const myCases = useSelector((state) => state.dashboard.myCases);

  return (
    <div className="my-cases-card">
      <div className="card-header">
        <h3>My Cases</h3>
        <p className="card-subtitle">Active treatments</p>
      </div>
      
      <div className="cases-content">
        <div className="cases-icon">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#4dabf7" strokeWidth="2">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
            <line x1="16" y1="13" x2="8" y2="13"></line>
            <line x1="16" y1="17" x2="8" y2="17"></line>
            <polyline points="10 9 9 9 8 9"></polyline>
          </svg>
        </div>
        <div className="cases-info">
          <div className="cases-number">{myCases.activeCases}</div>
          <p className="cases-label">Active cases</p>
        </div>
      </div>
    </div>
  );
};

export default MyCases;

