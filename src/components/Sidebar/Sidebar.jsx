import { useState } from 'react';
import { HomeIcon, ClipboardIcon, CalendarIcon, PackageIcon, ActivityIcon } from '../../assets/icons';
import './Sidebar.css';

const Sidebar = () => {
  const [activeItem, setActiveItem] = useState('Dashboard');

  const menuItems = [
    { id: 1, name: 'Dashboard', icon: 'home' },
    { id: 2, name: 'My Health', icon: 'clipboard' },
    { id: 3, name: 'Appointments', icon: 'calendar' },
    { id: 4, name: 'My Orders', icon: 'package' },
    { id: 5, name: 'Wellness', icon: 'activity' },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <span>Navigation</span>
      </div>
      
      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <div
            key={item.id}
            className={`nav-item ${activeItem === item.name ? 'active' : ''}`}
            onClick={() => setActiveItem(item.name)}
          >
            <div className="nav-icon">
              {item.icon === 'home' && <HomeIcon />}
              {item.icon === 'clipboard' && <ClipboardIcon />}
              {item.icon === 'calendar' && <CalendarIcon />}
              {item.icon === 'package' && <PackageIcon />}
              {item.icon === 'activity' && <ActivityIcon />}
            </div>
            <span className="nav-label">{item.name}</span>
          </div>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;

