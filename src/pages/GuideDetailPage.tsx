import React from 'react';
import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { tomorrow } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { GUIDES } from '../data/guides';
import { EXCHANGES } from '../data/exchanges';

const GuideDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const guide = id ? GUIDES[id] : null;

  if (!guide) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">가이드를 찾을 수 없습니다</h1>
          <Link to="/guides" className="btn-primary">
            가이드 목록으로 돌아가기
          </Link>
        </div>
      </div>
    );
  }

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

  const relatedExchanges = guide.relatedExchanges?.map(id => EXCHANGES[id]).filter(Boolean) || [];
  const relatedGuides = Object.values(GUIDES).filter(g => 
    g.id !== guide.id && 
    (g.category === guide.category || g.tags.some(tag => guide.tags.includes(tag)))
  ).slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Header */}
            <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
              <div className="flex items-center space-x-4 mb-6">
                <Link
                  to="/guides"
                  className="text-blue-600 hover:text-blue-800 flex items-center text-sm"
                >
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  가이드 목록
                </Link>
                <span className="text-gray-400">•</span>
                <span className="text-gray-600">{guide.title}</span>
              </div>

              <div className="flex items-center space-x-4 mb-6">
                <span className="text-3xl">{getCategoryIcon(guide.category)}</span>
                <div className="flex space-x-2">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(guide.difficulty)}`}>
                    {guide.difficulty === 'beginner' && '초급'}
                    {guide.difficulty === 'intermediate' && '중급'}
                    {guide.difficulty === 'advanced' && '고급'}
                  </span>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                    📖 {guide.readTime}분 읽기
                  </span>
                </div>
              </div>

              <h1 className="text-3xl font-bold text-gray-900 mb-4">{guide.title}</h1>
              <p className="text-xl text-gray-600 mb-6">{guide.description}</p>

              <div className="flex items-center justify-between text-sm text-gray-500">
                <span>마지막 업데이트: {new Date(guide.lastUpdated).toLocaleDateString('ko-KR')}</span>
                <div className="flex space-x-4">
                  <button className="flex items-center space-x-1 hover:text-blue-600">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                    </svg>
                    <span>공유</span>
                  </button>
                  <button className="flex items-center space-x-1 hover:text-blue-600">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0z" />
                    </svg>
                    <span>북마크</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
              <div className="prose prose-lg max-w-none">
                <ReactMarkdown
                  components={{
                    code({ node, inline, className, children, ...props }) {
                      const match = /language-(\w+)/.exec(className || '');
                      return !inline && match ? (
                        <SyntaxHighlighter
                          style={tomorrow}
                          language={match[1]}
                          PreTag="div"
                          {...props}
                        >
                          {String(children).replace(/\n$/, '')}
                        </SyntaxHighlighter>
                      ) : (
                        <code className={className} {...props}>
                          {children}
                        </code>
                      );
                    },
                  }}
                >
                  {guide.content}
                </ReactMarkdown>
              </div>
            </div>

            {/* Tags */}
            <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">태그</h3>
              <div className="flex flex-wrap gap-2">
                {guide.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-700"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Related Exchanges */}
            {relatedExchanges.length > 0 && (
              <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">관련 거래소</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {relatedExchanges.map((exchange) => (
                    <Link
                      key={exchange.id}
                      to={`/exchange/${exchange.id}`}
                      className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors"
                    >
                      <img
                        src={exchange.logo}
                        alt={exchange.name}
                        className="w-10 h-10 rounded-lg"
                        onError={(e) => {
                          e.currentTarget.src = '/images/default-exchange.png';
                        }}
                      />
                      <div>
                        <div className="font-medium text-gray-900">{exchange.name}</div>
                        <div className="text-sm text-gray-600">{exchange.description}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Navigation */}
            <div className="flex justify-between">
              <Link
                to="/guides"
                className="flex items-center space-x-2 text-blue-600 hover:text-blue-800"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                <span>가이드 목록으로</span>
              </Link>
              <button className="flex items-center space-x-2 text-blue-600 hover:text-blue-800">
                <span>맨 위로</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11l5-5m0 0l5 5m-5-5v12" />
                </svg>
              </button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Table of Contents */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">목차</h3>
              <nav className="space-y-2">
                <a href="#overview" className="block text-sm text-blue-600 hover:text-blue-800">
                  개요
                </a>
                <a href="#basics" className="block text-sm text-gray-600 hover:text-blue-600">
                  기본 개념
                </a>
                <a href="#strategies" className="block text-sm text-gray-600 hover:text-blue-600">
                  전략
                </a>
                <a href="#examples" className="block text-sm text-gray-600 hover:text-blue-600">
                  실전 예시
                </a>
                <a href="#conclusion" className="block text-sm text-gray-600 hover:text-blue-600">
                  결론
                </a>
              </nav>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">빠른 액션</h3>
              <div className="space-y-3">
                <Link
                  to="/exchanges"
                  className="block w-full bg-blue-600 hover:bg-blue-700 text-white text-center py-3 px-4 rounded-lg font-medium transition-colors"
                >
                  거래소 선택하기
                </Link>
                <Link
                  to="/alerts"
                  className="block w-full bg-gray-100 hover:bg-gray-200 text-gray-800 text-center py-3 px-4 rounded-lg font-medium transition-colors"
                >
                  가격 알림 설정
                </Link>
                <Link
                  to="/news"
                  className="block w-full border border-gray-300 hover:bg-gray-50 text-gray-700 text-center py-3 px-4 rounded-lg font-medium transition-colors"
                >
                  최신 뉴스 보기
                </Link>
              </div>
            </div>

            {/* Related Guides */}
            {relatedGuides.length > 0 && (
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">관련 가이드</h3>
                <div className="space-y-4">
                  {relatedGuides.map((relatedGuide) => (
                    <Link
                      key={relatedGuide.id}
                      to={`/guide/${relatedGuide.id}`}
                      className="block p-3 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors"
                    >
                      <div className="flex items-start space-x-3">
                        <span className="text-lg">{getCategoryIcon(relatedGuide.category)}</span>
                        <div>
                          <div className="font-medium text-gray-900 text-sm">
                            {relatedGuide.title}
                          </div>
                          <div className="text-xs text-gray-600 mt-1">
                            📖 {relatedGuide.readTime}분 • {relatedGuide.difficulty === 'beginner' && '초급'}
                            {relatedGuide.difficulty === 'intermediate' && '중급'}
                            {relatedGuide.difficulty === 'advanced' && '고급'}
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Progress Tracker */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">학습 진도</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span>읽기 진도</span>
                  <span>0%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: '0%' }}></div>
                </div>
                <div className="text-xs text-gray-600">
                  예상 완료 시간: {guide.readTime}분
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GuideDetailPage;
