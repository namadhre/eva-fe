import { Provider } from 'react-redux';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import store from './redux/store';
import LoginPage from './pages/LoginPage';
import PatientPage from './pages/PatientPage';
import AdminPage from './pages/AdminPage';
import DoctorPage from './pages/DoctorPage';
import './App.css';

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/patients" element={<PatientPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/doctors" element={<DoctorPage />} />
        </Routes>
      </BrowserRouter>
    </Provider>
  );
}

export default App;
