import React, { useState } from 'react';
import { X, AlertTriangle, TrendingUp, DollarSign } from 'lucide-react';

interface TradingModalProps {
  trade: {
    symbol: string;
    action: string;
    price: string;
    title: string;
  };
  onClose: () => void;
  onConfirm: () => void;
}

const TradingModal: React.FC<TradingModalProps> = ({ trade, onClose, onConfirm }) => {
  const [quantity, setQuantity] = useState('1');
  const [orderType, setOrderType] = useState<'market' | 'limit'>('market');

  const calculateTotal = () => {
    const price = parseFloat(trade.price.replace(/[^0-9.]/g, ''));
    const qty = parseFloat(quantity) || 0;
    return (price * qty).toLocaleString('en-US', {
      style: 'currency',
      currency: 'USD',
    });
  };

  return (
    <div 
      className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="bg-surface rounded-lg p-6 w-full max-w-md shadow-card animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h2 id="modal-title" className="text-lg font-semibold text-text">Confirm Trade</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-border rounded-md transition-colors"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5 text-muted" aria-hidden="true" />
          </button>
        </div>

        {/* Trade Details */}
        <div className="space-y-4">
          <div className="bg-bg rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium text-text">{trade.title}</span>
              <span 
                className={`px-2 py-1 rounded-md text-xs font-medium ${
                  trade.action === 'BUY' || trade.action === 'BUY DIP'
                    ? 'bg-success/20 text-success'
                    : 'bg-danger/20 text-danger'
                }`}
                aria-label={`Action: ${trade.action}`}
              >
                {trade.action}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted">Current Price</span>
              <span className="font-medium text-text">{trade.price}</span>
            </div>
          </div>

          {/* Order Configuration */}
          <div className="space-y-3">
            <fieldset>
              <legend className="block text-sm font-medium text-text mb-1">
                Order Type
              </legend>
              <div className="flex space-x-2" role="radiogroup" aria-labelledby="order-type-label">
                <button
                  onClick={() => setOrderType('market')}
                  className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
                    orderType === 'market'
                      ? 'bg-primary text-white'
                      : 'bg-border text-muted hover:bg-border/80'
                  }`}
                  role="radio"
                  aria-checked={orderType === 'market'}
                  aria-label="Market order"
                >
                  Market
                </button>
                <button
                  onClick={() => setOrderType('limit')}
                  className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
                    orderType === 'limit'
                      ? 'bg-primary text-white'
                      : 'bg-border text-muted hover:bg-border/80'
                  }`}
                  role="radio"
                  aria-checked={orderType === 'limit'}
                  aria-label="Limit order"
                >
                  Limit
                </button>
              </div>
            </fieldset>

            <div>
              <label htmlFor="quantity-input" className="block text-sm font-medium text-text mb-1">
                Quantity
              </label>
              <input
                id="quantity-input"
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className="input-field w-full"
                placeholder="Enter quantity"
                min="0"
                step="0.01"
                aria-describedby="total-calculation"
              />
            </div>

            {/* Total Calculation */}
            <div id="total-calculation" className="bg-bg rounded-lg p-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted">Estimated Total</span>
                <span className="font-semibold text-text">{calculateTotal()}</span>
              </div>
            </div>
          </div>

          {/* Risk Warning */}
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3" role="alert">
            <div className="flex items-start space-x-2">
              <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5" aria-hidden="true" />
              <div className="text-sm text-amber-800">
                <p className="font-medium">Trading Risk Notice</p>
                <p className="text-xs mt-1">
                  Trading involves risk. Past performance doesn't guarantee future results.
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3 pt-2">
            <button
              onClick={onClose}
              className="btn-outline flex-1"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              className="btn-primary flex-1 flex items-center justify-center space-x-2"
            >
              <DollarSign className="w-4 h-4" aria-hidden="true" />
              <span>Confirm Trade</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TradingModal;
