import { Provider } from 'react-redux';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import store from './redux/store';
import PatientPage from './pages/PatientPage';
import AdminPage from './pages/AdminPage';
import DoctorPage from './pages/DoctorPage';
import './App.css';

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/patients" replace />} />
          <Route path="/patients" element={<PatientPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/doctors" element={<DoctorPage />} />
        </Routes>
      </BrowserRouter>
    </Provider>
  );
}

export default App;
