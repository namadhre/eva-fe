import { useSelector } from 'react-redux';
import './AdminStatsCards.css';

const AdminStatsCards = () => {
  const stats = useSelector((state) => state.admin.stats);

  const statsData = [
    {
      id: 1,
      title: 'New Cases Today',
      value: stats.newCasesToday,
      icon: 'document',
      iconColor: '#4dabf7',
    },
    {
      id: 2,
      title: 'Orders Pending',
      value: stats.ordersPending,
      icon: 'box',
      iconColor: '#9775fa',
    },
    {
      id: 3,
      title: 'Out of Stock',
      value: stats.outOfStock,
      icon: 'alert',
      iconColor: '#fa5252',
    },
    {
      id: 4,
      title: 'Low Stock',
      value: stats.lowStock,
      icon: 'warning',
      iconColor: '#ff922b',
    },
    {
      id: 5,
      title: 'AI Jobs Running',
      value: stats.aiJobsRunning,
      icon: 'activity',
      iconColor: '#51cf66',
    },
  ];

  const getIcon = (iconName, color) => {
    switch (iconName) {
      case 'document':
        return (
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
            <line x1="16" y1="13" x2="8" y2="13"></line>
            <line x1="16" y1="17" x2="8" y2="17"></line>
          </svg>
        );
      case 'box':
        return (
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
            <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
            <line x1="12" y1="22.08" x2="12" y2="12"></line>
          </svg>
        );
      case 'alert':
        return (
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
            <line x1="12" y1="9" x2="12" y2="13"></line>
            <line x1="12" y1="17" x2="12.01" y2="17"></line>
          </svg>
        );
      case 'warning':
        return (
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
            <line x1="12" y1="9" x2="12" y2="13"></line>
            <line x1="12" y1="17" x2="12.01" y2="17"></line>
          </svg>
        );
      case 'activity':
        return (
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div className="admin-stats-grid">
      {statsData.map((stat) => (
        <div key={stat.id} className="admin-stat-card">
          <div className="admin-stat-content">
            <h3 className="admin-stat-title">{stat.title}</h3>
            <div className="admin-stat-value">{stat.value}</div>
          </div>
          <div className="admin-stat-icon">
            {getIcon(stat.icon, stat.iconColor)}
          </div>
        </div>
      ))}
    </div>
  );
};

export default AdminStatsCards;

