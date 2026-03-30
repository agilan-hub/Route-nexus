import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import SignIn from './pages/SignIn';
import Home from './pages/Home';
import SubmitTicket from './pages/SubmitTicket';
import Processing from './pages/Processing';
import Results from './pages/Results';
import AdminDashboard from './pages/AdminDashboard';
import Navbar from './components/Navbar';
import NeuronBackground from './components/NeuronBackground';

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen bg-black text-white selection:bg-neon-purple selection:text-white">
        <NeuronBackground />
        <Navbar />
        <main className="pt-16 min-h-screen flex flex-col">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/home" element={<Home />} />
            <Route path="/submit" element={<SubmitTicket />} />
            <Route path="/processing" element={<Processing />} />
            <Route path="/results" element={<Results />} />
            <Route path="/dashboard" element={<AdminDashboard />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;