import HealthScore from '../HealthScore/HealthScore';
import HeadsUpHealth from '../HeadsUpHealth/HeadsUpHealth';
import MyCases from '../MyCases/MyCases';
import VitalStats from '../VitalStats/VitalStats';
import QuickActions from '../QuickActions/QuickActions';
import UpcomingAppointments from '../UpcomingAppointments/UpcomingAppointments';
import './Dashboard.css';

const Dashboard = () => {
  const today = new Date();
  const formattedDate = today.toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  return (
    <div className="dashboard">
      <div className="welcome-section">
        <div className="welcome-text">
          <h2>Hi, Sarah! 👋</h2>
          <p>Welcome back to your health dashboard</p>
        </div>
        <div className="date-display">
          <p className="date-label">Today</p>
          <p className="date-value">{formattedDate}</p>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="grid-row">
          <div className="grid-col">
            <HealthScore />
          </div>
          <div className="grid-col">
            <HeadsUpHealth />
          </div>
          <div className="grid-col">
            <MyCases />
          </div>
        </div>

        <div className="grid-row full-width">
          <VitalStats />
        </div>

        <div className="grid-row">
          <div className="grid-col-large">
            <QuickActions />
          </div>
          <div className="grid-col-large">
            <UpcomingAppointments />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

