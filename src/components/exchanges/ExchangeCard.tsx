import React from 'react';
import { Link } from 'react-router-dom';
import { Exchange } from '../../types';

interface ExchangeCardProps {
  exchange: Exchange;
}

const ExchangeCard: React.FC<ExchangeCardProps> = ({ exchange }) => {
  const handleReferralClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    // Track referral click
    fetch('/track-referral', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        exchange: exchange.id,
        timestamp: Date.now(),
      }),
    }).catch(console.error);
  };

  return (
    <div className="exchange-card group">
      <Link to={`/exchange/${exchange.id}`} className="block">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <img
              src={exchange.logo}
              alt={`${exchange.name} logo`}
              className="w-12 h-12 rounded-lg"
              onError={(e) => {
                e.currentTarget.src = '/images/default-exchange.png';
              }}
            />
            <div>
              <h3 className="text-xl font-bold text-gray-900">{exchange.name}</h3>
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(exchange.rating)
                        ? 'text-yellow-400'
                        : 'text-gray-300'
                    }`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
                <span className="text-sm text-gray-600 ml-1">
                  {exchange.rating}
                </span>
              </div>
            </div>
          </div>
          {exchange.bonus && (
            <div className="bg-green-100 text-green-800 text-xs font-medium px-2 py-1 rounded-full">
              보너스
            </div>
          )}
        </div>

        <p className="text-gray-600 mb-4 text-sm">{exchange.description}</p>

        <div className="space-y-3 mb-6">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-500">수수료</span>
            <span className="text-sm font-medium text-gray-900">{exchange.fees}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-500">레버리지</span>
            <span className="text-sm font-medium text-gray-900">{exchange.leverage}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-500">거래량 (24h)</span>
            <span className="text-sm font-medium text-gray-900">
              {exchange.trading_volume_24h || 'N/A'}
            </span>
          </div>
          {exchange.bonus && (
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500">보너스</span>
              <span className="text-sm font-medium text-green-600">{exchange.bonus}</span>
            </div>
          )}
        </div>

        <div className="mb-4">
          <h4 className="text-sm font-medium text-gray-900 mb-2">장점</h4>
          <ul className="text-sm text-gray-600 space-y-1">
            {exchange.pros.slice(0, 2).map((pro, index) => (
              <li key={index} className="flex items-center">
                <svg className="w-3 h-3 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                {pro}
              </li>
            ))}
          </ul>
        </div>
      </Link>

      <div className="flex space-x-3">
        <Link
          to={`/exchange/${exchange.id}`}
          className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 text-center py-2 px-4 rounded-lg font-medium transition-colors duration-200"
        >
          상세 보기
        </Link>
        <a
          href={exchange.referral_link}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleReferralClick}
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-center py-2 px-4 rounded-lg font-medium transition-colors duration-200"
        >
          거래 시작
        </a>
      </div>
    </div>
  );
};

export default ExchangeCard;
