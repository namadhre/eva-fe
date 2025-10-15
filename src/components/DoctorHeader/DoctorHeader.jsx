import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BellIcon, UserIcon } from '../../assets/icons';
import './DoctorHeader.css';

const DoctorHeader = () => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef(null);

  const handleSwitchRole = () => {
    navigate('/patients');
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleMenuAction = (action) => {
    setIsMenuOpen(false);
    
    if (action === 'logout') {
      // Clear any stored user data (localStorage, sessionStorage, etc.)
      localStorage.removeItem('user');
      sessionStorage.clear();
      
      // Redirect to login page
      navigate('/login');
    } else {
      // Handle other menu actions here
      console.log(action);
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };

    if (isMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isMenuOpen]);

  return (
    <header className="doctor-header">
      <div className="doctor-header-left">
        <div className="logo-container">
          <div className="logo doctor-logo">EVA</div>
          <div className="header-title">
            <h1>Doctor Dashboard</h1>
            <p>Health Management Portal</p>
          </div>
        </div>
      </div>
      
      <div className="doctor-header-right">
        <button className="switch-role-btn" onClick={handleSwitchRole}>
          Switch Role
        </button>
        
        <div className="notification-icon">
          <BellIcon />
          <span className="notification-badge">2</span>
        </div>
        
        <div className="user-profile-container" ref={menuRef}>
          <button className="user-profile" onClick={toggleMenu}>
            <div className="user-avatar doctor-avatar">DEC</div>
            <span className="user-name">Dr. Emily Chen</span>
          </button>
          
          {isMenuOpen && (
            <div className="user-menu">
              <div className="user-menu-divider"></div>
              <button className="user-menu-item" onClick={() => handleMenuAction('account')}>
                <span className="menu-item-label">My Account</span>
              </button>
              <button className="user-menu-item" onClick={() => handleMenuAction('profile')}>
                <UserIcon />
                <span className="menu-item-label">Profile</span>
              </button>
              <button className="user-menu-item" onClick={() => handleMenuAction('settings')}>
                <span className="menu-item-label">Settings</span>
              </button>
              <div className="user-menu-divider"></div>
              <button className="user-menu-item" onClick={() => handleMenuAction('logout')}>
                <span className="menu-item-label">Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default DoctorHeader;

