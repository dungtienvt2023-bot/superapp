/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { TabType } from './types';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { FaqView } from './components/FaqView';
import { SavingsView } from './components/SavingsView';
import { LoanView } from './components/LoanView';
import { LocationsView } from './components/LocationsView';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('home');

  const handleEndConversation = () => {
    setActiveTab('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#003A6F] via-[#00549A] to-[#003A6F] text-white font-sans antialiased relative overflow-x-hidden selection:bg-[#EE0033] selection:text-white">
      {/* Ambient Background Lighting */}
      <div className="fixed top-0 left-1/4 w-96 h-96 bg-[#0088CE]/20 rounded-full blur-3xl pointer-events-none z-0" />
      <div className="fixed bottom-0 right-1/4 w-[500px] h-[500px] bg-[#EE0033]/15 rounded-full blur-3xl pointer-events-none z-0" />

      <div className="relative z-10 flex flex-col min-h-screen">
        <Header
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onEndConversation={handleEndConversation}
        />

        <main className="flex-1">
          {activeTab === 'home' && <HomeView onSelectTab={setActiveTab} />}
          {activeTab === 'faq' && (
            <FaqView
              onBackToHome={() => setActiveTab('home')}
              onEndConversation={handleEndConversation}
            />
          )}
          {activeTab === 'savings' && <SavingsView onBackToHome={() => setActiveTab('home')} />}
          {activeTab === 'loan' && <LoanView onBackToHome={() => setActiveTab('home')} />}
          {activeTab === 'locations' && <LocationsView onBackToHome={() => setActiveTab('home')} />}
        </main>
      </div>
    </div>
  );
}

