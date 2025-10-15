import AdminStatsCards from '../AdminStatsCards/AdminStatsCards';
import RecentActivities from '../RecentActivities/RecentActivities';
import AdminInfoCards from '../AdminInfoCards/AdminInfoCards';
import './AdminDashboard.css';

const AdminDashboard = () => {
  return (
    <div className="admin-dashboard">
      <AdminStatsCards />
      <RecentActivities />
      <AdminInfoCards />
    </div>
  );
};

export default AdminDashboard;

