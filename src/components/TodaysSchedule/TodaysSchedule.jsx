import { useSelector } from 'react-redux';
import './TodaysSchedule.css';

const TodaysSchedule = () => {
  const schedule = useSelector((state) => state.doctor.todaysSchedule);

  return (
    <div className="todays-schedule-section">
      <h3 className="schedule-title">Today's Schedule</h3>
      
      <div className="schedule-list">
        {schedule.map((item) => (
          <div key={item.id} className="schedule-item">
            <div className="schedule-time">{item.time}</div>
            <div className="schedule-details">
              <h4 className="schedule-item-title">{item.title}</h4>
              <p className="schedule-patient">Patient: {item.patient}</p>
            </div>
            <button className="start-session-btn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="23 7 16 12 23 17 23 7"></polygon>
                <rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect>
              </svg>
              Start Session
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TodaysSchedule;

