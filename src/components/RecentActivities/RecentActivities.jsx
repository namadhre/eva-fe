import { useSelector } from 'react-redux';
import './RecentActivities.css';

const RecentActivities = () => {
  const activities = useSelector((state) => state.admin.recentActivities);

  const getIcon = (iconName, color) => {
    switch (iconName) {
      case 'check':
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
            <polyline points="22 4 12 14.01 9 11.01"></polyline>
          </svg>
        );
      case 'upload':
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
            <polyline points="17 8 12 3 7 8"></polyline>
            <line x1="12" y1="3" x2="12" y2="15"></line>
          </svg>
        );
      case 'activity':
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div className="recent-activities-section">
      <div className="section-header">
        <h3>Recent Activities</h3>
        <p className="section-subtitle">Latest system events and actions</p>
      </div>
      
      <div className="activities-list">
        {activities.map((activity) => (
          <div key={activity.id} className="activity-item">
            <div className="activity-icon-wrapper" style={{ backgroundColor: `${activity.iconColor}20` }}>
              {getIcon(activity.icon, activity.iconColor)}
            </div>
            
            <div className="activity-content">
              <h4 className="activity-title">{activity.title}</h4>
              <p className="activity-meta">
                {activity.user} • {activity.timestamp}
              </p>
              <p className="activity-description">{activity.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentActivities;

