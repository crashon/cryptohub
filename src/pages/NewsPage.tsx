import React, { useState, useEffect } from 'react';
import { MOCK_NEWS, fetchRealTimeNews, fetchNewsByCategory } from '../data/news';
import { NewsItem } from '../types';
import NewsCard from '../components/news/NewsCard';

const NewsPage: React.FC = () => {
  const [news, setNews] = useState<NewsItem[]>(MOCK_NEWS);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [loading, setLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());

  const categories = [
    { value: 'all', label: '전체', icon: '📰' },
    { value: 'market', label: '시장 동향', icon: '📈' },
    { value: 'regulation', label: '규제 소식', icon: '⚖️' },
    { value: 'technology', label: '기술 발전', icon: '🔧' },
    { value: 'analysis', label: '전문 분석', icon: '📊' },
    { value: 'prediction', label: '가격 예측', icon: '🔮' },
    { value: 'partnership', label: '파트너십', icon: '🤝' },
  ];

  useEffect(() => {
    loadNews();
    const interval = setInterval(loadNews, 300000); // Update every 5 minutes
    return () => clearInterval(interval);
  }, [selectedCategory]);

  const loadNews = async () => {
    setLoading(true);
    try {
      let newsData: NewsItem[];
      if (selectedCategory === 'all') {
        newsData = await fetchRealTimeNews();
      } else {
        newsData = await fetchNewsByCategory(selectedCategory);
      }
      setNews(newsData);
      setLastUpdated(new Date());
    } catch (error) {
      console.error('Failed to load news:', error);
      setNews(MOCK_NEWS);
    } finally {
      setLoading(false);
    }
  };

  const hotNews = news.filter(item => item.isHot);
  const regularNews = news.filter(item => !item.isHot);

  const getSentimentStats = () => {
    const sentiments = news.filter(item => item.sentiment !== undefined).map(item => item.sentiment!);
    if (sentiments.length === 0) return { positive: 0, negative: 0, neutral: 0 };
    
    const positive = sentiments.filter(s => s > 20).length;
    const negative = sentiments.filter(s => s < -20).length;
    const neutral = sentiments.length - positive - negative;
    
    return { positive, negative, neutral };
  };

  const sentimentStats = getSentimentStats();

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            실시간 암호화폐 뉴스
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            가상화폐 시장의 최신 동향과 전문가 분석을 실시간으로 확인하세요
          </p>
        </div>

        {/* Market Sentiment */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center">
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">시장 감정 지수</h2>
              <p className="text-gray-600">뉴스 기반 시장 감정 분석</p>
            </div>
            <div className="grid grid-cols-3 gap-6 mt-4 lg:mt-0">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{sentimentStats.positive}</div>
                <div className="text-sm text-gray-600">😊 긍정적</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-600">{sentimentStats.neutral}</div>
                <div className="text-sm text-gray-600">😐 중립적</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-600">{sentimentStats.negative}</div>
                <div className="text-sm text-gray-600">😞 부정적</div>
              </div>
            </div>
          </div>
        </div>

        {/* Filters and Controls */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center space-y-4 lg:space-y-0">
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.value}
                  onClick={() => setSelectedCategory(category.value)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                    selectedCategory === category.value
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <span>{category.icon}</span>
                  <span>{category.label}</span>
                </button>
              ))}
            </div>

            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-600">
                마지막 업데이트: {lastUpdated.toLocaleTimeString('ko-KR')}
              </div>
              <button
                onClick={loadNews}
                disabled={loading}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
              >
                <svg className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                <span>{loading ? '업데이트 중...' : '새로고침'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Hot News Section */}
        {hotNews.length > 0 && (
          <div className="mb-12">
            <div className="flex items-center space-x-2 mb-6">
              <span className="text-2xl">🔥</span>
              <h2 className="text-2xl font-bold text-gray-900">핫 뉴스</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {hotNews.map((newsItem) => (
                <NewsCard key={newsItem.id} news={newsItem} />
              ))}
            </div>
          </div>
        )}

        {/* Regular News Section */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              {selectedCategory === 'all' ? '전체 뉴스' : categories.find(c => c.value === selectedCategory)?.label}
            </h2>
            <div className="text-sm text-gray-600">
              총 {regularNews.length}개 뉴스
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, index) => (
                <div key={index} className="bg-white rounded-xl shadow-lg p-6 animate-pulse">
                  <div className="h-48 bg-gray-200 rounded-lg mb-4"></div>
                  <div className="h-4 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                </div>
              ))}
            </div>
          ) : regularNews.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {regularNews.map((newsItem) => (
                <NewsCard key={newsItem.id} news={newsItem} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📰</div>
              <h3 className="text-xl font-medium text-gray-900 mb-2">
                선택한 카테고리에 뉴스가 없습니다
              </h3>
              <p className="text-gray-600 mb-6">
                다른 카테고리를 선택하거나 전체 뉴스를 확인해보세요
              </p>
              <button
                onClick={() => setSelectedCategory('all')}
                className="btn-primary"
              >
                전체 뉴스 보기
              </button>
            </div>
          )}
        </div>

        {/* Newsletter Subscription */}
        <div className="mt-16">
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl p-8 text-white text-center">
            <h2 className="text-2xl font-bold mb-4">
              뉴스레터 구독
            </h2>
            <p className="text-purple-100 mb-6">
              중요한 암호화폐 뉴스와 시장 분석을 이메일로 받아보세요
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="이메일 주소를 입력하세요"
                className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button className="bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                구독하기
              </button>
            </div>
            <p className="text-xs text-purple-200 mt-4">
              언제든지 구독을 취소할 수 있습니다. 개인정보는 안전하게 보호됩니다.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsPage;
