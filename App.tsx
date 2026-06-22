import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useStore } from './store/useStore';

// Pages
import LandingPage from './pages/LandingPage';
import OnboardingPage from './pages/OnboardingPage';
import DashboardPage from './pages/DashboardPage';
import RoadmapPage from './pages/RoadmapPage';
import LifeTransitionPage from './pages/LifeTransitionPage';
import RecommendationsPage from './pages/RecommendationsPage';
import AccountsPage from './pages/AccountsPage';
import NotificationsPage from './pages/NotificationsPage';
import SettingsPage from './pages/SettingsPage';
import AnalyticsPage from './pages/AnalyticsPage';

// Components
import Layout from './components/Layout';
import AIAvatar from './components/AIAvatar';

type AppView = 'landing' | 'onboarding' | 'app';

export default function App() {
  const [view, setView] = useState<AppView>('landing');
  const { onboardingComplete, currentPage } = useStore();
  const [showFloatingAvatar, setShowFloatingAvatar] = useState(false);

  // Sync onboarding state
  React.useEffect(() => {
    if (onboardingComplete && view === 'onboarding') {
      setView('app');
    }
  }, [onboardingComplete, view]);

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard': return <DashboardPage />;
      case 'roadmap': return <RoadmapPage />;
      case 'life-transition': return <LifeTransitionPage />;
      case 'recommendations': return <RecommendationsPage />;
      case 'accounts': return <AccountsPage />;
      case 'notifications': return <NotificationsPage />;
      case 'settings': return <SettingsPage />;
      case 'analytics': return <AnalyticsPage />;
      default: return <DashboardPage />;
    }
  };

  return (
    <AnimatePresence mode="wait">
      {view === 'landing' && (
        <LandingPage
          key="landing"
          onGetStarted={() => setView('onboarding')}
        />
      )}

      {view === 'onboarding' && (
        <OnboardingPage key="onboarding" />
      )}

      {view === 'app' && (
        <Layout key="app">
          {renderPage()}

          {/* Floating AI Avatar Button */}
          <button
            onClick={() => setShowFloatingAvatar(!showFloatingAvatar)}
            className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full shadow-2xl flex items-center justify-center text-2xl hover:scale-110 transition-transform"
            style={{ background: 'linear-gradient(135deg, #1A2B6D, #2D5BA3)' }}
            title="Chat with FutureGuide AI"
          >
            🤖
          </button>

          {showFloatingAvatar && (
            <AIAvatar
              isOpen={showFloatingAvatar}
              onClose={() => setShowFloatingAvatar(false)}
              autoGreet={true}
            />
          )}
        </Layout>
      )}
    </AnimatePresence>
  );
}
