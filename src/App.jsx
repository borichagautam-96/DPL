import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import emailjs from '@emailjs/browser';
import { EMAILJS_CONFIG } from './config/config';
import Header from './components/Header';
import Slideshow from './components/Slideshow';
import RegistrationForm from './components/RegistrationForm';
import SuccessModal from './components/SuccessModal';
import Footer from './components/Footer';
import AdminPage from './pages/AdminPage';
import './App.css';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    // Initialize EmailJS
    if (EMAILJS_CONFIG.PUBLIC_KEY !== 'YOUR_EMAILJS_PUBLIC_KEY') {
      emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);
    }

    // Console messages
    console.log('%c🏏 Cricket Tournament Registration', 'font-size: 20px; font-weight: bold; color: #00d4ff;');
    console.log('%cWebsite loaded successfully!', 'font-size: 14px; color: #00ff88;');

    if (EMAILJS_CONFIG.PUBLIC_KEY === 'YOUR_EMAILJS_PUBLIC_KEY') {
      console.warn('%c⚠️ EmailJS not configured. Please update EMAILJS_CONFIG in src/config/config.js', 'font-size: 12px; color: #ffd700;');
    }
  }, []);

  const handleFormSuccess = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <Router>
      <Routes>
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/" element={
          <>
            <div className="background-overlay"></div>
            <div className="container">
              <Header />
              <Slideshow />
              <RegistrationForm onSuccess={handleFormSuccess} />
              <Footer />
            </div>
            <SuccessModal isOpen={isModalOpen} onClose={handleCloseModal} />
          </>
        } />
      </Routes>
    </Router>
  );
}

export default App;
