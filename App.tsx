
import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTopButton from './components/ScrollToTopButton';
import OverviewPage from './pages/OverviewPage';
import InstructionsPage from './pages/InstructionsPage';
import PreparationPage from './pages/PreparationPage';
import DownloadPage from './pages/DownloadPage';

const App: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="text-slate-800 dark:text-slate-200 min-h-screen font-poppins transition-colors duration-300">
      <Header />
      <main className="px-4 py-6 md:px-8">
        <Routes>
          <Route path="/" element={<OverviewPage />} />
          <Route path="/instructions" element={<InstructionsPage />} />
          <Route path="/prepare" element={<PreparationPage />} />
          <Route path="/download" element={<DownloadPage />} />
        </Routes>
      </main>
      <Footer />
      <ScrollToTopButton />
    </div>
  );
};

export default App;
