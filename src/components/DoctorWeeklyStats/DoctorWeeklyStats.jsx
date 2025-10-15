import { useSelector } from 'react-redux';
import './DoctorWeeklyStats.css';

const DoctorWeeklyStats = () => {
  const weeklyStats = useSelector((state) => state.doctor.weeklyStats);

  const statsData = [
    {
      id: 1,
      title: 'Active Patients',
      value: weeklyStats.activePatients,
      subtitle: weeklyStats.activePatientsChange,
      icon: 'users',
      iconColor: '#4dabf7',
    },
    {
      id: 2,
      title: 'Cases This Week',
      value: weeklyStats.casesThisWeek,
      subtitle: weeklyStats.casesCompleted,
      icon: 'document',
      iconColor: '#51cf66',
    },
    {
      id: 3,
      title: 'Consultations This Week',
      value: weeklyStats.consultationsThisWeek,
      subtitle: weeklyStats.consultationsRemaining,
      icon: 'video',
      iconColor: '#9775fa',
    },
  ];

  const getIcon = (iconName, color) => {
    switch (iconName) {
      case 'users':
        return (
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
            <circle cx="9" cy="7" r="4"></circle>
            <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
          </svg>
        );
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
      default:
        return null;
    }
  };

  return (
    <div className="doctor-weekly-stats-grid">
      {statsData.map((stat) => (
        <div key={stat.id} className="doctor-weekly-stat-card">
          <h3 className="weekly-stat-title">{stat.title}</h3>
          <div className="weekly-stat-content">
            <div className="weekly-stat-icon">
              {getIcon(stat.icon, stat.iconColor)}
            </div>
            <div className="weekly-stat-info">
              <div className="weekly-stat-value">{stat.value}</div>
              <p className="weekly-stat-subtitle">{stat.subtitle}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DoctorWeeklyStats;

