// Exchange types
export interface Exchange {
  id: string;
  name: string;
  logo: string;
  rating: number;
  fees: string;
  leverage: string;
  bonus: string;
  referral_link: string;
  pros: string[];
  cons: string[];
  description: string;
  supported_coins?: string[];
  security_features?: string[];
  trading_volume_24h?: string;
  established_year?: number;
}

// Price data types
export interface PriceData {
  symbol: string;
  price: number;
  change_24h: number;
  change_percentage_24h: number;
  volume_24h: number;
  market_cap?: number;
  timestamp: number;
}

// WebSocket types
export interface WebSocketMessage {
  type: 'price_update' | 'kline_update' | 'error';
  data: any;
}

// Candlestick data
export interface CandlestickData {
  timestamp: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

// Technical indicators
export interface TechnicalIndicators {
  rsi?: number;
  macd?: {
    macd: number;
    signal: number;
    histogram: number;
  };
  bollinger?: {
    upper: number;
    middle: number;
    lower: number;
  };
  sma?: { [period: string]: number };
  ema?: { [period: string]: number };
}

// News types
export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  content?: string;
  category: 'market' | 'regulation' | 'technology' | 'analysis' | 'prediction' | 'partnership';
  date: string;
  url?: string;
  image?: string;
  isHot?: boolean;
  sentiment?: number; // -100 to 100
}

// Guide types
export interface Guide {
  id: string;
  title: string;
  description: string;
  content: string;
  category: 'basics' | 'advanced' | 'risk_management' | 'defi' | 'automation' | 'technical_analysis';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  readTime: number;
  tags: string[];
  relatedExchanges?: string[];
  lastUpdated: string;
}

// Alert types
export interface PriceAlert {
  id: string;
  symbol: string;
  type: 'price' | 'percentage';
  condition: 'above' | 'below';
  value: number;
  isActive: boolean;
  createdAt: string;
  triggeredAt?: string;
  message?: string;
}

export interface AlertTemplate {
  id: string;
  name: string;
  description: string;
  category: 'sentiment' | 'price' | 'news' | 'technical' | 'risk' | 'defi' | 'scalping' | 'long_term';
  difficulty: 'low' | 'medium' | 'high' | 'critical';
  template: string;
  variables: string[];
  defaultValues?: { [key: string]: any };
  isFavorite?: boolean;
  rating?: number;
  usageCount?: number;
}

// AI Prediction types
export interface AIPrediction {
  symbol: string;
  timeframe: '1h' | '4h' | '1d';
  prediction: {
    price: number;
    confidence: number;
    direction: 'bullish' | 'bearish' | 'neutral';
  };
  signals: {
    action: 'buy' | 'sell' | 'hold';
    entry_price?: number;
    stop_loss?: number;
    take_profit?: number;
    risk_level: 'low' | 'medium' | 'high';
  };
  factors: string[];
  accuracy?: number;
  timestamp: number;
}

// Sentiment Analysis types
export interface SentimentData {
  symbol: string;
  overall_sentiment: number; // -100 to 100
  news_sentiment: number;
  social_sentiment: number;
  trending_topics: string[];
  sentiment_history: {
    timestamp: number;
    sentiment: number;
  }[];
  last_updated: number;
}
