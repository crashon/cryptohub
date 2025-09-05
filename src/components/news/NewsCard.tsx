import React from 'react';
import { NewsItem } from '../../types';

interface NewsCardProps {
  news: NewsItem;
}

const NewsCard: React.FC<NewsCardProps> = ({ news }) => {
  const getCategoryColor = (category: string) => {
    const colors = {
      market: 'bg-blue-100 text-blue-800',
      regulation: 'bg-red-100 text-red-800',
      technology: 'bg-green-100 text-green-800',
      analysis: 'bg-purple-100 text-purple-800',
      prediction: 'bg-yellow-100 text-yellow-800',
      partnership: 'bg-indigo-100 text-indigo-800'
    };
    return colors[category as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const getSentimentColor = (sentiment?: number) => {
    if (!sentiment) return 'text-gray-500';
    if (sentiment > 50) return 'text-green-500';
    if (sentiment < -50) return 'text-red-500';
    return 'text-yellow-500';
  };

  const getSentimentIcon = (sentiment?: number) => {
    if (!sentiment) return '😐';
    if (sentiment > 50) return '😊';
    if (sentiment < -50) return '😞';
    return '😐';
  };

  return (
    <div className="card hover:shadow-xl transition-shadow duration-300 cursor-pointer">
      {news.image && (
        <img
          src={news.image}
          alt={news.title}
          className="w-full h-48 object-cover rounded-t-xl"
          onError={(e) => {
            e.currentTarget.src = '/images/default-news.jpg';
          }}
        />
      )}
      
      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getCategoryColor(news.category)}`}>
            {news.category === 'market' && '📈 시장'}
            {news.category === 'regulation' && '⚖️ 규제'}
            {news.category === 'technology' && '🔧 기술'}
            {news.category === 'analysis' && '📊 분석'}
            {news.category === 'prediction' && '🔮 예측'}
            {news.category === 'partnership' && '🤝 파트너십'}
          </span>
          
          {news.isHot && (
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
              🔥 HOT
            </span>
          )}
        </div>

        <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">
          {news.title}
        </h3>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-3">
          {news.summary}
        </p>

        <div className="flex items-center justify-between text-sm text-gray-500">
          <span>{new Date(news.date).toLocaleDateString('ko-KR')}</span>
          
          {news.sentiment !== undefined && (
            <div className="flex items-center space-x-1">
              <span className={getSentimentColor(news.sentiment)}>
                {getSentimentIcon(news.sentiment)}
              </span>
              <span className={getSentimentColor(news.sentiment)}>
                {news.sentiment > 0 ? '+' : ''}{news.sentiment}
              </span>
            </div>
          )}
        </div>

        {news.url && (
          <div className="mt-4">
            <a
              href={news.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-blue-600 hover:text-blue-800 text-sm font-medium"
            >
              자세히 보기
              <svg className="ml-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

export default NewsCard;
