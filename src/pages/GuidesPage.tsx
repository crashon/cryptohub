import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { GUIDES } from '../data/guides';

const GuidesPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');

  const guides = Object.values(GUIDES);

  const categories = [
    { value: 'all', label: '전체' },
    { value: 'basics', label: '기초 교육' },
    { value: 'advanced', label: '고급 전략' },
    { value: 'risk_management', label: '리스크 관리' },
    { value: 'technical_analysis', label: '기술적 분석' },
    { value: 'defi', label: 'DeFi 전략' },
  ];

  const difficulties = [
    { value: 'all', label: '전체' },
    { value: 'beginner', label: '초급자' },
    { value: 'intermediate', label: '중급자' },
    { value: 'advanced', label: '고급자' },
  ];

  const filteredGuides = guides.filter(guide => {
    const categoryMatch = selectedCategory === 'all' || guide.category === selectedCategory;
    const difficultyMatch = selectedDifficulty === 'all' || guide.difficulty === selectedDifficulty;
    return categoryMatch && difficultyMatch;
  });

  const getDifficultyColor = (difficulty: string) => {
    const colors = {
      beginner: 'bg-green-100 text-green-800',
      intermediate: 'bg-yellow-100 text-yellow-800',
      advanced: 'bg-red-100 text-red-800'
    };
    return colors[difficulty as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const getCategoryIcon = (category: string) => {
    const icons = {
      basics: '📚',
      advanced: '🚀',
      risk_management: '🛡️',
      technical_analysis: '📊',
      defi: '🌾',
      automation: '🤖'
    };
    return icons[category as keyof typeof icons] || '📖';
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            가상화폐 거래 교육 가이드
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            초보자부터 전문가까지, 체계적인 학습으로 
            성공적인 가상화폐 거래를 시작하세요
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-6">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                카테고리
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {categories.map(category => (
                  <option key={category.value} value={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                난이도
              </label>
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {difficulties.map(difficulty => (
                  <option key={difficulty.value} value={difficulty.value}>
                    {difficulty.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-end">
              <div className="text-sm text-gray-600">
                총 {filteredGuides.length}개 가이드
              </div>
            </div>
          </div>
        </div>

        {/* Learning Path */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 mb-8 text-white">
          <h2 className="text-2xl font-bold mb-4">추천 학습 경로</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white bg-opacity-20 rounded-lg p-4">
              <div className="text-lg font-semibold mb-2">1단계: 기초</div>
              <ul className="text-sm space-y-1 text-blue-100">
                <li>• 선물 거래 기초</li>
                <li>• 리스크 관리</li>
                <li>• 기본 용어 이해</li>
              </ul>
            </div>
            <div className="bg-white bg-opacity-20 rounded-lg p-4">
              <div className="text-lg font-semibold mb-2">2단계: 중급</div>
              <ul className="text-sm space-y-1 text-blue-100">
                <li>• 기술적 분석</li>
                <li>• 옵션 거래 전략</li>
                <li>• 포트폴리오 관리</li>
              </ul>
            </div>
            <div className="bg-white bg-opacity-20 rounded-lg p-4">
              <div className="text-lg font-semibold mb-2">3단계: 고급</div>
              <ul className="text-sm space-y-1 text-blue-100">
                <li>• DeFi 수익 농사</li>
                <li>• 고급 거래 전략</li>
                <li>• 자동화 시스템</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Guides Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredGuides.map((guide) => (
            <Link
              key={guide.id}
              to={`/guide/${guide.id}`}
              className="card hover:shadow-xl transition-all duration-300 group"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl">{getCategoryIcon(guide.category)}</span>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getDifficultyColor(guide.difficulty)}`}>
                  {guide.difficulty === 'beginner' && '초급'}
                  {guide.difficulty === 'intermediate' && '중급'}
                  {guide.difficulty === 'advanced' && '고급'}
                </span>
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                {guide.title}
              </h3>
              
              <p className="text-gray-600 mb-4 line-clamp-3">
                {guide.description}
              </p>

              <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                <span>📖 {guide.readTime}분 읽기</span>
                <span>📅 {new Date(guide.lastUpdated).toLocaleDateString('ko-KR')}</span>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {guide.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-700"
                  >
                    #{tag}
                  </span>
                ))}
                {guide.tags.length > 3 && (
                  <span className="text-xs text-gray-500">
                    +{guide.tags.length - 3}개 더
                  </span>
                )}
              </div>

              {guide.relatedExchanges && guide.relatedExchanges.length > 0 && (
                <div className="border-t border-gray-200 pt-4">
                  <div className="text-xs text-gray-500 mb-2">관련 거래소</div>
                  <div className="flex space-x-2">
                    {guide.relatedExchanges.slice(0, 3).map((exchangeId) => (
                      <span
                        key={exchangeId}
                        className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-blue-100 text-blue-700"
                      >
                        {exchangeId.charAt(0).toUpperCase() + exchangeId.slice(1)}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-4 flex items-center text-blue-600 text-sm font-medium group-hover:text-blue-800">
                가이드 읽기
                <svg className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </Link>
          ))}
        </div>

        {/* Empty State */}
        {filteredGuides.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📚</div>
            <h3 className="text-xl font-medium text-gray-900 mb-2">
              선택한 조건에 맞는 가이드가 없습니다
            </h3>
            <p className="text-gray-600 mb-6">
              다른 카테고리나 난이도를 선택해보세요
            </p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSelectedDifficulty('all');
              }}
              className="btn-primary"
            >
              전체 가이드 보기
            </button>
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              더 궁금한 것이 있으신가요?
            </h2>
            <p className="text-gray-600 mb-6">
              전문가와 함께하는 1:1 상담이나 커뮤니티에서 
              다른 트레이더들과 소통해보세요
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/exchanges"
                className="btn-primary"
              >
                거래소 선택하기
              </Link>
              <Link
                to="/news"
                className="btn-secondary"
              >
                최신 뉴스 보기
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GuidesPage;
