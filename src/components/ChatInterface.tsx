import React, { useState } from 'react';
import { Send, Brain, User, TrendingUp } from 'lucide-react';

interface ChatInterfaceProps {
  onTradeAction: (trade: any) => void;
}

interface Message {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
  action?: any;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ onTradeAction }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'ai',
      content: 'Hello! I\'m your AI trading assistant. I can help you analyze markets, research assets, and execute trades. What would you like to explore today?',
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = generateAIResponse(inputValue);
      setMessages(prev => [...prev, aiResponse]);
    }, 1000);

    setInputValue('');
  };

  const generateAIResponse = (userInput: string): Message => {
    const input = userInput.toLowerCase();
    
    if (input.includes('buy') || input.includes('purchase')) {
      return {
        id: Date.now().toString(),
        type: 'ai',
        content: 'I can help you execute that trade. Based on current market conditions, here\'s what I recommend:\n\n📊 Market Analysis: Strong bullish momentum\n💡 Risk Level: Medium\n⏰ Best Execution: Next 2-4 hours\n\nWould you like me to prepare the trade order?',
        timestamp: new Date(),
        action: {
          type: 'trade',
          symbol: 'BTC',
          action: 'BUY',
          price: '$43,250.00',
          title: 'Bitcoin Purchase Order',
        },
      };
    }
    
    if (input.includes('analyze') || input.includes('analysis')) {
      return {
        id: Date.now().toString(),
        type: 'ai',
        content: 'Here\'s my market analysis:\n\n🔹 Bitcoin (BTC): 78% bullish probability, strong momentum\n🔹 Ethereum (ETH): 65% consolidation, network growth positive\n🔹 Overall Market: Risk-on sentiment, institutional inflows increasing\n\nWhich asset would you like me to analyze in more detail?',
        timestamp: new Date(),
      };
    }
    
    return {
      id: Date.now().toString(),
      type: 'ai',
      content: 'I understand you\'re interested in market opportunities. I can help you with:\n\n• Market analysis and insights\n• Risk assessment for specific assets\n• Trade execution and order management\n• Portfolio optimization suggestions\n\nWhat specific market or asset would you like to explore?',
      timestamp: new Date(),
    };
  };

  const handleActionClick = (action: any) => {
    onTradeAction(action);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-text">AI Trading Assistant</h2>
      
      {/* Chat Messages */}
      <div 
        className="card max-h-96 overflow-y-auto space-y-4 p-4"
        aria-live="polite"
        aria-label="Chat conversation"
        role="log"
      >
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex space-x-3 ${message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}
          >
            <div 
              className={`p-2 rounded-lg ${
                message.type === 'user' ? 'bg-primary' : 'bg-accent'
              }`}
              aria-hidden="true"
            >
              {message.type === 'user' ? (
                <User className="w-4 h-4 text-white" />
              ) : (
                <Brain className="w-4 h-4 text-white" />
              )}
            </div>
            
            <div className={`flex-1 ${message.type === 'user' ? 'text-right' : ''}`}>
              <div 
                className={`inline-block p-3 rounded-lg max-w-xs lg:max-w-md ${
                  message.type === 'user'
                    ? 'bg-primary text-white'
                    : 'bg-surface border border-border'
                }`}
                role="article"
                aria-label={`${message.type === 'user' ? 'Your message' : 'AI response'}`}
              >
                <p className="text-sm whitespace-pre-line">{message.content}</p>
                
                {message.action && (
                  <button
                    onClick={() => handleActionClick(message.action)}
                    className="mt-2 bg-accent hover:bg-accent-dark active:bg-accent-dark text-white px-3 py-1 rounded-md text-xs font-medium transition-colors flex items-center space-x-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2"
                    aria-label={`Execute ${message.action.symbol} ${message.action.action} trade`}
                  >
                    <TrendingUp className="w-3 h-3" aria-hidden="true" />
                    <span>Execute Trade</span>
                  </button>
                )}
              </div>
              <p className="text-xs text-muted mt-1">
                <time dateTime={message.timestamp.toISOString()}>
                  {formatTime(message.timestamp)}
                </time>
              </p>
            </div>
          </div>
        ))}
      </div>
      
      {/* Chat Input */}
      <div className="flex space-x-2" role="form" aria-label="Chat message form">
        <label htmlFor="chat-input" className="sr-only">Type your message</label>
        <input
          id="chat-input"
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
          placeholder="Ask me about markets, request analysis, or place trades..."
          className="input-field flex-1"
          aria-label="Chat message"
        />
        <button
          onClick={handleSendMessage}
          disabled={!inputValue.trim()}
          className="btn-primary px-3 disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label="Send message"
        >
          <Send className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};

export default ChatInterface;
