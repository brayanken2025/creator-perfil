import React from 'react';
import Header from './components/Header';
import ProfileBanner from './components/ProfileBanner';
import ProfileInfo from './components/ProfileInfo';
import SubscriptionOptions from './components/SubscriptionOptions';
import ContentStats from './components/ContentStats';
import ContentPreview from './components/ContentPreview';

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <ProfileBanner />
        <ProfileInfo />
        <SubscriptionOptions />
        <ContentStats />
        <ContentPreview />
      </main>
      <footer className="py-6 text-center text-sm text-gray-500">
        <p>© 2025 Creator. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}

export default App;