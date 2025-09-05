import React, { useState } from 'react';
import { EXCHANGES } from '../data/exchanges';
import ExchangeCard from '../components/exchanges/ExchangeCard';

const ExchangesPage: React.FC = () => {
  const [sortBy, setSortBy] = useState<'rating' | 'fees' | 'name'>('rating');
  const [filterBy, setFilterBy] = useState<'all' | 'low-fees' | 'high-leverage'>('all');

  const exchanges = Object.values(EXCHANGES);

  const filteredAndSortedExchanges = exchanges
    .filter(exchange => {
      if (filterBy === 'low-fees') {
        return parseFloat(exchange.fees.split(' - ')[0].replace('%', '')) <= 0.02;
      }
      if (filterBy === 'high-leverage') {
        return exchange.leverage.includes('125x') || exchange.leverage.includes('100x');
      }
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'fees') {
        const aFee = parseFloat(a.fees.split(' - ')[0].replace('%', ''));
        const bFee = parseFloat(b.fees.split(' - ')[0].replace('%', ''));
        return aFee - bFee;
      }
      return 0;
    });

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            가상화폐 선물/옵션 거래소 비교
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            전문가가 검증한 신뢰할 수 있는 거래소들을 비교하고 
            자신에게 맞는 최적의 플랫폼을 찾아보세요
          </p>
        </div>

        {/* Filters and Sorting */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center space-y-4 lg:space-y-0">
            <div className="flex flex-wrap gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  필터
                </label>
                <select
                  value={filterBy}
                  onChange={(e) => setFilterBy(e.target.value as any)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">전체</option>
                  <option value="low-fees">낮은 수수료 (≤0.02%)</option>
                  <option value="high-leverage">높은 레버리지 (≥100x)</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  정렬
                </label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="rating">평점순</option>
                  <option value="fees">수수료순</option>
                  <option value="name">이름순</option>
                </select>
              </div>
            </div>

            <div className="text-sm text-gray-600">
              총 {filteredAndSortedExchanges.length}개 거래소
            </div>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-8">
          <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900">빠른 비교</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    거래소
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    평점
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    수수료
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    레버리지
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    거래량 (24h)
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    보너스
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredAndSortedExchanges.map((exchange) => (
                  <tr key={exchange.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <img
                          src={exchange.logo}
                          alt={exchange.name}
                          className="w-8 h-8 rounded-lg mr-3"
                          onError={(e) => {
                            e.currentTarget.src = '/images/default-exchange.png';
                          }}
                        />
                        <span className="font-medium text-gray-900">{exchange.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <span className="text-yellow-400 mr-1">★</span>
                        <span className="text-sm text-gray-900">{exchange.rating}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {exchange.fees}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {exchange.leverage}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {exchange.trading_volume_24h || 'N/A'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {exchange.bonus && (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          {exchange.bonus}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Exchange Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredAndSortedExchanges.map((exchange) => (
            <ExchangeCard key={exchange.id} exchange={exchange} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-white">
            <h2 className="text-2xl font-bold mb-4">
              아직 결정하지 못하셨나요?
            </h2>
            <p className="text-blue-100 mb-6">
              전문가 가이드를 통해 자신에게 맞는 거래소를 찾아보세요
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/guides"
                className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                초보자 가이드 보기
              </a>
              <a
                href="/guide/risk-management"
                className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
              >
                리스크 관리 배우기
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExchangesPage;
