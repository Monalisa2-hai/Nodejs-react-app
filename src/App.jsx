import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';

import Header from './components/Heading';
import Banner from './components/Banner';
import Services from './components/Services';
import Signup from './components/Signup';
import Footer from './components/Footer';

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  return (
    <Router>
      <div className="app-wrapper">
        <div className="app-content">
          <Header />

          <Routes>
            <Route path="/" element={<Banner />} />
            <Route path="/services" element={<Services />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </div>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
