import { useSelector } from 'react-redux';
import './HealthScore.css';

const HealthScore = () => {
  const healthScore = useSelector((state) => state.dashboard.healthScore);
  const percentage = (healthScore.score / healthScore.maxScore) * 100;

  return (
    <div className="health-score-card">
      <div className="card-header">
        <h3>Health Score</h3>
        <p className="card-subtitle">Overall wellness rating</p>
      </div>
      
      <div className="score-content">
        <div className="score-info">
          <div className="score-number">
            {healthScore.score}
            <span className="score-max">/{healthScore.maxScore}</span>
          </div>
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${percentage}%` }}
            ></div>
          </div>
        </div>
        
        <div className="health-icon">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#51cf66" strokeWidth="2">
            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
          </svg>
        </div>
      </div>
    </div>
  );
};

export default HealthScore;

