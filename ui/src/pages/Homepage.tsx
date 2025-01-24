// src/pages/HomePage.tsx
import React from 'react';
import Button from 'react-bootstrap/Button';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';

function HomePage() {
  return (
    <div className='justify pt-5'>
          <div className='w-100 d-flex align-items-baseline justify-content-center'>
            <div className='pe-3 h1'>
              <div>Listen.</div>
              <div>Invest.</div>
              <div>Earn.</div>
            </div>
            <div>
              <svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" fill="currentColor" className="bi bi-cpu" viewBox="0 0 16 16">
                <path d="M5 0a.5.5 0 0 1 .5.5V2h1V.5a.5.5 0 0 1 1 0V2h1V.5a.5.5 0 0 1 1 0V2h1V.5a.5.5 0 0 1 1 0V2A2.5 2.5 0 0 1 14 4.5h1.5a.5.5 0 0 1 0 1H14v1h1.5a.5.5 0 0 1 0 1H14v1h1.5a.5.5 0 0 1 0 1H14v1h1.5a.5.5 0 0 1 0 1H14a2.5 2.5 0 0 1-2.5 2.5v1.5a.5.5 0 0 1-1 0V14h-1v1.5a.5.5 0 0 1-1 0V14h-1v1.5a.5.5 0 0 1-1 0V14h-1v1.5a.5.5 0 0 1-1 0V14A2.5 2.5 0 0 1 2 11.5H.5a.5.5 0 0 1 0-1H2v-1H.5a.5.5 0 0 1 0-1H2v-1H.5a.5.5 0 0 1 0-1H2v-1H.5a.5.5 0 0 1 0-1H2A2.5 2.5 0 0 1 4.5 2V.5A.5.5 0 0 1 5 0m-.5 3A1.5 1.5 0 0 0 3 4.5v7A1.5 1.5 0 0 0 4.5 13h7a1.5 1.5 0 0 0 1.5-1.5v-7A1.5 1.5 0 0 0 11.5 3zM5 6.5A1.5 1.5 0 0 1 6.5 5h3A1.5 1.5 0 0 1 11 6.5v3A1.5 1.5 0 0 1 9.5 11h-3A1.5 1.5 0 0 1 5 9.5zM6.5 6a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5z"/>
              </svg>
            </div>
          </div>
          <div className='w-50'>
            <div className='d-flex'>
              <div>
                Introducing an application that lets you invest directly in the artists you love, using blockchain technology. Support your favorite musicians and earn as they grow.
              </div>
              <div>
                <Button className='cust-btn'>
                  <Link to="/explore" className="link-no-underline">Learn More</Link>
                </Button>

              </div>
            </div>
          </div>
        </div>
  );
}

export default HomePage;