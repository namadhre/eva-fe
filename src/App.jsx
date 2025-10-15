import { Provider } from 'react-redux';
import store from './redux/store';
import Header from './components/Header/Header';
import Sidebar from './components/Sidebar/Sidebar';
import Dashboard from './components/Dashboard/Dashboard';
import './App.css';

function App() {
  return (
    <Provider store={store}>
      <div className="app">
        <Header />
        <div className="app-body">
          <Sidebar />
          <Dashboard />
        </div>
      </div>
    </Provider>
  );
}

export default App;
