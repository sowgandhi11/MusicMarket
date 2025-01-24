import React from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import Header from './header/header'; 
import './App.scss';  // Assuming you have a custom stylesheet
import HomePage from './pages/Homepage';
import ExplorePage from './pages/ExplorePage';
import TradePage from './pages/TradePage';
import ListenPage from './pages/ListenPage';
import ArtistDetailsPage from './pages/detail-pages/ArtistDetailsPage';
import AlbumDetailsPage from './pages/detail-pages/AlbumDetailsPage';
import SongDetailsPage from './pages/detail-pages/SongDetailsPage';


function App() {
  return (
    <Router>
      <div className="ombre-background pt-5">
        <Header />
        <Routes>
            {/* Define the routes for the pages */}
            <Route path="/" element={<HomePage />} />
            <Route path="/explore" element={<ExplorePage />} />
            <Route path="/trade" element={<TradePage />} />
            <Route path="/listen" element={<ListenPage />} />
            <Route path="/song/:id" element={<SongDetailsPage />} />
            <Route path="/album/:id" element={<AlbumDetailsPage />} />
            <Route path="/artist/:id" element={<ArtistDetailsPage />} />
          </Routes>
      </div>
    </Router>
  );
}

export default App;