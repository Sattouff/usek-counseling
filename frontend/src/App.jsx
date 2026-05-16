import { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import WelcomePage from './pages/WelcomePage';
import ChatPage from './pages/ChatPage';
import EventsPage from './pages/EventsPage';
import ThemeToggle from './components/ui/ThemeToggle';

export default function App() {
  useEffect(() => {
    const savedTheme = localStorage.getItem('usek_theme');
    if (savedTheme === 'light') {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
      if (!savedTheme) {
        localStorage.setItem('usek_theme', 'dark');
      }
    }
  }, []);

  return (
    <BrowserRouter>
      <div className="fixed right-4 top-4 z-50">
        <ThemeToggle />
      </div>
      <Routes>
        <Route path="/" element={<WelcomePage />} />
        <Route path="/chat" element={<ChatPage />} />
        <Route path="/events" element={<EventsPage />} />
      </Routes>
    </BrowserRouter>
  );
}