import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import ExchangesPage from './pages/ExchangesPage';
import ExchangeDetailPage from './pages/ExchangeDetailPage';
import GuidesPage from './pages/GuidesPage';
import GuideDetailPage from './pages/GuideDetailPage';
import NewsPage from './pages/NewsPage';
import AlertsPage from './pages/AlertsPage';
import { NotificationProvider } from './contexts/NotificationContext';
import { WebSocketProvider } from './contexts/WebSocketContext';

function App() {
  return (
    <NotificationProvider>
      <WebSocketProvider>
        <Router>
          <div className="min-h-screen bg-gray-50">
            <Header />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/exchanges" element={<ExchangesPage />} />
                <Route path="/exchange/:id" element={<ExchangeDetailPage />} />
                <Route path="/guides" element={<GuidesPage />} />
                <Route path="/guide/:id" element={<GuideDetailPage />} />
                <Route path="/news" element={<NewsPage />} />
                <Route path="/alerts" element={<AlertsPage />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </WebSocketProvider>
    </NotificationProvider>
  );
}

export default App;
