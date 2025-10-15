import AdminHeader from '../components/AdminHeader/AdminHeader';
import AdminSidebar from '../components/AdminSidebar/AdminSidebar';
import AdminDashboard from '../components/AdminDashboard/AdminDashboard';

const AdminPage = () => {
  return (
    <div className="app">
      <AdminHeader />
      <div className="app-body">
        <AdminSidebar />
        <AdminDashboard />
      </div>
    </div>
  );
};

export default AdminPage;

