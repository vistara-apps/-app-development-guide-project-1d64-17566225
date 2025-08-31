import React, { useState } from 'react';
import Header from './components/Header';
import MarketInsightsFeed from './components/MarketInsightsFeed';
import ChatInterface from './components/ChatInterface';
import TradingModal from './components/TradingModal';

function App() {
  const [showTradingModal, setShowTradingModal] = useState(false);
  const [selectedTrade, setSelectedTrade] = useState<any>(null);
  const [activeView, setActiveView] = useState<'insights' | 'chat'>('insights');

  const handleTradeAction = (trade: any) => {
    setSelectedTrade(trade);
    setShowTradingModal(true);
  };

  return (
    <div className="min-h-screen bg-bg">
      {/* Skip to content link for keyboard users */}
      <a href="#main-content" className="skip-to-content">
        Skip to content
      </a>
      
      <div className="max-w-xl mx-auto px-4">
        <Header />
        
        {/* Navigation Tabs */}
        <div 
          className="flex bg-surface rounded-lg p-1 mb-6 shadow-card"
          role="tablist"
          aria-label="Application views"
        >
          <button
            onClick={() => setActiveView('insights')}
            className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
              activeView === 'insights'
                ? 'bg-primary text-white shadow-button'
                : 'text-muted hover:text-text'
            }`}
            role="tab"
            aria-selected={activeView === 'insights'}
            aria-controls="insights-panel"
            id="insights-tab"
          >
            Market Insights
          </button>
          <button
            onClick={() => setActiveView('chat')}
            className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
              activeView === 'chat'
                ? 'bg-primary text-white shadow-button'
                : 'text-muted hover:text-text'
            }`}
            role="tab"
            aria-selected={activeView === 'chat'}
            aria-controls="chat-panel"
            id="chat-tab"
          >
            AI Chat
          </button>
        </div>

        {/* Main Content */}
        <main id="main-content" className="pb-6">
          {activeView === 'insights' ? (
            <div 
              id="insights-panel" 
              role="tabpanel" 
              aria-labelledby="insights-tab"
            >
              <MarketInsightsFeed onTradeAction={handleTradeAction} />
            </div>
          ) : (
            <div 
              id="chat-panel" 
              role="tabpanel" 
              aria-labelledby="chat-tab"
            >
              <ChatInterface onTradeAction={handleTradeAction} />
            </div>
          )}
        </main>

        {/* Trading Modal */}
        {showTradingModal && (
          <TradingModal
            trade={selectedTrade}
            onClose={() => setShowTradingModal(false)}
            onConfirm={() => {
              console.log('Trade confirmed:', selectedTrade);
              setShowTradingModal(false);
            }}
          />
        )}
      </div>
    </div>
  );
}

export default App;
