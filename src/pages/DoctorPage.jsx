import DoctorHeader from '../components/DoctorHeader/DoctorHeader';
import DoctorSidebar from '../components/DoctorSidebar/DoctorSidebar';
import DoctorDashboard from '../components/DoctorDashboard/DoctorDashboard';

const DoctorPage = () => {
  return (
    <div className="app">
      <DoctorHeader />
      <div className="app-body">
        <DoctorSidebar />
        <DoctorDashboard />
      </div>
    </div>
  );
};

export default DoctorPage;

