import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { EXCHANGES } from '../data/exchanges';

const ExchangeDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const exchange = id ? EXCHANGES[id] : null;

  if (!exchange) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">거래소를 찾을 수 없습니다</h1>
          <Link to="/exchanges" className="btn-primary">
            거래소 목록으로 돌아가기
          </Link>
        </div>
      </div>
    );
  }

  const handleReferralClick = () => {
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
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between">
            <div className="flex items-center space-x-6 mb-6 lg:mb-0">
              <img
                src={exchange.logo}
                alt={`${exchange.name} logo`}
                className="w-20 h-20 rounded-xl"
                onError={(e) => {
                  e.currentTarget.src = '/images/default-exchange.png';
                }}
              />
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{exchange.name}</h1>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className={`w-5 h-5 ${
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
                    <span className="text-lg font-medium text-gray-700 ml-2">
                      {exchange.rating}
                    </span>
                  </div>
                  {exchange.established_year && (
                    <span className="text-gray-600">
                      설립: {exchange.established_year}년
                    </span>
                  )}
                </div>
              </div>
            </div>
            
            <div className="flex flex-col space-y-3">
              <a
                href={exchange.referral_link}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleReferralClick}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold text-center transition-colors duration-200"
              >
                지금 거래 시작하기
              </a>
              {exchange.bonus && (
                <div className="bg-green-100 text-green-800 px-4 py-2 rounded-lg text-center text-sm font-medium">
                  🎁 {exchange.bonus}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Overview */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">거래소 개요</h2>
              <p className="text-gray-600 text-lg leading-relaxed">{exchange.description}</p>
            </div>

            {/* Key Features */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">주요 특징</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-green-600 mb-3">장점</h3>
                  <ul className="space-y-2">
                    {exchange.pros.map((pro, index) => (
                      <li key={index} className="flex items-start">
                        <svg className="w-5 h-5 text-green-500 mr-2 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span className="text-gray-700">{pro}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-red-600 mb-3">단점</h3>
                  <ul className="space-y-2">
                    {exchange.cons.map((con, index) => (
                      <li key={index} className="flex items-start">
                        <svg className="w-5 h-5 text-red-500 mr-2 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                        <span className="text-gray-700">{con}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Supported Coins */}
            {exchange.supported_coins && (
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">지원 코인</h2>
                <div className="flex flex-wrap gap-2">
                  {exchange.supported_coins.map((coin) => (
                    <span
                      key={coin}
                      className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800"
                    >
                      {coin}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Security Features */}
            {exchange.security_features && (
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">보안 기능</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {exchange.security_features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Trading Info */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">거래 정보</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">수수료</span>
                  <span className="font-medium text-gray-900">{exchange.fees}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">최대 레버리지</span>
                  <span className="font-medium text-gray-900">{exchange.leverage}</span>
                </div>
                {exchange.trading_volume_24h && (
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">24시간 거래량</span>
                    <span className="font-medium text-gray-900">{exchange.trading_volume_24h}</span>
                  </div>
                )}
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">평점</span>
                  <span className="font-medium text-gray-900">{exchange.rating}/5.0</span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">빠른 액션</h3>
              <div className="space-y-3">
                <a
                  href={exchange.referral_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleReferralClick}
                  className="block w-full bg-blue-600 hover:bg-blue-700 text-white text-center py-3 px-4 rounded-lg font-medium transition-colors duration-200"
                >
                  계정 만들기
                </a>
                <Link
                  to="/guides"
                  className="block w-full bg-gray-100 hover:bg-gray-200 text-gray-800 text-center py-3 px-4 rounded-lg font-medium transition-colors duration-200"
                >
                  거래 가이드 보기
                </Link>
                <Link
                  to="/exchanges"
                  className="block w-full border border-gray-300 hover:bg-gray-50 text-gray-700 text-center py-3 px-4 rounded-lg font-medium transition-colors duration-200"
                >
                  다른 거래소 비교
                </Link>
              </div>
            </div>

            {/* Related Guides */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">관련 가이드</h3>
              <div className="space-y-3">
                <Link
                  to="/guide/futures-basics"
                  className="block p-3 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="font-medium text-gray-900">선물 거래 기초</div>
                  <div className="text-sm text-gray-600">기본 개념과 시작 방법</div>
                </Link>
                <Link
                  to="/guide/risk-management"
                  className="block p-3 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="font-medium text-gray-900">리스크 관리</div>
                  <div className="text-sm text-gray-600">안전한 거래를 위한 필수 지식</div>
                </Link>
                <Link
                  to="/guide/technical-analysis"
                  className="block p-3 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="font-medium text-gray-900">기술적 분석</div>
                  <div className="text-sm text-gray-600">차트 분석과 거래 전략</div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExchangeDetailPage;
