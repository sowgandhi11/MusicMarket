import React from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import Header from './header/header'; 
import Button from 'react-bootstrap/Button';
import './App.scss';  // Assuming you have a custom stylesheet

// Pages
import HomePage from './pages/Homepage';
import ExplorePage from './pages/ExplorePage';
import TradePage from './pages/TradePage';
import ListenPage from './pages/ListenPage';


function App() {
  return (
    <Router>
      <div className="ombre-background pt-5">
        <Header />
        <div className="content">
          <Routes>
            {/* Define the routes for the pages */}
            <Route path="/" element={<HomePage />} />
            <Route path="/explore" element={<ExplorePage />} />
            <Route path="/trade" element={<TradePage />} />
            <Route path="/listen" element={<ListenPage />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;