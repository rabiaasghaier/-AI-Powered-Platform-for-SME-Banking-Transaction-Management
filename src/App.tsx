import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import ConnectBank from './pages/ConnectBank';
import TrueLayerCallback from './pages/TrueLayerCallback';
import Dashboard from './pages/Dashboard';
import './styles/globals.css';

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/connect-bank" element={<ConnectBank />} />
        <Route path="/callback" element={<TrueLayerCallback />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
};

export default App;