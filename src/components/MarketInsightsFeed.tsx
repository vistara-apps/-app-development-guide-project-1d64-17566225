import React from 'react';
import InsightCard from './InsightCard';
import { TrendingUp, TrendingDown, Activity } from 'lucide-react';

interface MarketInsightsFeedProps {
  onTradeAction: (trade: any) => void;
}

const insights = [
  {
    id: '1',
    title: 'Bitcoin Bullish Signal',
    symbol: 'BTC',
    price: '$43,250.00',
    change: '+5.2%',
    changeType: 'positive' as const,
    aiSummary: 'Strong bullish momentum detected. Technical indicators suggest potential breakout above $45k resistance.',
    probability: 78,
    timeframe: '7 days',
    icon: TrendingUp,
    recommendation: 'BUY',
  },
  {
    id: '2',
    title: 'Ethereum Consolidation',
    symbol: 'ETH',
    price: '$2,845.67',
    change: '+1.8%',
    changeType: 'positive' as const,
    aiSummary: 'Consolidating near support levels. Network activity increasing with potential for upward movement.',
    probability: 65,
    timeframe: '3 days',
    icon: Activity,
    recommendation: 'HOLD',
  },
  {
    id: '3',
    title: 'Apple Stock Alert',
    symbol: 'AAPL',
    price: '$189.42',
    change: '-2.1%',
    changeType: 'negative' as const,
    aiSummary: 'Temporary pullback after earnings. Fundamental strength remains intact with buying opportunity.',
    probability: 72,
    timeframe: '5 days',
    icon: TrendingDown,
    recommendation: 'BUY DIP',
  },
  {
    id: '4',
    title: 'Solana Momentum',
    symbol: 'SOL',
    price: '$98.76',
    change: '+8.9%',
    changeType: 'positive' as const,
    aiSummary: 'Strong ecosystem growth driving price action. Institutional interest increasing significantly.',
    probability: 84,
    timeframe: '10 days',
    icon: TrendingUp,
    recommendation: 'BUY',
  },
];

const MarketInsightsFeed: React.FC<MarketInsightsFeedProps> = ({ onTradeAction }) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-text">AI Market Insights</h2>
        <span className="text-sm text-muted">Updated 2 min ago</span>
      </div>
      
      <div className="space-y-4">
        {insights.map((insight) => (
          <InsightCard
            key={insight.id}
            insight={insight}
            onTradeAction={onTradeAction}
          />
        ))}
      </div>
    </div>
  );
};

export default MarketInsightsFeed;
