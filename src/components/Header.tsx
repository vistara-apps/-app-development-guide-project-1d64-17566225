import React from 'react';
import { Brain, TrendingUp } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="py-6">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center space-x-3">
          <div className="bg-primary p-2 rounded-lg">
            <Brain className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-semibold text-text">ChronoTrade AI</h1>
            <p className="text-sm text-muted">Discover, trade, and win with AI insights</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <div className="bg-success/10 text-success px-3 py-1 rounded-md text-sm font-medium">
            <TrendingUp className="w-4 h-4 inline mr-1" />
            +12.5%
          </div>
        </div>
      </div>
      
      {/* User Status */}
      <div className="bg-surface rounded-lg p-3 shadow-card">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted">Portfolio Value</p>
            <p className="text-lg font-semibold text-text">$24,567.89</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted">24h Change</p>
            <p className="text-lg font-semibold text-success">+$1,234.56</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
