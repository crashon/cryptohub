import React from 'react';
import { Link } from 'react-router-dom';
import { EXCHANGES } from '../data/exchanges';
import { MOCK_NEWS } from '../data/news';
import RealTimePriceChart from '../components/crypto/RealTimePriceChart';
import ExchangeCard from '../components/exchanges/ExchangeCard';
import NewsCard from '../components/news/NewsCard';

const HomePage: React.FC = () => {
  const featuredExchanges = Object.values(EXCHANGES).slice(0, 3);
  const latestNews = MOCK_NEWS.slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              가상화폐 선물/옵션 거래의
              <span className="block text-yellow-300">새로운 시작</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
              전문가가 검증한 거래소 정보와 실시간 시장 데이터로 
              더 스마트한 거래를 시작하세요
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/exchanges"
                className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200"
              >
                거래소 비교하기
              </Link>
              <Link
                to="/guides"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors duration-200"
              >
                가이드 보기
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Real-time Price Chart Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              실시간 가격 차트
            </h2>
            <p className="text-lg text-gray-600">
              주요 암호화폐의 실시간 가격과 기술적 분석을 확인하세요
            </p>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6">
            <RealTimePriceChart />
          </div>
        </div>
      </section>

      {/* Featured Exchanges */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              추천 거래소
            </h2>
            <p className="text-lg text-gray-600">
              전문가가 검증한 신뢰할 수 있는 거래소들
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredExchanges.map((exchange) => (
              <ExchangeCard key={exchange.id} exchange={exchange} />
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              to="/exchanges"
              className="btn-primary inline-flex items-center"
            >
              모든 거래소 보기
              <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Market Statistics */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">4+</div>
              <div className="text-gray-600">검증된 거래소</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">24/7</div>
              <div className="text-gray-600">실시간 모니터링</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">5+</div>
              <div className="text-gray-600">전문 가이드</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-600 mb-2">100%</div>
              <div className="text-gray-600">무료 서비스</div>
            </div>
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              최신 뉴스
            </h2>
            <p className="text-lg text-gray-600">
              암호화폐 시장의 최신 동향을 놓치지 마세요
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {latestNews.map((news) => (
              <NewsCard key={news.id} news={news} />
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              to="/news"
              className="btn-primary inline-flex items-center"
            >
              모든 뉴스 보기
              <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            지금 시작하세요
          </h2>
          <p className="text-xl mb-8 text-purple-100">
            전문적인 가상화폐 거래를 위한 모든 도구가 준비되어 있습니다
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/alerts"
              className="bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200"
            >
              가격 알림 설정
            </Link>
            <Link
              to="/guides"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-purple-600 transition-colors duration-200"
            >
              학습 시작하기
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
