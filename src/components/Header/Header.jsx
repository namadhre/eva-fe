import { useSelector } from 'react-redux';
import './Header.css';

const Header = () => {
  const user = useSelector((state) => state.user);

  return (
    <header className="header">
      <div className="header-left">
        <div className="logo-container">
          <div className="logo">EVA</div>
          <div className="header-title">
            <h1>Patient Portal</h1>
            <p>Health Management Portal</p>
          </div>
        </div>
      </div>
      
      <div className="header-right">        
        <div className="notification-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
            <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
          </svg>
          {user.notifications > 0 && (
            <span className="notification-badge">{user.notifications}</span>
          )}
        </div>
       <button className="switch-role-btn">
        <div className="user-profile">
          <div className="user-avatar">{user.initials}</div>
          <span className="user-name">{user.name}</span>
        </div>
      </button>
      </div>
    </header>
  );
};

export default Header;

