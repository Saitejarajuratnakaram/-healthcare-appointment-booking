import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Home from './pages/Home';
import DoctorProfile from './pages/DoctorProfile';
import AppointmentForm from './components/AppointmentForm';

const App: React.FC = () => {
  return (
    <AppProvider>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/doctor/:id" element={<DoctorProfile />} />
            <Route path="/book/:id" element={<AppointmentForm />} />
          </Routes>
        </div>
      </Router>
    </AppProvider>
  );
};

export default App; 