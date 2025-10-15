import { useState } from 'react';
import './DoctorSidebar.css';

const DoctorSidebar = () => {
  const [activeItem, setActiveItem] = useState('Home');

  const menuItems = [
    { id: 1, name: 'Home', icon: 'home' },
    { id: 2, name: 'Lab Review', icon: 'clipboard' },
    { id: 3, name: 'Medicine Approval', icon: 'pill' },
    { id: 4, name: 'Patient List', icon: 'users' },
    { id: 5, name: 'Consultations', icon: 'video' },
    { id: 6, name: 'AI Analysis', icon: 'target' },
  ];

  return (
    <aside className="doctor-sidebar">
      <div className="doctor-sidebar-header">
        <span>Navigation</span>
      </div>
      
      <nav className="doctor-sidebar-nav">
        {menuItems.map((item) => (
          <div
            key={item.id}
            className={`doctor-nav-item ${activeItem === item.name ? 'active' : ''}`}
            onClick={() => setActiveItem(item.name)}
          >
            <div className="doctor-nav-icon">
              {item.icon === 'home' && (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                  <polyline points="9 22 9 12 15 12 15 22"></polyline>
                </svg>
              )}
              {item.icon === 'clipboard' && (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path>
                  <rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect>
                </svg>
              )}
              {item.icon === 'pill' && (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M10.5 13.5L7.5 10.5"></path>
                  <path d="M13.5 10.5L10.5 13.5"></path>
                  <path d="M15.5 8.5L8.5 15.5"></path>
                  <circle cx="12" cy="12" r="10"></circle>
                </svg>
              )}
              {item.icon === 'users' && (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
              )}
              {item.icon === 'video' && (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polygon points="23 7 16 12 23 17 23 7"></polygon>
                  <rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect>
                </svg>
              )}
              {item.icon === 'target' && (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"></circle>
                  <circle cx="12" cy="12" r="6"></circle>
                  <circle cx="12" cy="12" r="2"></circle>
                </svg>
              )}
            </div>
            <span className="doctor-nav-label">{item.name}</span>
          </div>
        ))}
      </nav>
    </aside>
  );
};

export default DoctorSidebar;

