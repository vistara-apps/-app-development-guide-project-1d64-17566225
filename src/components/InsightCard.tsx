import React from 'react';
import { ChevronRight, Brain } from 'lucide-react';

interface InsightCardProps {
  insight: {
    id: string;
    title: string;
    symbol: string;
    price: string;
    change: string;
    changeType: 'positive' | 'negative';
    aiSummary: string;
    probability: number;
    timeframe: string;
    icon: React.ComponentType<any>;
    recommendation: string;
  };
  onTradeAction: (trade: any) => void;
}

const InsightCard: React.FC<InsightCardProps> = ({ insight, onTradeAction }) => {
  const Icon = insight.icon;
  
  const handleQuickTrade = () => {
    onTradeAction({
      symbol: insight.symbol,
      action: insight.recommendation,
      price: insight.price,
      title: insight.title,
    });
  };

  return (
    <div className="card hover:shadow-lg transition-all duration-200 animate-fade-in">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-3">
          <div className={`p-2 rounded-lg ${
            insight.changeType === 'positive' ? 'bg-success/10' : 'bg-danger/10'
          }`}>
            <Icon className={`w-5 h-5 ${
              insight.changeType === 'positive' ? 'text-success' : 'text-danger'
            }`} />
          </div>
          <div>
            <h3 className="font-semibold text-text">{insight.title}</h3>
            <p className="text-sm text-muted">{insight.symbol}</p>
          </div>
        </div>
        
        <div className="text-right">
          <p className="font-semibold text-text">{insight.price}</p>
          <p className={`text-sm font-medium ${
            insight.changeType === 'positive' ? 'text-success' : 'text-danger'
          }`}>
            {insight.change}
          </p>
        </div>
      </div>
      
      <div className="mb-4">
        <div className="flex items-center space-x-2 mb-2">
          <Brain className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-text">AI Analysis</span>
          <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-md">
            {insight.probability}% confidence
          </span>
        </div>
        <p className="text-sm text-muted leading-relaxed">{insight.aiSummary}</p>
      </div>
      
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <span className="text-xs text-muted">Timeframe: {insight.timeframe}</span>
          <span className={`text-xs font-medium px-2 py-1 rounded-md ${
            insight.recommendation === 'BUY' || insight.recommendation === 'BUY DIP'
              ? 'bg-success/10 text-success'
              : 'bg-accent/10 text-accent'
          }`}>
            {insight.recommendation}
          </span>
        </div>
        
        <button
          onClick={handleQuickTrade}
          className="flex items-center space-x-1 text-primary hover:text-primary/80 transition-colors"
        >
          <span className="text-sm font-medium">Quick Trade</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default InsightCard;
