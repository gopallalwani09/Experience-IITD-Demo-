import { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Ticker from './components/Ticker';
import VoicesSection from './components/VoicesSection';
import FAQSection from './components/FAQSection';
import Footer from './components/Footer';
import EventModal from './components/EventModal';
import { tickerItems, voiceCards, departmentData } from './constants/data';
import StudentLifeSection from './components/StudentLifeSection';
import OurTeam from './components/OurTeam';
import BranchSimulator from './components/BranchSimulator';
import BranchDetail from './components/BranchDetail';

export default function App() {
  const [isNavbarScrolled, setIsNavbarScrolled] = useState(false);
  const [view, setView] = useState('closed');
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('theme');
      return saved === 'light' || saved === 'dark' ? saved : 'dark';
    } catch {
      return 'dark';
    }
  });
  const { pathname } = useLocation();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setIsNavbarScrolled(window.scrollY > 50);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="app">
      <EventModal view={view} setView={setView} />
      <Navbar
        isScrolled={isNavbarScrolled}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      <main className="app-main">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Hero />
                <Ticker items={tickerItems} />
              </>
            }
          />
          <Route
            path="/life-at-iitd"
            element={<StudentLifeSection departments={departmentData} />}
          />
          <Route
            path="/testimonials"
            element={<VoicesSection voiceCards={voiceCards} />}
          />
          <Route path="/faqs" element={<FAQSection />} />
          <Route path="/branch-simulator" element={<BranchSimulator />} />
          <Route
            path="/branch-simulator/:branchShortName"
            element={<BranchDetail />}
          />
          <Route path="/our-team" element={<OurTeam />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
