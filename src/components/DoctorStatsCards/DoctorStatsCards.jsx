import { useSelector } from 'react-redux';
import './DoctorStatsCards.css';

const DoctorStatsCards = () => {
  const stats = useSelector((state) => state.doctor.stats);

  const statsData = [
    {
      id: 1,
      title: 'Pending Lab Reviews',
      value: stats.pendingLabReviews,
      link: 'View all →',
      icon: 'document',
      iconColor: '#4dabf7',
    },
    {
      id: 2,
      title: 'Upcoming Consultations',
      value: stats.upcomingConsultations,
      link: 'View schedule →',
      icon: 'video',
      iconColor: '#9775fa',
    },
    {
      id: 3,
      title: 'AI Alerts',
      value: stats.aiAlerts,
      link: 'Review alerts →',
      icon: 'alert',
      iconColor: '#fd7e14',
    },
  ];

  const getIcon = (iconName, color) => {
    switch (iconName) {
      case 'document':
        return (
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
            <line x1="16" y1="13" x2="8" y2="13"></line>
            <line x1="16" y1="17" x2="8" y2="17"></line>
          </svg>
        );
      case 'video':
        return (
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
            <polygon points="23 7 16 12 23 17 23 7"></polygon>
            <rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect>
          </svg>
        );
      case 'alert':
        return (
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="12" y1="8" x2="12" y2="12"></line>
            <line x1="12" y1="16" x2="12.01" y2="16"></line>
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div className="doctor-stats-grid">
      {statsData.map((stat) => (
        <div key={stat.id} className="doctor-stat-card">
          <div className="doctor-stat-header">
            <h3 className="doctor-stat-title">{stat.title}</h3>
          </div>
          <div className="doctor-stat-content">
            <div className="doctor-stat-value">{stat.value}</div>
            <div className="doctor-stat-icon">
              {getIcon(stat.icon, stat.iconColor)}
            </div>
          </div>
          <div className="doctor-stat-link">{stat.link}</div>
        </div>
      ))}
    </div>
  );
};

export default DoctorStatsCards;

