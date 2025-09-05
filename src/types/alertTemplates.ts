import { AlertTemplate } from './index';

export const ALERT_TEMPLATES: AlertTemplate[] = [
  // Basic Price Alerts
  {
    id: 'btc-bullish',
    name: 'BTC 강세 알림',
    description: '비트코인 가격이 특정 수준을 돌파할 때 알림',
    category: 'price',
    difficulty: 'low',
    template: '{symbol} 가격이 ${price}를 돌파했습니다! 강세 신호 감지',
    variables: ['symbol', 'price'],
    defaultValues: { symbol: 'BTC', price: 50000 },
    rating: 4.5,
    usageCount: 1250
  },
  {
    id: 'eth-breakout',
    name: 'ETH 가격 돌파',
    description: '이더리움이 주요 저항선을 돌파할 때',
    category: 'price',
    difficulty: 'medium',
    template: '{symbol} 가격이 주요 저항선 ${price}를 돌파! 상승 모멘텀 확인',
    variables: ['symbol', 'price'],
    defaultValues: { symbol: 'ETH', price: 3000 },
    rating: 4.3,
    usageCount: 890
  },
  
  // Sentiment-based Alerts
  {
    id: 'news-impact',
    name: '뉴스 영향 알림',
    description: '시장 감정이 급변할 때 알림',
    category: 'sentiment',
    difficulty: 'medium',
    template: '{symbol} 관련 뉴스 감정 지수가 {sentiment}로 급변! 시장 영향 주의',
    variables: ['symbol', 'sentiment'],
    defaultValues: { symbol: 'BTC', sentiment: 80 },
    rating: 4.1,
    usageCount: 650
  },
  {
    id: 'social-buzz',
    name: '소셜 미디어 버즈',
    description: '소셜 미디어에서 특정 코인 언급이 급증할 때',
    category: 'sentiment',
    difficulty: 'high',
    template: '{symbol} 소셜 미디어 언급량이 {mentions}% 급증! 관심도 폭발',
    variables: ['symbol', 'mentions'],
    defaultValues: { symbol: 'SOL', mentions: 200 },
    rating: 3.9,
    usageCount: 420
  },
  
  // Risk Management
  {
    id: 'risk-warning',
    name: '리스크 경고',
    description: '급격한 가격 하락 시 리스크 경고',
    category: 'risk',
    difficulty: 'high',
    template: '⚠️ {symbol} 급락 감지! {percentage}% 하락, 포지션 점검 필요',
    variables: ['symbol', 'percentage'],
    defaultValues: { symbol: 'BTC', percentage: -10 },
    rating: 4.7,
    usageCount: 980
  },
  {
    id: 'volatility-spike',
    name: '변동성 급증',
    description: '시장 변동성이 급격히 증가할 때',
    category: 'risk',
    difficulty: 'medium',
    template: '{symbol} 변동성이 {volatility}% 급증! 리스크 관리 강화 필요',
    variables: ['symbol', 'volatility'],
    defaultValues: { symbol: 'ETH', volatility: 150 },
    rating: 4.2,
    usageCount: 720
  },
  
  // Technical Analysis
  {
    id: 'technical-swing',
    name: '기술적 스윙',
    description: '기술적 지표가 매수/매도 신호를 보낼 때',
    category: 'technical',
    difficulty: 'high',
    template: '{symbol} {indicator} 신호 발생! {signal} 포지션 고려',
    variables: ['symbol', 'indicator', 'signal'],
    defaultValues: { symbol: 'BTC', indicator: 'RSI', signal: '매수' },
    rating: 4.4,
    usageCount: 560
  },
  
  // Advanced Technical Analysis
  {
    id: 'macd-golden-cross',
    name: 'MACD 골든크로스',
    description: 'MACD 골든크로스 발생 시 매수 신호',
    category: 'technical',
    difficulty: 'high',
    template: '🚀 {symbol} MACD 골든크로스 발생! 강력한 매수 신호 감지',
    variables: ['symbol'],
    defaultValues: { symbol: 'BTC' },
    rating: 4.6,
    usageCount: 340
  },
  {
    id: 'bollinger-breakout',
    name: '볼린저 밴드 돌파',
    description: '가격이 볼린저 밴드 상단/하단 돌파 시',
    category: 'technical',
    difficulty: 'medium',
    template: '{symbol} 볼린저 밴드 {direction} 돌파! 추세 가속화 예상',
    variables: ['symbol', 'direction'],
    defaultValues: { symbol: 'ETH', direction: '상단' },
    rating: 4.3,
    usageCount: 280
  },
  {
    id: 'rsi-divergence',
    name: 'RSI 다이버전스',
    description: 'RSI와 가격의 다이버전스 패턴 감지',
    category: 'technical',
    difficulty: 'high',
    template: '⚡ {symbol} RSI 다이버전스 감지! 추세 전환 신호 주의',
    variables: ['symbol'],
    defaultValues: { symbol: 'BTC' },
    rating: 4.5,
    usageCount: 190
  },
  {
    id: 'volume-price-trend',
    name: '거래량 가격 추세',
    description: '거래량과 가격의 상관관계 분석',
    category: 'technical',
    difficulty: 'medium',
    template: '{symbol} 거래량 {volume_change}% 증가와 함께 가격 상승! 강한 추세 확인',
    variables: ['symbol', 'volume_change'],
    defaultValues: { symbol: 'SOL', volume_change: 150 },
    rating: 4.1,
    usageCount: 220
  },
  {
    id: 'range-breakout',
    name: '레인지 탈출',
    description: '레인지 밴드에서 탈출 시 알림',
    category: 'technical',
    difficulty: 'medium',
    template: '📈 {symbol} 레인지 탈출! ${support}-${resistance} 구간 이탈',
    variables: ['symbol', 'support', 'resistance'],
    defaultValues: { symbol: 'ADA', support: 0.45, resistance: 0.55 },
    rating: 4.2,
    usageCount: 160
  },
  
  // DeFi Strategies
  {
    id: 'defi-yield-alert',
    name: 'DeFi 수익률 감시',
    description: 'DeFi 수익률이 급등할 때 알림',
    category: 'defi',
    difficulty: 'high',
    template: '🌾 {protocol} 수익률이 {yield}%로 급등! 파밍 기회 포착',
    variables: ['protocol', 'yield'],
    defaultValues: { protocol: 'Uniswap', yield: 25 },
    rating: 4.0,
    usageCount: 130
  },
  {
    id: 'liquidity-pool-change',
    name: '유동성 풀 변화',
    description: '주요 유동성 풀의 TVL 급변 시',
    category: 'defi',
    difficulty: 'high',
    template: '💧 {pool} 유동성 풀 TVL이 {change}% 변화! 시장 영향 주의',
    variables: ['pool', 'change'],
    defaultValues: { pool: 'ETH/USDC', change: -20 },
    rating: 3.8,
    usageCount: 95
  },
  
  // Scalping Strategies
  {
    id: 'scalping-momentum',
    name: '스캘핑 모멘텀',
    description: '단기 모멘텀 변화 감지',
    category: 'scalping',
    difficulty: 'high',
    template: '⚡ {symbol} 1분봉 모멘텀 급변! 스캘핑 기회 {direction}',
    variables: ['symbol', 'direction'],
    defaultValues: { symbol: 'BTC', direction: '매수' },
    rating: 4.3,
    usageCount: 180
  },
  {
    id: 'orderbook-imbalance',
    name: '오더북 불균형',
    description: '오더북 매수/매도 비율 극단적 불균형 시',
    category: 'scalping',
    difficulty: 'high',
    template: '📊 {symbol} 오더북 불균형 감지! 매수/매도 비율 {ratio}:1',
    variables: ['symbol', 'ratio'],
    defaultValues: { symbol: 'ETH', ratio: 3 },
    rating: 4.1,
    usageCount: 120
  },
  
  // Long-term Investment
  {
    id: 'accumulation-zone',
    name: '장기 누적 구간',
    description: '장기 누적 구간 진입 시',
    category: 'long_term',
    difficulty: 'medium',
    template: '💎 {symbol} 장기 누적 구간 진입! DCA 전략 고려 시점',
    variables: ['symbol'],
    defaultValues: { symbol: 'BTC' },
    rating: 4.4,
    usageCount: 210
  },
  {
    id: 'weekly-support-break',
    name: '주봉 지지선 붕괴',
    description: '주요 주간 지지선 붕괴 시',
    category: 'long_term',
    difficulty: 'high',
    template: '🔻 {symbol} 주봉 지지선 ${support} 붕괴! 장기 추세 변화 주의',
    variables: ['symbol', 'support'],
    defaultValues: { symbol: 'BTC', support: 40000 },
    rating: 4.5,
    usageCount: 150
  },
  
  // Advanced Sentiment Analysis
  {
    id: 'social-sentiment-spike',
    name: '소셜 미디어 감정 급등',
    description: '소셜 미디어에서 특정 코인 언급 급증 시',
    category: 'sentiment',
    difficulty: 'medium',
    template: '📱 {symbol} 소셜 감정 지수 {sentiment}점! 커뮤니티 관심 폭증',
    variables: ['symbol', 'sentiment'],
    defaultValues: { symbol: 'DOGE', sentiment: 85 },
    rating: 3.9,
    usageCount: 170
  },
  {
    id: 'fear-greed-extreme',
    name: '공포/탐욕 극단치',
    description: '공포탐욕 지수가 극단에 도달 시',
    category: 'sentiment',
    difficulty: 'low',
    template: '😱 공포탐욕 지수 {index}! {emotion} 극단 상황, 역발상 기회',
    variables: ['index', 'emotion'],
    defaultValues: { index: 10, emotion: '극도의 공포' },
    rating: 4.6,
    usageCount: 320
  },
  
  // Advanced Price Alerts
  {
    id: 'flash-crash-detector',
    name: '급락 감지기',
    description: '급격한 가격 하락 감지 (플래시 크래시)',
    category: 'price',
    difficulty: 'high',
    template: '🚨 {symbol} 플래시 크래시 감지! {time}분 내 {percentage}% 급락',
    variables: ['symbol', 'time', 'percentage'],
    defaultValues: { symbol: 'BTC', time: 5, percentage: -8 },
    rating: 4.8,
    usageCount: 240
  },
  {
    id: 'momentum-breakout',
    name: '모멘텀 브레이크아웃',
    description: '강력한 상승 모멘텀 브레이크아웃 감지',
    category: 'price',
    difficulty: 'medium',
    template: '🚀 {symbol} 모멘텀 브레이크아웃! {timeframe} 최고 거래량과 함께 급등',
    variables: ['symbol', 'timeframe'],
    defaultValues: { symbol: 'SOL', timeframe: '24시간' },
    rating: 4.4,
    usageCount: 190
  },
  
  // News and Events
  {
    id: 'partnership-news',
    name: '파트너십 뉴스',
    description: '중요 파트너십 발표 감지',
    category: 'news',
    difficulty: 'medium',
    template: '🤝 {symbol} 주요 파트너십 발표! {partner}와 협력, 가격 영향 예상',
    variables: ['symbol', 'partner'],
    defaultValues: { symbol: 'MATIC', partner: '글로벌 기업' },
    rating: 4.2,
    usageCount: 110
  },
  {
    id: 'regulatory-news',
    name: '규제 뉴스',
    description: '규제 관련 뉴스 영향도 감지',
    category: 'news',
    difficulty: 'high',
    template: '⚖️ {region} 규제 뉴스 발표! {symbol} 영향도 {impact}% 예상',
    variables: ['region', 'symbol', 'impact'],
    defaultValues: { region: '미국', symbol: 'BTC', impact: 15 },
    rating: 4.3,
    usageCount: 85
  }
];

export const getTemplatesByCategory = (category: string) => {
  return ALERT_TEMPLATES.filter(template => template.category === category);
};

export const getFavoriteTemplates = () => {
  return ALERT_TEMPLATES.filter(template => template.isFavorite);
};

export const getPopularTemplates = (limit: number = 10) => {
  return ALERT_TEMPLATES
    .sort((a, b) => (b.usageCount || 0) - (a.usageCount || 0))
    .slice(0, limit);
};

export const getTemplateById = (id: string) => {
  return ALERT_TEMPLATES.find(template => template.id === id);
};
