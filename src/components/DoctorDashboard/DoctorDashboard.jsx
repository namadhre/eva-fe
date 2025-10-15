import DoctorStatsCards from '../DoctorStatsCards/DoctorStatsCards';
import FindPatient from '../FindPatient/FindPatient';
import AIAnalysisAlerts from '../AIAnalysisAlerts/AIAnalysisAlerts';
import TodaysSchedule from '../TodaysSchedule/TodaysSchedule';
import DoctorWeeklyStats from '../DoctorWeeklyStats/DoctorWeeklyStats';
import './DoctorDashboard.css';

const DoctorDashboard = () => {
  return (
    <div className="doctor-dashboard">
      <div className="doctor-welcome-section">
        <h2>Welcome, Dr. Chen</h2>
        <p>Your practice overview</p>
      </div>

      <DoctorStatsCards />
      <FindPatient />
      <AIAnalysisAlerts />
      <TodaysSchedule />
      <DoctorWeeklyStats />
    </div>
  );
};

export default DoctorDashboard;

