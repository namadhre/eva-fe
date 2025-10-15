import { useSelector } from 'react-redux';
import './UpcomingAppointments.css';

const UpcomingAppointments = () => {
  const appointments = useSelector((state) => state.dashboard.upcomingAppointments);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  return (
    <div className="appointments-section">
      <div className="section-header">
        <h3>Upcoming Appointments</h3>
      </div>
      
      <div className="appointments-list">
        {appointments.map((appointment) => (
          <div key={appointment.id} className="appointment-card">
            <div className="appointment-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#4dabf7" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
            </div>
            
            <div className="appointment-info">
              <h4 className="appointment-title">{appointment.title}</h4>
              <p className="appointment-datetime">
                {formatDate(appointment.date)} at {appointment.time}
              </p>
              <p className="appointment-doctor">{appointment.doctor}</p>
            </div>
            
            <button className="join-button">Join</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UpcomingAppointments;

