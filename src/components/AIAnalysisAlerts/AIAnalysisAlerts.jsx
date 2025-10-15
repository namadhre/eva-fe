import { useSelector } from 'react-redux';
import './AIAnalysisAlerts.css';

const AIAnalysisAlerts = () => {
  const alerts = useSelector((state) => state.doctor.aiAnalysisAlerts);

  const getIcon = (iconColor) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={iconColor} strokeWidth="2">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
      <polyline points="14 2 14 8 20 8"></polyline>
      <line x1="16" y1="13" x2="8" y2="13"></line>
      <line x1="16" y1="17" x2="8" y2="17"></line>
    </svg>
  );

  const getPriorityBadge = (priority) => {
    const colors = {
      'High Priority': { bg: '#ffe8e8', text: '#fa5252' },
      'Normal': { bg: '#e7f5ff', text: '#4dabf7' },
      'Review Needed': { bg: '#fff4e6', text: '#fd7e14' },
    };
    const color = colors[priority] || colors['Normal'];
    return (
      <span className="priority-badge" style={{ backgroundColor: color.bg, color: color.text }}>
        {priority}
      </span>
    );
  };

  return (
    <div className="ai-alerts-section">
      <div className="ai-alerts-header">
        <h3>AI Analysis Alerts</h3>
        <p className="ai-alerts-subtitle">New cases automatically analyzed and ready for review</p>
      </div>
      
      <div className="ai-alerts-list">
        {alerts.map((alert) => (
          <div key={alert.id} className="ai-alert-card" style={{ backgroundColor: alert.bgColor }}>
            <div className="ai-alert-icon">
              {alert.type === 'critical' && (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={alert.iconColor} strokeWidth="2">
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="12" y1="8" x2="12" y2="12"></line>
                  <line x1="12" y1="16" x2="12.01" y2="16"></line>
                </svg>
              )}
              {alert.type !== 'critical' && getIcon(alert.iconColor)}
            </div>
            
            <div className="ai-alert-content">
              <div className="ai-alert-title-row">
                <h4 className="ai-alert-title">{alert.title}</h4>
                {getPriorityBadge(alert.priority)}
              </div>
              <p className="ai-alert-description">{alert.description}</p>
              <button className="ai-alert-action">{alert.actionLabel} →</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AIAnalysisAlerts;

